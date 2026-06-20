import { ChevronDown, ChevronUp } from "lucide-react";

export default function StepHeader({ step, title, icon: Icon, isOpen, onToggle }) {
  return (
    <section className="px-4 pt-3">
      <div className="mb-1 text-xs font-medium uppercase tracking-wider text-gray-700">
        Step {step} of 4
      </div>
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between border-y border-gray-400 py-3 text-left"
      >
        <span className="flex items-center gap-3">
          <Icon className="h-7 w-7 text-slate-500" strokeWidth={1.5} />
          <span className="text-3xl font-bold text-slate-950">{title}</span>
        </span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 fill-violet-700 text-violet-700" />
        ) : (
          <ChevronDown className="h-5 w-5 fill-violet-700 text-violet-700" />
        )}
      </button>
      {isOpen && (
        <div className="border-b border-gray-300 py-4 text-sm text-slate-500">
          Selection controls for this step can be added here.
        </div>
      )}
    </section>
  );
}
