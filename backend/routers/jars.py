from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
import random
from datetime import datetime
from core.database import get_db
from core.security import get_current_user
import models
import schemas

router = APIRouter(prefix="/jars", tags=["jars"])


def jar_to_out(jar: models.Jar) -> schemas.JarOut:
    exps = jar.experiences
    pending = sum(1 for e in exps if e.status != "done")
    done = sum(1 for e in exps if e.status == "done")
    return schemas.JarOut(
        id=jar.id,
        user_id=jar.user_id,
        name=jar.name,
        description=jar.description,
        emoji=jar.emoji,
        color=jar.color,
        created_at=jar.created_at,
        experience_count=len(exps),
        pending_count=pending,
        done_count=done,
    )


@router.get("", response_model=List[schemas.JarOut])
def list_jars(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    jars = db.query(models.Jar).filter(models.Jar.user_id == current_user.id).order_by(models.Jar.created_at).all()
    return [jar_to_out(j) for j in jars]


@router.post("", response_model=schemas.JarOut, status_code=201)
def create_jar(
    payload: schemas.JarCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    jar = models.Jar(user_id=current_user.id, **payload.model_dump())
    db.add(jar)
    db.commit()
    db.refresh(jar)
    return jar_to_out(jar)


@router.get("/{jar_id}", response_model=schemas.JarOut)
def get_jar(
    jar_id: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    jar = db.query(models.Jar).filter(models.Jar.id == jar_id, models.Jar.user_id == current_user.id).first()
    if not jar:
        raise HTTPException(404, "Jar not found")
    return jar_to_out(jar)


@router.patch("/{jar_id}", response_model=schemas.JarOut)
def update_jar(
    jar_id: str,
    payload: schemas.JarUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    jar = db.query(models.Jar).filter(models.Jar.id == jar_id, models.Jar.user_id == current_user.id).first()
    if not jar:
        raise HTTPException(404, "Jar not found")
    for k, v in payload.model_dump(exclude_none=True).items():
        setattr(jar, k, v)
    db.commit()
    db.refresh(jar)
    return jar_to_out(jar)


@router.delete("/{jar_id}", status_code=204)
def delete_jar(
    jar_id: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    jar = db.query(models.Jar).filter(models.Jar.id == jar_id, models.Jar.user_id == current_user.id).first()
    if not jar:
        raise HTTPException(404, "Jar not found")
    db.delete(jar)
    db.commit()


@router.get("/{jar_id}/experiences", response_model=List[schemas.ExperienceOut])
def list_experiences(
    jar_id: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    jar = db.query(models.Jar).filter(models.Jar.id == jar_id, models.Jar.user_id == current_user.id).first()
    if not jar:
        raise HTTPException(404, "Jar not found")
    return jar.experiences


@router.post("/{jar_id}/pull", response_model=schemas.ExperienceOut)
def pull_experience(
    jar_id: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    jar = db.query(models.Jar).filter(models.Jar.id == jar_id, models.Jar.user_id == current_user.id).first()
    if not jar:
        raise HTTPException(404, "Jar not found")
    pending = [e for e in jar.experiences if e.status == "pending"]
    if not pending:
        raise HTTPException(400, "No pending experiences in this jar")
    chosen = random.choice(pending)
    chosen.status = "pulled"
    chosen.pulled_at = datetime.utcnow()
    db.commit()
    db.refresh(chosen)
    return chosen
