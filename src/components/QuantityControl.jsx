export default function QuantityControl({ value, onDecrease, onIncrease }) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onDecrease}
        disabled={!onDecrease || value <= 0}
        className="flex h-5 w-5 items-center justify-center rounded bg-white text-sm font-semibold text-slate-400 shadow-sm"
      >
        -
      </button>
      <span className="w-4 text-center text-sm font-semibold text-slate-900">
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={!onIncrease}
        className="flex h-5 w-5 items-center justify-center rounded bg-white text-sm font-semibold text-slate-500 shadow-sm"
      >
        +
      </button>
    </div>
  );
}
