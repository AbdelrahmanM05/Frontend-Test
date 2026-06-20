export default function Price({
  oldPrice,
  price,
  muted = false,
  oldTone = "slate",
}) {
  return (
    <div className="flex flex-col items-end gap-0 text-sm">
      {oldPrice && (
        <span
          className={`${
            oldTone === "red" ? "text-red-600" : "text-slate-500"
          } line-through`}
        >
          {oldPrice}
        </span>
      )}
      <span
        className={muted ? "font-medium text-slate-700" : "font-bold text-violet-700"}
      >
        {price}
      </span>
    </div>
  );
}
