from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional, List
from datetime import datetime


# ── Auth ──────────────────────────────────────────────
class RegisterRequest(BaseModel):
    name: str
    email: EmailStr
    password: str

    @field_validator("password")
    def password_min_length(cls, v):
        if len(v) < 6:
            raise ValueError("Password must be at least 6 characters")
        return v


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserOut(BaseModel):
    id: str
    email: str
    name: str
    avatar_url: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


# ── Jars ──────────────────────────────────────────────
class JarCreate(BaseModel):
    name: str
    description: str = ""
    emoji: str = "🫙"
    color: str = "#c0392b"


class JarUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    emoji: Optional[str] = None
    color: Optional[str] = None


class JarOut(BaseModel):
    id: str
    user_id: str
    name: str
    description: str
    emoji: str
    color: str
    created_at: datetime
    experience_count: int = 0
    pending_count: int = 0
    done_count: int = 0

    class Config:
        from_attributes = True


# ── Experiences ───────────────────────────────────────
class ExperienceCreate(BaseModel):
    text: str
    jar_id: str


class ExperienceComplete(BaseModel):
    memory: str
    photo_url: Optional[str] = None

    @field_validator("memory")
    def memory_min_words(cls, v):
        words = len(v.strip().split())
        if words < 50:
            raise ValueError(f"Memory must be at least 50 words (got {words})")
        return v


class ExperienceOut(BaseModel):
    id: str
    jar_id: str
    user_id: str
    text: str
    status: str
    photo_url: Optional[str]
    memory: Optional[str]
    created_at: datetime
    pulled_at: Optional[datetime]
    done_at: Optional[datetime]

    class Config:
        from_attributes = True


# ── Memories ──────────────────────────────────────────
class MemoryEntry(BaseModel):
    experience: ExperienceOut
    jar: JarOut

    class Config:
        from_attributes = True


# ── Upload ────────────────────────────────────────────
class UploadOut(BaseModel):
    url: str
