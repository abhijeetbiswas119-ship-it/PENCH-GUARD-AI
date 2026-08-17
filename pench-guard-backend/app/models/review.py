from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.database import Base


class Review(Base):
    __tablename__ = "reviews"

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

    detection_id: Mapped[int | None] = mapped_column(
        ForeignKey("detections.id"),
        nullable=True,
        index=True,
    )

    tiger_id: Mapped[int | None] = mapped_column(
        ForeignKey("tigers.id"),
        nullable=True,
        index=True,
    )

    decision: Mapped[str] = mapped_column(
        String(50),
        nullable=False,
    )

    reviewer: Mapped[str | None] = mapped_column(
        String(100),
        nullable=True,
    )

    notes: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        nullable=False,
    )

    image: Mapped["Image"] = relationship(
        "Image",
        back_populates="reviews",
    )

    detection: Mapped["Detection | None"] = relationship(
        "Detection",
        back_populates="reviews",
    )

    tiger: Mapped["Tiger | None"] = relationship(
        "Tiger",
        back_populates="reviews",
    )