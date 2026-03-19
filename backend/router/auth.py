from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr
from database import get_db
from tables import Customer, PendingUser, FoodBank
from hashlib import sha256

router = APIRouter(prefix="/api/auth", tags=["auth"])

def hash_password(password: str):
    return sha256(password.encode("utf-8")).hexdigest()

class LoginRequest(BaseModel):
    email: str
    password: str

class RegisterRequest(BaseModel):
    first_name: str
    last_name: str
    email: str
    password: str
    street: str
    house_number: str
    zipcode: str
    city: str
    phone: str
    foodbank_id: int

class AuthResponse(BaseModel):
    success: bool
    message: str
    user: dict | None = None

@router.post("/login", response_model=AuthResponse)
def login(request: LoginRequest, db: Session = Depends(get_db)):
    # Hash het wachtwoord
    hashed_password = hash_password(request.password)
    
    # Zoek de gebruiker
    customer = db.query(Customer).filter(
        Customer.email == request.email,
        Customer.password == hashed_password
    ).first()
    
    if not customer:
        print("Customer not found")
        return AuthResponse(
            success=False,
            message="Email of wachtwoord is onjuist",
            user=None
        )
    
    # Return gebruiker data inclusief role
    return AuthResponse(
        success=True,
        message="Login succesvol",
        user={
            "customer_id": customer.customer_id,
            "first_name": customer.first_name,
            "last_name": customer.last_name,
            "email": customer.email,
            "role": customer.role,
            "street": customer.street,
            "house_number": customer.house_number,
            "zipcode": customer.zipcode,
            "city": customer.city,
            "phone": customer.phone,
            "foodbank_id": customer.foodbank_id
        }
    )

@router.get("/foodbanks")
def get_foodbanks(db: Session = Depends(get_db)):
    """Haal alle voedselbanken op voor registratie"""
    foodbanks = db.query(FoodBank).all()
    
    foodbanks_list = []
    for foodbank in foodbanks:
        foodbanks_list.append({
            "foodbank_id": foodbank.foodbank_id,
            "name": foodbank.name,
            "city": foodbank.city
        })
    
    return {"success": True, "foodbanks": foodbanks_list}

@router.post("/register", response_model=AuthResponse)
def register(request: RegisterRequest, db: Session = Depends(get_db)):
    # Check of email al bestaat in customers of pending
    existing_customer = db.query(Customer).filter(Customer.email == request.email).first()
    existing_pending = db.query(PendingUser).filter(PendingUser.email == request.email).first()
    
    if existing_customer or existing_pending:
        return AuthResponse(
            success=False,
            message="Email is al in gebruik",
            user=None
        )
    
    # Hash het wachtwoord
    hashed_password = hash_password(request.password)
    
    # Maak nieuwe pending user aan (wacht op admin goedkeuring)
    new_pending = PendingUser(
        first_name=request.first_name,
        last_name=request.last_name,
        email=request.email,
        password=hashed_password,
        street=request.street,
        house_number=request.house_number,
        zipcode=request.zipcode,
        city=request.city,
        phone=request.phone,
        foodbank_id=request.foodbank_id
    )
    
    db.add(new_pending)
    db.commit()
    db.refresh(new_pending)
    
    return AuthResponse(
        success=True,
        message="Registratie aangevraagd. Wacht op goedkeuring van een admin.",
        user=None
    )


# Admin endpoints
@router.get("/admin/pending-users/{admin_foodbank_id}")
def get_pending_users(admin_foodbank_id: int, db: Session = Depends(get_db)):
    """Haal alle pending users op voor de voedselbank van de admin"""
    pending_users = db.query(PendingUser).filter(
        PendingUser.foodbank_id == admin_foodbank_id
    ).all()
    
    users_list = []
    for user in pending_users:
        users_list.append({
            "pending_id": user.pending_id,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "email": user.email,
            "street": user.street,
            "house_number": user.house_number,
            "zipcode": user.zipcode,
            "city": user.city,
            "phone": user.phone,
            "foodbank_id": user.foodbank_id
        })
    
    return {"success": True, "pending_users": users_list}


@router.post("/admin/approve/{pending_id}")
def approve_user(pending_id: int, db: Session = Depends(get_db)):
    """Keur een pending user goed en verplaats naar customers"""
    # Zoek pending user
    pending = db.query(PendingUser).filter(PendingUser.pending_id == pending_id).first()
    
    if not pending:
        raise HTTPException(status_code=404, detail="Pending user niet gevonden")
    
    # Maak nieuwe customer aan
    new_customer = Customer(
        first_name=pending.first_name,
        last_name=pending.last_name,
        email=pending.email,
        password=pending.password,
        street=pending.street,
        house_number=pending.house_number,
        zipcode=pending.zipcode,
        city=pending.city,
        phone=pending.phone,
        role="user",
        foodbank_id=pending.foodbank_id
    )
    
    db.add(new_customer)
    db.delete(pending)
    db.commit()
    
    return {"success": True, "message": "User goedgekeurd"}


@router.post("/admin/reject/{pending_id}")
def reject_user(pending_id: int, db: Session = Depends(get_db)):
    """Keur een pending user af en verwijder"""
    pending = db.query(PendingUser).filter(PendingUser.pending_id == pending_id).first()
    
    if not pending:
        raise HTTPException(status_code=404, detail="Pending user niet gevonden")
    
    db.delete(pending)
    db.commit()
    
    return {"success": True, "message": "User afgewezen"}
