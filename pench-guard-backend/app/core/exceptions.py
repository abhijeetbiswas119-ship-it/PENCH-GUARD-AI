from fastapi import Request
from fastapi.responses import JSONResponse

from app.schemas.errors import ErrorResponse


async def global_exception_handler(
    request: Request,
    exc: Exception,
) -> JSONResponse:
    error_response = ErrorResponse(
        error={
            "code": "INTERNAL_SERVER_ERROR",
            "message": "An unexpected internal server error occurred.",
        }
    )

    return JSONResponse(
        status_code=500,
        content=error_response.model_dump(),
    )