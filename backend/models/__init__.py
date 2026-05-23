import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, ForeignKey, Text, Enum as SAEnum
from sqlalchemy.orm import relationship
from core.database import Base


def gen_uuid():
    return str(uuid.uuid4())


class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=gen_uuid)
    email = Column(String, unique=True, nullable=False, index=True)
    name = Column(String, nullable=False)
    hashed_password = Column(String, nullable=False)
    avatar_url = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    jars = relationship("Jar", back_populates="user", cascade="all, delete-orphan")


class Jar(Base):
    __tablename__ = "jars"

    id = Column(String, primary_key=True, default=gen_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    name = Column(String, nullable=False)
    description = Column(String, default="")
    emoji = Column(String, default="🫙")
    color = Column(String, default="#c0392b")
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="jars")
    experiences = relationship("Experience", back_populates="jar", cascade="all, delete-orphan")


class Experience(Base):
    __tablename__ = "experiences"

    id = Column(String, primary_key=True, default=gen_uuid)
    jar_id = Column(String, ForeignKey("jars.id", ondelete="CASCADE"), nullable=False, index=True)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    text = Column(String, nullable=False)
    status = Column(SAEnum("pending", "pulled", "done", name="exp_status"), default="pending")
    photo_url = Column(String, nullable=True)
    memory = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    pulled_at = Column(DateTime, nullable=True)
    done_at = Column(DateTime, nullable=True)

    jar = relationship("Jar", back_populates="experiences")
