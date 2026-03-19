from fastapi import APIRouter, HTTPException, File, UploadFile, Depends, Form
import uuid
from pydantic import BaseModel
from typing import List, Optional
from sqlalchemy.orm import Session
from database import get_db
from tables import Package, FoodBank, BankType
router = APIRouter(prefix="/api/products", tags=["products"])

# Schemas voor het ophalen van producten
class Package_response(BaseModel):
    package_id: int
    name: str
    description: str
    stock: int
    delivery_radius: int
    package_items: List[str]
    images: List[str]
    foodbank_id: Optional[int] = None
    kind: List[str] = []
    organisations: List[str] = []
    regions: List[str] = []

    class Config:
        orm_mode = True

# Schemas voor het aanmaken en bijwerken van producten
class PackageCreate(BaseModel):
    name: str
    description: str
    stock: int
    delivery_radius: int
    package_items: List[str]
    images: Optional[List[str]] = []
    kind: Optional[List[str]] = []
    organisations: Optional[List[str]] = []
    regions: Optional[List[str]] = []

    class Config:
        orm_mode = True

# Schemas voor het bijwerken van producten
class PackageUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    stock: Optional[int] = None
    delivery_radius: Optional[int] = None
    package_items: Optional[List[str]] = None
    images: Optional[List[str]] = None
    kind: Optional[List[str]] = None
    organisations: Optional[List[str]] = None
    regions: Optional[List[str]] = None

    class Config:
        orm_mode = True
        
# API endpoint voor het ophalen van alle producten
@router.get("", response_model=List[Package_response])
async def get_all_products(db: Session = Depends(get_db),
    search: Optional[str] = None,
    soorten: Optional[str] = None,
    organisaties: Optional[str] = None,
    regio: Optional[str] = None
):
    """
    Haal alle producten op met optionele filters.
    
    Query parameters:
    - search: Zoek in productnaam
    - soorten: Comma-separated list van soorten
    - organisaties: Comma-separated list van organisaties
    - regio: Comma-separated list van regio's
    """
    filtered_products = db.query(Package).all()
    # Filter op zoekterm
    if search:
        filtered_products = [
            p for p in filtered_products 
            if search.lower() in p.name.lower()
        ]
    # Filter op soorten
    if soorten:
        soorten_list = [s.strip() for s in soorten.split(",")]
        filtered_products = [
            p for p in filtered_products 
            if any(soort in p.kind for soort in soorten_list)
        ]
    
    # Filter op organisaties
    if organisaties:
        org_list = [o.strip() for o in organisaties.split(",")]
        filtered_products = [
            p for p in filtered_products 
            if any(org in p.organisations for org in org_list)
        ]
    
    # Filter op regio
    if regio:
        regio_list = [r.strip() for r in regio.split(",")]
        filtered_products = [
            p for p in filtered_products 
            if any(reg in p.regions for reg in regio_list)
        ]
    
    return filtered_products

# API endpoint voor het ophalen van alle filters
@router.get("/filters")
async def get_product_filters(db: Session = Depends(get_db)):
    packages = db.query(Package).all()
    soorten_set = set()
    organisaties_set = set()
    regio_set = set()

    for p in packages:
        if p.kind:
            for k in p.kind:
                soorten_set.add(k)
        if p.organisations:
            for o in p.organisations:
                organisaties_set.add(o)
        if p.regions:
            for r in p.regions:
                regio_set.add(r)
    return {
        "soorten": sorted(list(soorten_set)),
        "organisaties": sorted(list(organisaties_set)),
        "regio": sorted(list(regio_set))
    }
# API endpoint voor het aanmaken van producten
@router.post("", response_model=Package_response)
async def create_product(
    name: str = Form(...),
    description: str = Form(...),
    stock: int = Form(...),
    delivery_radius: int = Form(...),
    package_items: List[str] = Form(...),
    images: List[UploadFile] = File(...),
    foodbank_id: int = Form(...),
    db: Session = Depends(get_db)
):
    """Voeg een nieuw product toe voor een voedselbank"""
    # Upload afbeeldingen
    image_urls = []
    for file in images:
        file_extension = file.filename.split(".")[-1]
        filename = f"{uuid.uuid4()}.{file_extension}"
        content = await file.read()
        with open(f"static/{filename}", "wb") as image_file:
            image_file.write(content)
        image_urls.append(f"/static/{filename}")

    foodbank = db.query(FoodBank).filter(FoodBank.foodbank_id == foodbank_id).first()
    bank_type = db.query(BankType).filter(BankType.banktype_id == foodbank.banktype_id).first()
    data = {
        "name": name,
        "description": description,
        "stock": stock,
        "delivery_radius": delivery_radius,
        "package_items": [item.strip() for item in package_items if item.strip()],
        "images": image_urls,
        "foodbank_id": foodbank_id,
        "organisations": [foodbank.name] if foodbank else [],
        "regions": [foodbank.city] if foodbank else [],
        "kind": [bank_type.name] if bank_type else [],
    }
    db_item = Package(**data)
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

# API endpoint voor het ophalen van producten op ID
@router.get("/{product_id}", response_model=Package_response)
async def get_product_by_id(product_id: int, db: Session = Depends(get_db)):
    """Haal een specifiek product op basis van ID"""
    product = db.query(Package).filter(Package.package_id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product niet gevonden")
    return product

# API endpoint voor het bijwerken van producten
@router.put("/{product_id}", response_model=Package_response)
async def update_product(product_id: int,     
    name: str = Form(...),
    description: str = Form(...),
    stock: int = Form(...),
    delivery_radius: int = Form(...),
    package_items: List[str] = Form(...),
    images: List[UploadFile] = File(None),
    db: Session = Depends(get_db)):
    """Update een specifiek product op basis van ID"""
    product = db.query(Package).filter(Package.package_id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product niet gevonden")
    if product.name != name:
        product.name = name
    if product.description != description:
        product.description = description
    if product.stock != stock:
        product.stock = stock
    if product.delivery_radius != delivery_radius:
        product.delivery_radius = delivery_radius
    if product.package_items != package_items:
        product.package_items = [item.strip() for item in package_items if item.strip()]

    # Update afbeeldingen alleen als er nieuwe zijn geüpload
    if images is not None:                     
        updated_images = product.images.copy()     

        for index, file in enumerate(images):
            if file is None:
                continue                         

            file_extension = file.filename.split(".")[-1]
            filename = f"{uuid.uuid4()}.{file_extension}"
            content = await file.read()

            with open(f"static/{filename}", "wb") as image_file:
                image_file.write(content)

            if index < len(updated_images):
                updated_images[index] = f"/static/{filename}.{file_extension}"
            else:
                updated_images.append(f"/static/{filename}.{file_extension}")

        product.images = updated_images
        
    db.commit()
    db.refresh(product)
    return product

# API endpoint voor het verwijderen van producten
@router.delete("/{product_id}", response_model=Package_response)
async def delete_product(product_id: int, db: Session = Depends(get_db)):
    """Verwijder een specifiek product op basis van ID"""
    product = db.query(Package).filter(Package.package_id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product niet gevonden")
    db.delete(product)
    db.commit()
    return product

products = []

# API endpoint voor het uploaden van product afbeeldingen
@router.post("/{product_id}/images")
async def upload_product_images(product_id: str, files: List[UploadFile] = File(...), db: Session = Depends(get_db)):
    product = db.query(Package).filter(Package.package_id == product_id).first()
    if not product:
        return {"error": "Product niet gevonden"}
    
    image_urls = []
    for file in files:
        file_extension = file.filename.split(".")[-1]
        filename = f"{uuid.uuid4()}.{file_extension}"
        db.add(Image(filename=filename, product_id=product_id))
    
    product["afbeeldingen"].extend(image_urls)
    return {"product_id": product_id, "afbeeldingen": image_urls}

# API endpoint voor het uploaden van afbeeldingen
@router.post("/image")
async def upload_image(file: UploadFile = File(...), db: Session = Depends(get_db)):
    file_extension = file.filename.split(".")[-1]
    filename = f"{uuid.uuid4()}.{file_extension}"
    content = await file.read()
    with open(f"static/{filename}", "wb") as image_file:
        image_file.write(content)
    image_url = f"/static/{filename}"
    return {"filename": filename, "url": image_url}

@router.get("/image")
async def get_image( db: Session = Depends(get_db)):
    images = db.query(Image).all()
    return images