import { useState } from "react";
import { Plus } from "lucide-react";

export function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#e8e0d4] py-5">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-left gap-4"
      >
        <span className="font-display text-base sm:text-lg font-medium text-[#333333]">
          {question}
        </span>
        <Plus
          className="shrink-0 text-[#333333] transition-transform duration-300"
          size={20}
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{ maxHeight: open ? "300px" : "0px", opacity: open ? 1 : 0 }}
      >
        <p className="pt-3 text-[#555555] leading-relaxed font-body text-sm sm:text-base">
          {answer}
        </p>
      </div>
    </div>
  );
}
