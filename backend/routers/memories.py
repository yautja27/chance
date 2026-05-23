from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from core.database import get_db
from core.security import get_current_user
import models
import schemas

router = APIRouter(prefix="/memories", tags=["memories"])


@router.get("", response_model=List[schemas.MemoryEntry])
def list_memories(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    exps = (
        db.query(models.Experience)
        .filter(
            models.Experience.user_id == current_user.id,
            models.Experience.status == "done",
            models.Experience.memory.isnot(None),
        )
        .order_by(models.Experience.done_at.desc())
        .all()
    )

    result = []
    for exp in exps:
        jar = exp.jar
        jar_out = schemas.JarOut(
            id=jar.id, user_id=jar.user_id, name=jar.name,
            description=jar.description, emoji=jar.emoji, color=jar.color,
            created_at=jar.created_at,
            experience_count=len(jar.experiences),
            pending_count=sum(1 for e in jar.experiences if e.status != "done"),
            done_count=sum(1 for e in jar.experiences if e.status == "done"),
        )
        result.append(schemas.MemoryEntry(experience=exp, jar=jar_out))

    return result
