from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from typing import List
from core.database import get_db
from core.security import get_current_user
import models
import schemas

router = APIRouter(prefix="/experiences", tags=["experiences"])


@router.post("", response_model=schemas.ExperienceOut, status_code=201)
def create_experience(
    payload: schemas.ExperienceCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    jar = db.query(models.Jar).filter(models.Jar.id == payload.jar_id, models.Jar.user_id == current_user.id).first()
    if not jar:
        raise HTTPException(404, "Jar not found")
    exp = models.Experience(
        jar_id=payload.jar_id,
        user_id=current_user.id,
        text=payload.text,
    )
    db.add(exp)
    db.commit()
    db.refresh(exp)
    return exp


@router.patch("/{exp_id}/complete", response_model=schemas.ExperienceOut)
def complete_experience(
    exp_id: str,
    payload: schemas.ExperienceComplete,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    exp = db.query(models.Experience).filter(
        models.Experience.id == exp_id,
        models.Experience.user_id == current_user.id,
    ).first()
    if not exp:
        raise HTTPException(404, "Experience not found")
    if exp.status == "done":
        raise HTTPException(400, "Already completed")
    exp.status = "done"
    exp.memory = payload.memory
    exp.photo_url = payload.photo_url
    exp.done_at = datetime.utcnow()
    db.commit()
    db.refresh(exp)
    return exp


@router.delete("/{exp_id}", status_code=204)
def delete_experience(
    exp_id: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    exp = db.query(models.Experience).filter(
        models.Experience.id == exp_id,
        models.Experience.user_id == current_user.id,
    ).first()
    if not exp:
        raise HTTPException(404, "Experience not found")
    db.delete(exp)
    db.commit()
