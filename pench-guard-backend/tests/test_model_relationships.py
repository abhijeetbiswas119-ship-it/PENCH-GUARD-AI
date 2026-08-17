from app.models.camera_station import CameraStation
from app.models.detection import Detection
from app.models.image import Image
from app.models.review import Review
from app.models.tiger import Tiger


def test_model_relationships_exist() -> None:
    assert hasattr(CameraStation, "images")

    assert hasattr(Image, "camera_station")
    assert hasattr(Image, "detections")
    assert hasattr(Image, "reviews")

    assert hasattr(Detection, "image")
    assert hasattr(Detection, "tiger")
    assert hasattr(Detection, "reviews")

    assert hasattr(Tiger, "detections")
    assert hasattr(Tiger, "reviews")

    assert hasattr(Review, "image")
    assert hasattr(Review, "detection")
    assert hasattr(Review, "tiger")