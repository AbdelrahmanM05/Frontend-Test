import Price from "./Price.jsx";
import QuantityControl from "./QuantityControl.jsx";
import { formatMoney, lineTotal } from "../utils/money.js";

export default function SummaryRow({ item, onDecrease, onIncrease }) {
  const oldPrice =
    typeof item.oldUnitPrice === "number"
      ? formatMoney(lineTotal(item.oldUnitPrice, item.quantity), item.suffix)
      : null;
  const price =
    item.priceLabel ?? formatMoney(lineTotal(item.unitPrice, item.quantity), item.suffix);

  return (
    <div className="grid grid-cols-[44px_1fr_auto_auto] items-center gap-3 py-2">
      <img
        src={item.image}
        alt={item.name}
        className="h-10 w-10 rounded bg-white object-contain p-1"
      />
      <p className="text-[15px] font-medium leading-5 text-slate-950">
        {item.name}
      </p>
      <QuantityControl
        value={item.quantity}
        onDecrease={onDecrease}
        onIncrease={onIncrease}
      />
      <Price oldPrice={oldPrice} price={price} />
    </div>
  );
}
