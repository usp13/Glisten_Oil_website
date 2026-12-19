"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { useQuote } from "./QuoteContext";

interface AddToQuoteButtonProps {
  slug: string;
  name: string;
  defaultPackaging?: string;
  defaultQuantity?: number;
  variant?: "primary" | "outline" | "compact";
}

export function AddToQuoteButton({
  slug,
  name,
  defaultPackaging = "200 kg Steel Drums",
  defaultQuantity = 16,
  variant = "outline",
}: AddToQuoteButtonProps) {
  const { addItem, items } = useQuote();
  const [justAdded, setJustAdded] = useState(false);

  const alreadyAdded = items.some((i) => i.slug === slug);

  const handleAdd = () => {
    addItem({
      slug,
      name,
      quantity: defaultQuantity,
      unit: "MT",
      packaging: defaultPackaging,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  if (variant === "primary") {
    return (
      <button
        type="button"
        onClick={handleAdd}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#9A6324] hover:bg-[#744716] text-white px-7 py-3.5 min-h-[48px] text-[14px] font-medium transition-colors cursor-pointer"
      >
        {justAdded || alreadyAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        {justAdded ? "Added to Quote List" : alreadyAdded ? "Update in Quote List" : "Add to Quote List"}
      </button>
    );
  }

  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={handleAdd}
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer border ${
          alreadyAdded
            ? "bg-[#FAF7F2] border-[#9A6324] text-[#744716]"
            : "bg-white border-[#E7DDD0] text-[#4D4339] hover:border-[#9A6324] hover:text-[#9A6324]"
        }`}
      >
        {justAdded || alreadyAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
        {justAdded ? "Added" : alreadyAdded ? "In RFQ" : "Add to RFQ"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors cursor-pointer border ${
        alreadyAdded
          ? "bg-[#FAF7F2] border-[#9A6324] text-[#744716]"
          : "bg-white border-[#D8CBB8] text-[#1F1A15] hover:border-[#9A6324] hover:text-[#9A6324]"
      }`}
    >
      {justAdded || alreadyAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
      {justAdded ? "Added to Quote" : alreadyAdded ? "In Quote List" : "Add to Quote"}
    </button>
  );
}
