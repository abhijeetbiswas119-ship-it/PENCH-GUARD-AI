from datetime import datetime

from pydantic import BaseModel, ConfigDict


class DetectionBase(BaseModel):
    image_id: int
    label: str
    confidence: float
    x1: float
    y1: float
    x2: float
    y2: float
    tiger_id: int | None = None


class DetectionCreate(DetectionBase):
    pass


class DetectionResponse(DetectionBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)