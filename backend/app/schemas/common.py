"""Shared schema primitives: pagination, hyperlinks."""
from __future__ import annotations

from typing import Generic, TypeVar

from pydantic import BaseModel, Field

T = TypeVar("T")


class Pagination(BaseModel):
    page: int = Field(ge=1, default=1)
    page_size: int = Field(ge=1, le=200, default=20)
    total: int = Field(ge=0, default=0)


class Page(BaseModel, Generic[T]):
    items: list[T]
    pagination: Pagination
