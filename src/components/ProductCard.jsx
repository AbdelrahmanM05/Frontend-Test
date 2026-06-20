import Price from "./Price.jsx";
import QuantityControl from "./QuantityControl.jsx";
import { formatMoney } from "../utils/money.js";

export default function ProductCard({
  product,
  onSelectVariant,
  onChangeVariantQuantity,
}) {
  const activeVariant =
    product.variants.find((variant) => variant.id === product.selectedVariantId) ??
    product.variants[0];
  const hasVariantSelector =
    product.variants.length > 1 || product.variants[0]?.id !== "default";
  const isSelected = product.variants.some((variant) => variant.quantity > 0);

  return (
    <article
      className={`relative flex min-h-[200px] gap-5 rounded-lg bg-white p-3 ${
        isSelected
          ? "border-2 border-violet-500"
          : "border border-transparent"
      }`}
    >
      {product.badge && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-violet-700 px-2 py-1 text-xs font-bold text-white">
          {product.badge}
        </span>
      )}

      <div className="flex w-[105px] shrink-0 items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-[105px] max-w-full object-contain"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-lg font-bold leading-5 text-slate-950">
          {product.name}
        </h3>
        <p className="mt-2 text-[13px] leading-[17px] text-slate-500">
          {product.description}
          <a href="#" className="font-medium text-violet-700 underline">
            Learn More
          </a>
        </p>

        {hasVariantSelector && (
          <div className="mt-2 flex gap-2">
            {product.variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                onClick={() => onSelectVariant(product.id, variant.id)}
                className={`flex items-center gap-1 rounded border px-2 py-1 text-xs text-slate-800 ${
                  variant.id === product.selectedVariantId
                    ? "border-emerald-300 bg-emerald-50"
                    : "border-slate-200 bg-white"
                }`}
              >
                {variant.image ? (
                  <img
                    src={variant.image}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                ) : (
                  <span
                    className="h-3 w-3 rounded-sm border border-slate-200"
                    style={{ backgroundColor: variant.swatch }}
                  />
                )}
                {variant.label}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <QuantityControl
            value={activeVariant.quantity}
            onDecrease={() =>
              onChangeVariantQuantity(product.id, activeVariant.id, -1)
            }
            onIncrease={() =>
              onChangeVariantQuantity(product.id, activeVariant.id, 1)
            }
          />
          <Price
            oldPrice={product.oldPrice ? formatMoney(product.oldPrice) : null}
            price={formatMoney(product.cardPrice)}
            muted
            oldTone="red"
          />
        </div>
      </div>
    </article>
  );
}
