import { Shield, Truck } from "lucide-react";
import badge from "../../public/images/badge.png";
import { formatMoney, sumLines } from "../utils/money.js";
import Price from "./Price.jsx";
import SummaryRow from "./SummaryRow.jsx";

function groupReviewItems(cameraLines, reviewItems) {
  const groups = [
    { label: "CAMERAS", items: cameraLines },
    {
      label: "SENSORS",
      items: reviewItems.filter((item) => item.group === "SENSORS"),
    },
    {
      label: "ACCESSORIES",
      items: reviewItems.filter((item) => item.group === "ACCESSORIES"),
    },
  ];

  return groups.filter((group) => group.items.length > 0);
}

export default function Review({
  cameraLines,
  reviewItems,
  plan,
  shipping,
  onChangeCameraQuantity,
  onChangeReviewItemQuantity,
  onSave,
  saveMessage,
}) {
  const groups = groupReviewItems(cameraLines, reviewItems);
  const lineTotal = sumLines([...cameraLines, ...reviewItems]);
  const total = lineTotal + plan.unitPrice + shipping.unitPrice;
  const originalTotal =
    sumLines(
      [...cameraLines, ...reviewItems].map((item) => ({
        ...item,
        unitPrice: item.oldUnitPrice ?? item.unitPrice,
      })),
    ) +
    (plan.oldUnitPrice ?? plan.unitPrice) +
    (shipping.oldUnitPrice ?? shipping.unitPrice);
  const savings = Math.max(0, originalTotal - total);

  return (
    <aside className="rounded-lg bg-blue-50 px-5 py-4 lg:min-h-[854px]">
      <p className="mb-6 text-xs font-medium uppercase tracking-wider text-slate-700">
        Review
      </p>

      <h2 className="text-2xl font-bold">Your security system</h2>
      <p className="mt-2 max-w-[310px] text-sm leading-5 text-slate-600">
        Review your personalized protection system designed to keep what matters
        most safe.
      </p>

      <div className="mt-4 divide-y divide-slate-300">
        {groups.map((section) => (
          <div key={section.label} className="py-3">
            <p className="mb-2 text-xs font-medium text-slate-400">
              {section.label}
            </p>
            {section.items.map((item) => {
              const isCamera = item.group === "CAMERAS";
              return (
                <SummaryRow
                  key={item.id}
                  item={item}
                  onDecrease={() =>
                    isCamera
                      ? onChangeCameraQuantity(
                          item.productId,
                          item.variantId,
                          -1,
                        )
                      : onChangeReviewItemQuantity(item.id, -1)
                  }
                  onIncrease={() =>
                    isCamera
                      ? onChangeCameraQuantity(
                          item.productId,
                          item.variantId,
                          1,
                        )
                      : onChangeReviewItemQuantity(item.id, 1)
                  }
                />
              );
            })}
          </div>
        ))}

        <div className="grid grid-cols-[44px_1fr_auto] items-center gap-3 py-4">
          <Shield className="h-10 w-10 rounded bg-white p-2 text-blue-600" />
          <p className="text-base font-bold">
            Cam <span className="text-violet-700">Unlimited</span>
          </p>
          <Price
            oldPrice={formatMoney(plan.oldUnitPrice, plan.billing)}
            price={formatMoney(plan.unitPrice, plan.billing)}
          />
        </div>

        <div className="grid grid-cols-[44px_1fr_auto] items-center gap-3 py-4">
          <Truck className="h-10 w-10 rounded bg-white p-2 text-emerald-600" />
          <p className="text-base font-medium">Fast Shipping</p>
          <Price
            oldPrice={formatMoney(shipping.oldUnitPrice)}
            price={shipping.priceLabel ?? formatMoney(shipping.unitPrice)}
          />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="badge mt-4 ">
          <img src={badge} alt="Wyze satisfaction badge" className="w-[86px]" />
        </div>

        <div className="mt-2 text-end">
          <span className="rounded bg-violet-700 px-2 py-1  text-xs text-white">
            as low as $19.19/mo
          </span>
          <div className="price flex gap-2 items-center mt-3">
            <span className="text-lg text-slate-500 line-through">
              {formatMoney(originalTotal)}
            </span>
            <span className="text-2xl font-bold text-violet-700">
              {formatMoney(total)}
            </span>
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-xs font-semibold text-emerald-600">
        Congrats! You're saving {formatMoney(savings)} on your security bundle!
      </p>

      <button
        type="button"
        className="mt-3 w-full rounded bg-violet-700 py-3 text-lg font-bold text-white"
      >
        Checkout
      </button>
      <button
        type="button"
        onClick={onSave}
        className="mt-2 block w-full text-center text-sm italic text-slate-600 underline"
      >
        Save my system for later
      </button>
      {saveMessage && (
        <p className="mt-2 text-center text-xs font-semibold text-emerald-600">
          {saveMessage}
        </p>
      )}
    </aside>
  );
}
