from datetime import datetime

from pydantic import BaseModel, ConfigDict


class ImageBase(BaseModel):
    file_name: str
    file_path: str
    status: str = "pending"
    camera_station_id: int | None = None
    captured_at: datetime | None = None


class ImageCreate(ImageBase):
    pass


class ImageResponse(ImageBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
