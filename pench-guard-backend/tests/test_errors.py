import asyncio

from app.core.exceptions import global_exception_handler


def test_internal_server_error_handler() -> None:
    response = asyncio.run(
        global_exception_handler(
            request=None,
            exc=RuntimeError("Test exception"),
        )
    )

    assert response.status_code == 500
    assert response.body == (
        b'{"error":{"code":"INTERNAL_SERVER_ERROR",'
        b'"message":"An unexpected internal server error occurred."}}'
    )