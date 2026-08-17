from sqlalchemy.orm import Session

from app.models.image import Image
from app.schemas.image import ImageCreate


def create_image(db: Session, image_data: ImageCreate) -> Image:
    image = Image(
        file_name=image_data.file_name,
        file_path=image_data.file_path,
        status=image_data.status,
        camera_station_id=image_data.camera_station_id,
        captured_at=image_data.captured_at,
    )

    db.add(image)
    db.commit()
    db.refresh(image)

    return image
