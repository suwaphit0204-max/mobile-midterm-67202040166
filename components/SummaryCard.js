const baht = (n) => `${n.toLocaleString("th-TH")} บาท`;
const Row = ({ label, value, className = "" }) => (
  <div className={`flex justify-between gap-3 py-1 ${className}`}><span>{label}</span><span className="shrink-0">{value}</span></div>
);

export default function SummaryCard({ sum }) {
  return (
    <section className="rounded-t-2xl border-b-4 border-dashed border-berry bg-white p-4">
      {sum.items.map((i) => <Row key={i.id} label={`${i.name} × ${i.qty}`} value={baht(i.total)} />)}
      <hr className="my-2 border-pink-200" />
      <Row label="ยอดรวมสินค้า" value={baht(sum.subtotal)} />
      <Row label="ส่วนลด 10%" value={`-${baht(sum.discount)}`} className="text-green-700" />
      <p className="text-sm">{sum.subtotal >= 500 ? "คุณได้รับส่วนลดแล้ว" : `ซื้อเพิ่ม ${baht(500 - sum.subtotal)} เพื่อรับส่วนลด 10%`}</p>
      <Row label="ค่าจัดส่ง" value={baht(sum.delivery)} />
      <Row label="ยอดสุทธิ" value={baht(sum.total)} className="font-head text-xl text-berry" />
      <Row label="มัดจำ 50%" value={baht(sum.deposit)} className="font-bold" />
      <Row label="ยอดคงเหลือ" value={baht(sum.balance)} />
    </section>
  );
}
