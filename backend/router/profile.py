from fastapi import APIRouter, HTTPException, Depends, Header
from pydantic import BaseModel, EmailStr
from typing import List, Optional
from sqlalchemy.orm import Session
from database import get_db
from tables import Customer, Order

router = APIRouter(prefix="/api/profile", tags=["profile"])


class Profile(BaseModel):
    first_name: str
    last_name: str
    username: str
    email: EmailStr
    avatar_url: Optional[str] = None


class Address(BaseModel):
    street: str
    city: str
    house_number: str
    post_code: str


class OrderSummary(BaseModel):
    id: str
    title: str
    status: str
    items: int


def get_current_user_email(authorization: Optional[str] = Header(None)) -> Optional[str]:
    return authorization


@router.get("/me", response_model=Profile)
async def get_profile(
    user_email: Optional[str] = Header(None, alias="X-User-Email"),
    db: Session = Depends(get_db)
):
    if not user_email:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    customer = db.query(Customer).filter(Customer.email == user_email).first()
    if not customer:
        raise HTTPException(status_code=404, detail="User not found")
    
    return Profile(
        first_name=customer.first_name,
        last_name=customer.last_name,
        username=customer.email.split("@")[0],
        email=customer.email,
        avatar_url=None
    )


class ProfileUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    username: Optional[str] = None
    email: Optional[EmailStr] = None
    avatar_url: Optional[str] = None


@router.put("/me", response_model=Profile)
async def update_profile(
    payload: ProfileUpdate,
    user_email: Optional[str] = Header(None, alias="X-User-Email"),
    db: Session = Depends(get_db)
):
    if not user_email:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    customer = db.query(Customer).filter(Customer.email == user_email).first()
    if not customer:
        raise HTTPException(status_code=404, detail="User not found")
    
    if payload.first_name is not None:
        customer.first_name = payload.first_name
    if payload.last_name is not None:
        customer.last_name = payload.last_name
    if payload.email is not None:
        customer.email = payload.email
    
    db.commit()
    db.refresh(customer)
    
    return Profile(
        first_name=customer.first_name,
        last_name=customer.last_name,
        username=customer.email.split("@")[0],
        email=customer.email,
        avatar_url=None
    )


@router.get("/address", response_model=Address)
async def get_address(
    user_email: Optional[str] = Header(None, alias="X-User-Email"),
    db: Session = Depends(get_db)
):
    if not user_email:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    customer = db.query(Customer).filter(Customer.email == user_email).first()
    if not customer:
        raise HTTPException(status_code=404, detail="User not found")
    
    return Address(
        street=customer.street,
        city=customer.city,
        house_number=customer.house_number,
        post_code=customer.zipcode
    )


class AddressUpdate(BaseModel):
    street: Optional[str] = None
    city: Optional[str] = None
    house_number: Optional[str] = None
    post_code: Optional[str] = None


@router.put("/address", response_model=Address)
async def update_address(
    payload: AddressUpdate,
    user_email: Optional[str] = Header(None, alias="X-User-Email"),
    db: Session = Depends(get_db)
):
    if not user_email:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    customer = db.query(Customer).filter(Customer.email == user_email).first()
    if not customer:
        raise HTTPException(status_code=404, detail="User not found")
    
    if payload.street is not None:
        customer.street = payload.street
    if payload.city is not None:
        customer.city = payload.city
    if payload.house_number is not None:
        customer.house_number = payload.house_number
    if payload.post_code is not None:
        customer.zipcode = payload.post_code
    
    db.commit()
    db.refresh(customer)
    
    return Address(
        street=customer.street,
        city=customer.city,
        house_number=customer.house_number,
        post_code=customer.zipcode
    )


@router.get("/orders", response_model=List[OrderSummary])
async def list_orders(
    user_email: Optional[str] = Header(None, alias="X-User-Email"),
    db: Session = Depends(get_db)
):
    if not user_email:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    customer = db.query(Customer).filter(Customer.email == user_email).first()
    if not customer:
        raise HTTPException(status_code=404, detail="User not found")
    
    orders = db.query(Order).filter(Order.customer_id == customer.customer_id).all()
    
    result = []
    for order in orders:
        result.append(OrderSummary(
            id=str(order.order_id),
            title=order.package.name if order.package else "Pakket",
            status="verwerkt" if order.delivery_date else "in behandeling",
            items=len(order.package.package_items) if order.package and order.package.package_items else 0
        ))
    
    return result
