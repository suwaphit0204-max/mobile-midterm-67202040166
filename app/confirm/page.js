"use client";
import Link from "next/link";
import { calculate, useOrder } from "@/lib/order";

export default function ConfirmPage() {
  const { order, reset } = useOrder();
  if (!order.code) return <Link href="/" className="btn">เริ่มสั่งซื้อ</Link>;
  const sum = calculate(order);
  return (
    <div className="space-y-4 text-center">
      <p className="text-6xl">🎁</p>
      <h1 className="text-2xl">รับคำสั่งจองแล้ว</h1>
      <div className="rounded-2xl bg-butter p-4"><p>รหัสคำสั่งซื้อ</p><p className="font-head text-2xl">{order.code}</p></div>
      <p>สถานะ: <b>รอชำระมัดจำ {sum.deposit} บาท</b></p>
      <p>ยอดคงเหลือ {sum.balance} บาท ชำระเมื่อรับสินค้า</p>
      <Link href="/" onClick={reset} className="btn">สั่งรายการใหม่</Link>
    </div>
  );
}
