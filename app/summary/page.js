"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SummaryCard from "@/components/SummaryCard";
import { calculate, validate, useOrder } from "@/lib/order";

export default function SummaryPage() {
  const { order, update } = useOrder();
  const router = useRouter();
  if (validate(order)) return <Link href="/" className="btn">กลับไปกรอกคำสั่งซื้อ</Link>;
  const confirm = () => {
    update({ code: order.code || `STVC-2027-${Date.now().toString().slice(-6)}` });
    router.push("/confirm");
  };
  return (
    <div className="space-y-3">
      <h1 className="text-2xl">สรุปยอดและการชำระ</h1>
      <p>{order.name} ({order.phone}) · {order.method === "delivery" ? `จัดส่ง: ${order.address}` : "รับที่จุดจำหน่าย"}</p>
      <SummaryCard sum={calculate(order)} />
      <button className="btn" onClick={confirm}>ยืนยันคำสั่งซื้อ</button>
      <Link href="/" className="block py-3 text-center underline">แก้ไขรายการ</Link>
    </div>
  );
}
