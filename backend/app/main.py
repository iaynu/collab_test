"""Orders API (개발자 A 소유)."""
from __future__ import annotations

from typing import List

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(title="Orders API", version="1.0.0")


class Item(BaseModel):
    sku: str
    quantity: int


class Pricing(BaseModel):
    total: float
    tax: float


class Order(BaseModel):
    id: int
    status: str
    pricing: Pricing
    currency: str
    items: List[Item]


_ORDERS = {
    1: {"id": 1, "status": "paid", "pricing": {"total": 42.5, "tax": 3.5}, "currency": "USD",
        "items": [{"sku": "A-1", "quantity": 2}]},
    2: {"id": 2, "status": "pending", "pricing": {"total": 10.0, "tax": 0.8}, "currency": "USD",
        "items": [{"sku": "B-7", "quantity": 1}]},
}


@app.get("/orders/{order_id}", response_model=Order)
def get_order(order_id: int) -> dict:
    if order_id not in _ORDERS:
        raise HTTPException(status_code=404, detail="not found")
    return _ORDERS[order_id]


@app.get("/orders", response_model=List[Order])
def list_orders(page: int = 1) -> list:
    return list(_ORDERS.values())
