"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, calculate, validate, useOrder } from "@/lib/order";

export default function OrderPage() {
  const { order, update } = useOrder();
  const router = useRouter();
  const [error, setError] = useState("");
  const change = (patch) => { setError(""); update({ ...patch, code: "" }); };
  const field = (key, placeholder, type = "text") => (
    <input className="input" type={type} placeholder={placeholder} aria-label={placeholder}
      value={order[key]} onChange={(e) => change({ [key]: e.target.value })} />
  );
  const submit = (e) => {
    e.preventDefault();
    const msg = validate(order);
    msg ? setError(msg) : router.push("/summary");
  };
  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <h1 className="text-2xl">เลือกขนมปีใหม่</h1>
      <p className="text-sm">ซื้อครบ 500 บาท ลด 10%</p>
      {PRODUCTS.map((p) => (
        <ProductCard key={p.id} product={p} value={order.qty[p.id]} onChange={(v) => change({ qty: { ...order.qty, [p.id]: v } })} />
      ))}
      <h2>วิธีรับสินค้า</h2>
      <div className="grid grid-cols-2 gap-2">
        {[["pickup", "รับที่จุดจำหน่าย"], ["delivery", "จัดส่ง (+50)"]].map(([v, label]) => (
          <button key={v} type="button" aria-pressed={order.method === v} onClick={() => change({ method: v })}
            className={`min-h-12 rounded-xl border-2 border-berry ${order.method === v ? "bg-berry text-white" : "bg-white"}`}>{label}</button>
        ))}
      </div>
      {field("name", "ชื่อผู้สั่ง")}
      {field("phone", "เบอร์โทร", "tel")}
      {order.method === "delivery" && field("address", "ที่อยู่จัดส่ง")}
      <p className="flex justify-between font-head text-lg"><span>ยอดรวม</span><span>{calculate(order).subtotal} บาท</span></p>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <button className="btn">ดูสรุปยอด</button>
    </form>
  );
}
