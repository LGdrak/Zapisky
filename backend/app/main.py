from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBasic, HTTPBasicCredentials

import config_parser
config_parser.run()

from mysql.mysql import Base, engine
from sqlalchemy.orm import Session
from mysql.model import User

from hashlib import sha256

import random
import string


# Local packages
import mysql.schema
import payload_validation
import mysql.mysql


app = FastAPI()
security = HTTPBasic()

try:
    import automated_email
    automated_email.initialize()
except ConnectionRefusedError:
    print("[Automated Email] Connection refused. The function of resetting a password via email will be unavailable.")

def run():
    Base.metadata.create_all(bind=engine)

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["http://localhost:5173"], 
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

"""
def get_current_username(credentials: HTTPBasicCredentials = Depends(security)):
        is_username = secrets.compare_digest(credentials.username.encode(), b"admin")
        is_password = secrets.compare_digest(credentials.password.encode(), b"password")
        if not (is_username and is_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect username or password",
                headers={"WWW-Authenticate": "Basic"},
            )
        return credentials.username
"""

def validate_password(password: str):
    """
    Checks the password which has to be:
    - at least 8 characters
    - include a capital letter
    - include number
    """
    length_condition: bool = False
    capital_condition: bool = False
    number_condition: bool = False

    for letter in password:
        if letter.isupper():
            capital_condition = True
        if letter.isdigit():
            number_condition = True

    if len(password) >= 8:
        length_condition = True

    return length_condition and capital_condition and number_condition

def add_user_to_db(user: mysql.schema.InputValUser, db:Session = mysql.mysql.get_db()):
    """
    Adds user to the database.
    """
    new_user: User = User(name = user.name, id = user.id, password = user.password)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)


def validate_email(email: str):
    if not email.count("@") == 1 or email.count(".") == 0 or email.find(".", email.find("@")) == 0:
        return False

    # Open database.
    db: Session = mysql.mysql.get_db()

    # Check whether email already existsin the databse.
    if db.query(User).filter_by(id=email).first() is not None:
        return False
    return True


def generate_random_password():
    password: list = [random.choice(string.ascii_uppercase), random.choice(string.digits)]
    for i in range(14):
        password += random.choice(string.ascii_uppercase + string.ascii_uppercase.lower() + string.digits + string.punctuation)

    return random.shuffle(password)


"""
Expose FastAPI ports
"""

@app.put("/create_account")
def create_account(params: payload_validation.InputCreateUser):
    if not validate_email(params.params["email"]):
        raise HTTPException(status_code=409, detail="Email already in use.")
    if not validate_password(params.params["password"]):
        raise HTTPException(status_code=409, detail="Password doesn't meet the criteria.")
    

    new_user: mysql.schema.InputValUser = mysql.schema.InputValUser(id=params.params["email"],
    name=params.params["username"],
    password=sha256(bytes(params.params['password'], 'utf-8')).hexdigest())
    add_user_to_db(new_user)

@app.post("/login")
def login(auth: payload_validation.InputLoginUser):
    db: Session = mysql.mysql.get_db()
    if db.query(User).filter_by(id=auth.auth["email"], password=sha256(bytes(auth.auth['password'], 'utf-8')).hexdigest()).first() is None:
        raise HTTPException(status_code=409, detail="Incorrect email or password.")

@app.post("/reset_password")
def reset_password(email: str, old_password: str, new_password: str):
    db: Session = mysql.mysql.get_db()
    if db.query(User).filter_by(id=auth.auth["email"], password=sha256(bytes(old_password, 'utf-8')).hexdigest()).first() is None:
        raise HTTPException(status_code=409, detail="Incorrect email or password.")
    db.query(User).filter_by(id=auth.auth["email"], password=sha256(bytes(old_password, 'utf-8')).hexdigest()).first().password = new_password
    return {"Done. You may close this window now."}

@app.get("/users")
def send_reset_password_email(email: str, new_password: str = generate_random_password()):
    db: Session = mysql.mysql.get_db()
    """
    Resets a password and sends an automated email. 
    """

    MESSAGE = f"""Subject: Password reset for Zapisky
    Greetings,

    DO NOT SHARE THIS

    proceed to this link to reset your password for Zapisky.
    http://0.0.0.0:8000/reset_password?email={email}&{db.query(User).filter_by(id=email).first().password}&{new_password}

    Your new password is: 
    {new_password}

    Team Zapisky
    """
    automated_email.send(email, MESSAGE)



















