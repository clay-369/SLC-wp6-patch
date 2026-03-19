from sqlalchemy import Column, Integer, String, Text, ForeignKey, TIMESTAMP, JSON
from sqlalchemy.orm import relationship
from database import Base

class PendingUser(Base):
    __tablename__ = "pending_user"

    pending_id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String, nullable=False)
    last_name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    password = Column(String, nullable=False)
    street = Column(String, nullable=False)
    house_number = Column(String, nullable=False)
    zipcode = Column(String, nullable=False)
    city = Column(String, nullable=False)
    phone = Column(String)
    
    foodbank_id = Column(Integer, ForeignKey("foodBank.foodbank_id"), nullable=False)


class Customer(Base):
    __tablename__ = "customer"

    customer_id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String, nullable=False)
    last_name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    password = Column(String, nullable=False)
    street = Column(String, nullable=False)
    house_number = Column(String, nullable=False)
    zipcode = Column(String, nullable=False)
    city = Column(String, nullable=False)
    phone = Column(String)
    role = Column(String, nullable=False, default="user")
    
    foodbank_id = Column(Integer, ForeignKey("foodBank.foodbank_id"), nullable=False)
    foodbank = relationship("FoodBank")
    
    orders = relationship("Order", back_populates="customer")


class BankType(Base): 
    __tablename__ = "bankType"

    banktype_id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=False)

    foodbanks = relationship("FoodBank", back_populates="bank_type")


class FoodBank(Base):
    __tablename__ = "foodBank"

    foodbank_id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    password = Column(String, nullable=False)
    street = Column(String, nullable=False)
    house_number = Column(String, nullable=False)
    zipcode = Column(String, nullable=False)
    city = Column(String, nullable=False)

    banktype_id = Column(Integer, ForeignKey("bankType.banktype_id"))
    bank_type = relationship("BankType", back_populates="foodbanks")

    packages = relationship("Package", back_populates="foodbank")


class Package(Base):
    __tablename__ = "package"

    package_id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    stock = Column(Integer, nullable=False)
    delivery_radius = Column(Integer, nullable=False)
    package_items = Column(JSON, nullable=False)
    images = Column(JSON, nullable=False)
    kind = Column(JSON, nullable=True)
    organisations = Column(JSON, nullable=True)
    regions = Column(JSON, nullable=True)

    foodbank_id = Column(Integer, ForeignKey("foodBank.foodbank_id"))
    foodbank = relationship("FoodBank", back_populates="packages")

    # products = relationship("IntermediateTable", back_populates="package")
    orders = relationship("Order", back_populates="package")


# class Product(Base):
#     __tablename__ = "product"

#     product_id = Column(Integer, primary_key=True, index=True)
#     name = Column(String, nullable=False)
#     description = Column(Text, nullable=False)
#     image_url = Column(String)

#     packages = relationship("IntermediateTable", back_populates="product")


# class IntermediateTable(Base):
#     __tablename__ = "intermediateTable"

#     package_id = Column(Integer, ForeignKey("package.package_id"), primary_key=True)
#     product_id = Column(Integer, ForeignKey("product.product_id"), primary_key=True)

#     package = relationship("Package", back_populates="products")
#     product = relationship("Product", back_populates="packages")


class Order(Base):
    __tablename__ = "orders"

    order_id = Column(Integer, primary_key=True)
    order_date = Column(TIMESTAMP)
    delivery_date = Column(TIMESTAMP)

    customer_id = Column(Integer, ForeignKey("customer.customer_id"))
    package_id = Column(Integer, ForeignKey("package.package_id"))

    customer = relationship("Customer", back_populates="orders")
    package = relationship("Package", back_populates="orders")
