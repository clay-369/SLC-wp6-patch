from sqlalchemy.orm import Session
from database import engine, Base
from tables import Package, Customer, BankType, FoodBank

from startdata.products import products_db  
from startdata.customers import customers_db
from startdata.bankType import bankType_db
from startdata.foodbanks import foodbanks_db

def init_db():
    # Maak alle tabellen aan
    Base.metadata.create_all(bind=engine)
    add_banktypes()
    add_foodbanks()
    add_customers()
    add_products()

def add_banktypes():
    db = Session(bind=engine)
    # Check of er al banktypes bestaan
    if db.query(BankType).count() == 0:
        for banktype in bankType_db:
            db.add(BankType(
                name=banktype["name"],
                description=banktype["description"]
            ))
        db.commit()
    db.close()

def add_foodbanks():
    db = Session(bind=engine)
    # Check of er al foodbanks bestaan
    if db.query(FoodBank).count() == 0:
        for foodbank in foodbanks_db:
            db.add(FoodBank(
                name=foodbank["name"],
                email=foodbank["email"],
                password=foodbank["password"],
                street=foodbank["street"],
                house_number=foodbank["house_number"],
                zipcode=foodbank["zipcode"],
                city=foodbank["city"],
                banktype_id=foodbank["banktype_id"]
            ))
        db.commit()
    db.close()

def add_customers():
    db = Session(bind=engine)
    # Check of er al customers bestaan
    if db.query(Customer).count() == 0:
        for customer in customers_db:
            db.add(Customer(
                first_name=customer["first_name"],
                last_name=customer["last_name"],
                email=customer["email"],
                password=customer["password"],
                street=customer["street"],
                house_number=customer["house_number"],
                zipcode=customer["zipcode"],
                city=customer["city"],
                phone=customer["phone"],
                role=customer.get("role", "user"),
                foodbank_id=customer["foodbank_id"]
            ))
        db.commit()
    db.close()

def add_products():
    db = Session(bind=engine)

    # Check of er al producten bestaan
    if db.query(Package).count() == 0:
        for product in products_db:
            db.add(Package(
                name=product["naam"],
                description=product["beschrijving"],
                stock=product["voorraad"],
                delivery_radius=product["bezorgradius"],
                package_items=product["pakket_items"],
                images=product["afbeeldingen"],
                kind=product["soorten"],
                organisations=product["organisaties"],
                regions=product["regio"]
            ))
        db.commit()

    db.close()
