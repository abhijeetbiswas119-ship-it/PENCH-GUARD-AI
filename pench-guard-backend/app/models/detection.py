from datetime import datetime

from sqlalchemy import DateTime, Float, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.database import Base


class Detection(Base):
    __tablename__ = "detections"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True,
    )

    image_id: Mapped[int] = mapped_column(
        ForeignKey("images.id"),
        nullable=False,
        index=True,
    )

    label: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
    )

    confidence: Mapped[float] = mapped_column(
        Float,
        nullable=False,
    )

    x1: Mapped[float] = mapped_column(
        Float,
        nullable=False,
    )

    y1: Mapped[float] = mapped_column(
        Float,
        nullable=False,
    )

    x2: Mapped[float] = mapped_column(
        Float,
        nullable=False,
    )

    y2: Mapped[float] = mapped_column(
        Float,
        nullable=False,
    )

    tiger_id: Mapped[int | None] = mapped_column(
        ForeignKey("tigers.id"),
        nullable=True,
        index=True,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        nullable=False,
    )

    image: Mapped["Image"] = relationship(
        "Image",
        back_populates="detections",
    )

    tiger: Mapped["Tiger | None"] = relationship(
        "Tiger",
        back_populates="detections",
    )

    reviews: Mapped[list["Review"]] = relationship(
        "Review",
        back_populates="detection",
    )