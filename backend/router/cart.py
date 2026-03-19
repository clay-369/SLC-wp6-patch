from datetime import date, datetime, timezone, timedelta
from typing import Dict, List
import json

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from database import get_db
from tables import Package, Order
from .profile import OrderSummary
router = APIRouter(prefix="/api/cart", tags=["cart"])

class CartItem(BaseModel):
    product_id: int
    name: str
    main_image: str
    voorraad: int
    quantity: int = 1

class CartResponse(BaseModel):
    items: List[CartItem]

class AddItemRequest(BaseModel):
    product_id: int
    quantity: int = 1

class CheckOutRequest(BaseModel):
    delivery_date: date
    customer_id: int | None = None

class CheckOutResponse(BaseModel):
    success: bool
    order: OrderSummary

current_cart: Dict[int, CartItem] = {}

@router.get("", response_model=CartResponse)
async def get_cart() -> CartResponse:
    return CartResponse(items=list(current_cart.values()))

@router.post("/items", response_model=CartResponse)
async def add_item(payload: AddItemRequest, db: Session = Depends(get_db)) -> CartResponse:
    package = (
        db.query(Package)
        .filter(Package.package_id == payload.product_id)
        .first()
    )
    if not package:
        raise HTTPException(status_code=404, detail="Product niet geeevonden")
    images = getattr(package, "images", []) or []
    if isinstance(images, str):
        try:
            images = json.loads(images)
        except Exception:
            images = []
    main_image = (images[0] if isinstance(images, list) and images else "https://via.placeholder.com/600x400.png?text-Prodct")

    voorraad = getattr(package, "stock", 0) or 0
    existing = current_cart.get(package.package_id)
    quantity = (existing.quantity if existing else 0) + payload.quantity
    current_cart[package.package_id] = CartItem(
        product_id=package.package_id,
        name=package.name,
        main_image=main_image,
        voorraad=voorraad,
        quantity=quantity,
    )
    return CartResponse(items=list(current_cart.values()))

@router.delete("/items/{product_id}", response_model=CartResponse)
async def remove_item(product_id: int) -> CartResponse:
    if product_id in current_cart:
        del current_cart[product_id]
    return CartResponse(items=list(current_cart.values()))

@router.delete("", response_model=CartResponse)
async def clear_cart() -> CartResponse:
    current_cart.clear()
    return CartResponse(items=[])

@router.post("/checkout", response_model=CheckOutResponse)
async def checkout(payload: CheckOutRequest, db: Session = Depends(get_db)) -> CheckOutResponse:
    if not current_cart:
        raise HTTPException(status_code=400, detail="Winkelwagen is leeg")
    if payload.customer_id is not None:
        last = (
            db.query(Order).filter(Order.customer_id == payload.customer_id).order_by(Order.delivery_date.desc()).first()
        )
        if last and last.delivery_date:
            last_date = last.delivery_date.date() if isinstance(last.delivery_date, datetime) else last.delivery_date
            min_allowed = last_date + timedelta(days=6)
            if payload.delivery_date < min_allowed:
                raise HTTPException(
                    status_code=400,
                    detail=f"U kunt pas weer bestellen vanaf {min_allowed.isoformat()}",
                )
    total_items = sum(item.quantity for item in current_cart.values())
    last_order: Order | None = None
    for item in current_cart.values():
        db_order = Order(
            order_date=datetime.utcnow(),
            delivery_date=datetime(payload.delivery_date.year, payload.delivery_date.month, payload.delivery_date.day, 12, 0, 0, tzinfo=timezone.utc,),
            customer_id=payload.customer_id,
            package_id=item.product_id,
        )
        db.add(db_order)
        last_order = db_order
    db.commit()
    if last_order is None:
        raise HTTPException(status_code=500, detail="Fout bij het verwerken van de bestelling")

    order_summary = OrderSummary(
        id=str(last_order.order_id),
        title=f"Bestelling ({total_items} pakketten)",
        status="In behandeling",
        items=total_items,
    )

    current_cart.clear()

    return CheckOutResponse(success=True, order=order_summary)