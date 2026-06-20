import { useMemo, useState } from "react";
import {
  Camera,
  ChevronDown,
  ChevronUp,
  Grid3X3,
  Shield,
  Waves,
} from "lucide-react";
import seedData from "../data/bundleData.json";
import ProductCard from "./ProductCard.jsx";
import Review from "./Review.jsx";
import StepHeader from "./StepHeader.jsx";

const STORAGE_KEY = "wyze-bundle-configuration";

function loadInitialState() {
  const fallback = {
    products: seedData.products,
    reviewItems: seedData.reviewSeed,
  };

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function selectedCameraLines(products) {
  return products.flatMap((product) =>
    product.variants
      .filter((variant) => variant.quantity > 0)
      .map((variant) => ({
        group: "CAMERAS",
        id: `${product.id}:${variant.id}`,
        productId: product.id,
        variantId: variant.id,
        name:
          product.variants.length > 1
            ? `${product.name} - ${variant.label}`
            : product.name,
        image: variant.image || product.image,
        quantity: variant.quantity,
        unitPrice: variant.unitPrice,
        oldUnitPrice: variant.oldUnitPrice,
      })),
  );
}

export default function Home() {
  const [isCameraStepOpen, setIsCameraStepOpen] = useState(true);
  const [openSteps, setOpenSteps] = useState({
    plan: false,
    sensors: false,
    protection: false,
  });
  const [bundle, setBundle] = useState(loadInitialState);
  const [saveMessage, setSaveMessage] = useState("");

  const cameraLines = useMemo(
    () => selectedCameraLines(bundle.products),
    [bundle.products],
  );
  const selectedCameraCount = bundle.products.filter((product) =>
    product.variants.some((variant) => variant.quantity > 0),
  ).length;

  function changeVariantQuantity(productId, variantId, delta) {
    setBundle((current) => ({
      ...current,
      products: current.products.map((product) =>
        product.id !== productId
          ? product
          : {
              ...product,
              variants: product.variants.map((variant) =>
                variant.id !== variantId
                  ? variant
                  : {
                      ...variant,
                      quantity: Math.max(0, variant.quantity + delta),
                    },
              ),
            },
      ),
    }));
    setSaveMessage("");
  }

  function selectVariant(productId, variantId) {
    setBundle((current) => ({
      ...current,
      products: current.products.map((product) =>
        product.id === productId
          ? { ...product, selectedVariantId: variantId }
          : product,
      ),
    }));
  }

  function changeReviewItemQuantity(itemId, delta) {
    setBundle((current) => ({
      ...current,
      reviewItems: current.reviewItems.map((item) =>
        item.id === itemId
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item,
      ),
    }));
    setSaveMessage("");
  }

  function saveSystem() {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bundle));
    setSaveMessage("Saved");
  }

  function toggleStep(step) {
    setOpenSteps((current) => ({ ...current, [step]: !current[step] }));
  }

  return (
    <main className="Bundle font-gilroy min-h-screen bg-white px-4 py-8 text-slate-950 lg:px-0 lg:py-[50px]">
      <div className="headline lg:hidden">
        <p className="pb-1 text-center text-2xl font-bold text-black">
          Let's get started
        </p>
      </div>

      <section className="mx-auto grid w-full max-w-[1196px] items-start gap-[29px] lg:grid-cols-[768px_399px]">
        <div>
          <section
            className={`rounded-lg px-4 pb-[18px] pt-3 ${
              isCameraStepOpen ? "bg-blue-50" : "bg-white"
            }`}
          >
            <div className="border-b border-slate-400 pb-2 text-xs font-medium uppercase tracking-wider text-slate-700">
              Step 1 of 4
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Camera className="h-7 w-7 text-slate-500" strokeWidth={1.5} />
                <h1 className="text-3xl font-bold">Choose your cameras</h1>
              </div>
              <button
                type="button"
                onClick={() => setIsCameraStepOpen((isOpen) => !isOpen)}
                className="flex items-center gap-1 text-sm font-medium text-violet-700"
              >
                {selectedCameraCount} selected
                {isCameraStepOpen ? (
                  <ChevronUp className="h-4 w-4 fill-violet-700 text-violet-700" />
                ) : (
                  <ChevronDown className="h-4 w-4 fill-violet-700 text-violet-700" />
                )}
              </button>
            </div>

            {isCameraStepOpen && (
              <div className="">
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {bundle.products.map((product, index) => (
                    <div
                      key={product.id}
                      className={
                        index === 4
                          ? "md:col-span-2 md:mx-auto md:w-[362px]"
                          : ""
                      }
                    >
                      <ProductCard
                        product={product}
                        onSelectVariant={selectVariant}
                        onChangeVariantQuantity={changeVariantQuantity}
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex justify-center">
                  <button
                    type="button"
                    className="rounded-md border border-violet-700 px-6 py-2 text-lg font-bold text-violet-700"
                  >
                    Next: Choose your plan
                  </button>
                </div>
              </div>
            )}
          </section>

          <StepHeader
            step="2"
            title="Choose your plan"
            icon={Shield}
            isOpen={openSteps.plan}
            onToggle={() => toggleStep("plan")}
          />
          <StepHeader
            step="3"
            title="Choose your sensors"
            icon={Waves}
            isOpen={openSteps.sensors}
            onToggle={() => toggleStep("sensors")}
          />
          <StepHeader
            step="4"
            title="Add extra protection"
            icon={Grid3X3}
            isOpen={openSteps.protection}
            onToggle={() => toggleStep("protection")}
          />
        </div>

        <Review
          cameraLines={cameraLines}
          reviewItems={bundle.reviewItems}
          plan={seedData.plan}
          shipping={seedData.shipping}
          onChangeCameraQuantity={changeVariantQuantity}
          onChangeReviewItemQuantity={changeReviewItemQuantity}
          onSave={saveSystem}
          saveMessage={saveMessage}
        />
      </section>
    </main>
  );
}
