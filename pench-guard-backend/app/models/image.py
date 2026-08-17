from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.database import Base


class Image(Base):
    __tablename__ = "images"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True,
    )

    file_name: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    file_path: Mapped[str] = mapped_column(
        String(500),
        unique=True,
        nullable=False,
        index=True,
    )

    status: Mapped[str] = mapped_column(
        String(30),
        nullable=False,
        default="pending",
    )

    camera_station_id: Mapped[int | None] = mapped_column(
        ForeignKey("camera_stations.id"),
        nullable=True,
        index=True,
    )

    captured_at: Mapped[datetime | None] = mapped_column(
        DateTime,
        nullable=True,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        nullable=False,
    )

    camera_station: Mapped["CameraStation | None"] = relationship(
        "CameraStation",
        back_populates="images",
    )

    detections: Mapped[list["Detection"]] = relationship(
        "Detection",
        back_populates="image",
    )

    reviews: Mapped[list["Review"]] = relationship(
        "Review",
        back_populates="image",
    )
