from hashlib import sha256

def hash_password(password: str):
    return sha256(password.encode("utf-8")).hexdigest()

foodbanks_db = [
    {
        "name": "Voedselbank Amsterdam",
        "email": "amsterdam@voedselbank.nl",
        "password": hash_password("amsterdam123"),
        "street": "Hoofdweg",
        "house_number": "100",
        "zipcode": "1000 AA",
        "city": "Amsterdam",
        "banktype_id": 1
    },
    {
        "name": "Voedselbank Rotterdam",
        "email": "rotterdam@voedselbank.nl",
        "password": hash_password("rotterdam123"),
        "street": "Haven",
        "house_number": "50",
        "zipcode": "3000 BB",
        "city": "Rotterdam",
        "banktype_id": 1
    },
    {
        "name": "Voedselbank Utrecht",
        "email": "utrecht@voedselbank.nl",
        "password": hash_password("utrecht123"),
        "street": "Domstraat",
        "house_number": "75",
        "zipcode": "3500 CC",
        "city": "Utrecht",
        "banktype_id": 1
    },
]
