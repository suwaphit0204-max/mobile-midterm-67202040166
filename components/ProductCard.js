import { qtyError } from "@/lib/order";

export default function ProductCard({ product, value = "", onChange }) {
  const error = qtyError(value);
  const step = (d) => onChange(String(Math.min(100, Math.max(0, (Number(value) || 0) + d)) || ""));
  const b = "size-12 shrink-0 rounded-xl bg-butter text-2xl";
  return (
    <div className="rounded-2xl border border-pink-200 bg-white p-3">
      <div className="flex items-center gap-2">
        <span className="text-3xl">{product.icon}</span>
        <div className="min-w-0 flex-1"><h2>{product.name}</h2><p className="text-sm">{product.price} บาท</p></div>
        <button type="button" className={b} onClick={() => step(-1)} aria-label={`ลด ${product.name}`}>−</button>
        <input className="input !w-14 text-center" type="number" inputMode="numeric" placeholder="0"
          aria-label={`จำนวน ${product.name}`} value={value} onChange={(e) => onChange(e.target.value)} />
        <button type="button" className={b} onClick={() => step(1)} aria-label={`เพิ่ม ${product.name}`}>+</button>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </div>
  );
}
