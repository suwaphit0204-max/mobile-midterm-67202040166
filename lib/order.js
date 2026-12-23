"use client";
import { createContext, useContext, useEffect, useState } from "react";

export const PRODUCTS = [
  { id: "cake", name: "เค้กเนยสด", price: 350, icon: "🍰" },
  { id: "cookie", name: "คุกกี้เนย", price: 180, icon: "🍪" },
  { id: "brownie", name: "บราวนี่", price: 150, icon: "🍫" },
];
const EMPTY = { qty: {}, method: "pickup", name: "", phone: "", address: "", code: "" };

export const qtyError = (v) => {
  if (v === undefined || v === "") return "";
  const n = Number(v);
  if (n < 0) return "จำนวนติดลบไม่ได้";
  if (n === 0) return "จำนวนต้องมากกว่า 0 หรือเว้นว่างไว้";
  if (!Number.isInteger(n) || n > 100) return "กรอกจำนวนเต็ม 1–100";
  return "";
};

export function calculate({ qty, method }) {
  const items = PRODUCTS.filter((p) => qty[p.id] && !qtyError(qty[p.id]))
    .map((p) => ({ ...p, qty: Number(qty[p.id]), total: Number(qty[p.id]) * p.price }));
  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const discount = subtotal >= 500 ? Math.round(subtotal * 10) / 100 : 0;
  const delivery = method === "delivery" && subtotal > 0 ? 50 : 0;
  const total = subtotal - discount + delivery;
  const deposit = Math.ceil(total / 2);
  return { items, subtotal, discount, delivery, total, deposit, balance: total - deposit };
}

export function validate(o) {
  if (PRODUCTS.some((p) => qtyError(o.qty[p.id]))) return "กรุณาแก้ไขจำนวนสินค้าให้ถูกต้อง";
  if (!calculate(o).items.length) return "กรุณาเลือกสินค้าอย่างน้อย 1 ชิ้น";
  if (!o.name.trim()) return "กรุณากรอกชื่อผู้สั่ง";
  if (!/^0\d{8,9}$/.test(o.phone)) return "กรุณากรอกเบอร์โทร 9–10 หลัก ขึ้นต้นด้วย 0";
  if (o.method === "delivery" && !o.address.trim()) return "กรุณากรอกที่อยู่จัดส่ง";
  return "";
}

const Ctx = createContext(null);
export const useOrder = () => useContext(Ctx);

export function OrderProvider({ children }) {
  const [order, setOrder] = useState(EMPTY);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const s = sessionStorage.getItem("order"); if (s) setOrder(JSON.parse(s)); } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) try { sessionStorage.setItem("order", JSON.stringify(order)); } catch {}
  }, [order, ready]);
  const update = (patch) => setOrder((o) => ({ ...o, ...patch }));
  return <Ctx.Provider value={{ order, update, reset: () => setOrder(EMPTY) }}>{ready ? children : null}</Ctx.Provider>;
}
