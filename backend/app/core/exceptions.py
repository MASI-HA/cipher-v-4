"""Unified exception hierarchy with RFC 7807 problem-details rendering."""
from __future__ import annotations

import logging
from typing import Any

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

logger = logging.getLogger("cipher.exceptions")


class AppException(Exception):
    """Base class for every expected application error (RFC 7807 mapped)."""

    status_code: int = 500
    title: str = "Internal Server Error"
    error_code: str = "app_error"

    def __init__(
        self,
        detail: str,
        *,
        status_code: int | None = None,
        title: str | None = None,
        error_code: str | None = None,
        extras: dict[str, Any] | None = None,
    ) -> None:
        super().__init__(detail)
        self.detail = detail
        if status_code is not None:
            self.status_code = status_code
        if title is not None:
            self.title = title
        if error_code is not None:
            self.error_code = error_code
        self.extras = extras or {}

    def to_problem(self, request: Request) -> dict[str, Any]:
        problem: dict[str, Any] = {
            "type": f"https://cipher.dev/problems/{self.error_code}",
            "title": self.title,
            "status": self.status_code,
            "detail": self.detail,
            "instance": request.url.path,
            "error_code": self.error_code,
        }
        problem.update(self.extras)
        return problem


class ValidationFailed(AppException):
    status_code = 400
    title = "Bad Request"
    error_code = "validation_failed"


class NotFound(AppException):
    status_code = 404
    title = "Not Found"
    error_code = "not_found"


class Conflict(AppException):
    status_code = 409
    title = "Conflict"
    error_code = "conflict"


class AuthenticationFailed(AppException):
    status_code = 401
    title = "Unauthorized"
    error_code = "auth_failed"


class PermissionDenied(AppException):
    status_code = 403
    title = "Forbidden"
    error_code = "permission_denied"


class TargetBlocked(AppException):
    """Raised when a target fails SSRF / private-range validation."""

    status_code = 422
    title = "Target Blocked"
    error_code = "target_blocked"


class SandboxError(AppException):
    status_code = 502
    title = "Sandbox Failure"
    error_code = "sandbox_error"


class RateLimitExceeded(AppException):
    status_code = 429
    title = "Too Many Requests"
    error_code = "rate_limited"


def _problem_response(payload: dict[str, Any]) -> JSONResponse:
    return JSONResponse(
        status_code=int(payload["status"]),
        content=payload,
        media_type="application/problem+json",
    )


def install_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(AppException)
    async def app_exception_handler(request: Request, exc: AppException) -> JSONResponse:
        return _problem_response(exc.to_problem(request))

    @app.exception_handler(RequestValidationError)
    async def validation_handler(
        request: Request, exc: RequestValidationError
    ) -> JSONResponse:
        safe_errors = [
            {"loc": e.get("loc"), "msg": e.get("msg"), "type": e.get("type")}
            for e in exc.errors()
        ]
        problem: dict[str, Any] = {
            "type": "https://cipher.dev/problems/validation_failed",
            "title": "Bad Request",
            "status": 422,
            "detail": "Request validation failed.",
            "instance": request.url.path,
            "error_code": "validation_failed",
            "errors": safe_errors,
        }
        return _problem_response(problem)

    @app.exception_handler(Exception)
    async def unhandled_handler(request: Request, exc: Exception) -> JSONResponse:
        logger.exception("Unhandled exception on %s %s", request.method, request.url.path)
        problem: dict[str, Any] = {
            "type": "https://cipher.dev/problems/internal_error",
            "title": "Internal Server Error",
            "status": 500,
            "detail": "An unexpected error occurred.",
            "instance": request.url.path,
            "error_code": "internal_error",
        }
        return _problem_response(problem)
