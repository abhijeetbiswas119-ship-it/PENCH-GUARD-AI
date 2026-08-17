from sqlalchemy.orm import Session

from app.models.tiger import Tiger
from app.schemas.tiger import TigerCreate


def create_tiger(db: Session, tiger_data: TigerCreate) -> Tiger:
    tiger = Tiger(
        tiger_code=tiger_data.tiger_code,
        name=tiger_data.name,
        sex=tiger_data.sex,
        status=tiger_data.status,
    )

    db.add(tiger)
    db.commit()
    db.refresh(tiger)

    return tiger