from sqlalchemy.orm import Session

from app.models.detection import Detection
from app.schemas.detection import DetectionCreate


def create_detection(
    db: Session,
    detection_data: DetectionCreate,
) -> Detection:
    detection = Detection(
        image_id=detection_data.image_id,
        label=detection_data.label,
        confidence=detection_data.confidence,
        x1=detection_data.x1,
        y1=detection_data.y1,
        x2=detection_data.x2,
        y2=detection_data.y2,
        tiger_id=detection_data.tiger_id,
    )

    db.add(detection)
    db.commit()
    db.refresh(detection)

    return detection