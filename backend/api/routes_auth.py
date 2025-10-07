from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from db import models, schemas, session
from core.security import get_password_hash

router = APIRouter()

#dependency to get a DB session
def get_db():
    db = session.SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/register", response_model=schemas.UserRead, status_code=status.HTTP_201_CREATED)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered",
        )
    
    hashed_password = get_password_hash(user.password)
    new_user = models.User(email=user.email, hashed_password= hashed_password)

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user