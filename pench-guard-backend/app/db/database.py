from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker


DATABASE_URL = "sqlite:///./penchguard.db"


engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False},
)


SessionLocal = sessionmaker(
    bind=engine,
    autocommit=False,
    autoflush=False,
)


class Base(DeclarativeBase):
    pass


def init_db() -> None:
    from app.models.camera_station import CameraStation  # noqa: F401
    from app.models.detection import Detection  # noqa: F401
    from app.models.image import Image  # noqa: F401
    from app.models.review import Review  # noqa: F401
    from app.models.tiger import Tiger  # noqa: F401

    Base.metadata.create_all(bind=engine)