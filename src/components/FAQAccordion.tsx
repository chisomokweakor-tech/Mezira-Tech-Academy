import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  theme?: 'dark' | 'light';
}

export function FAQAccordion({ items, theme = 'dark' }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`rounded-xl border transition-colors ${
              theme === 'dark'
                ? 'bg-[#0B1D38] border-white/15'
                : 'bg-white border-slate-200'
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
            >
              <span
                className={`font-display font-semibold text-base ${
                  theme === 'dark' ? 'text-white' : 'text-[#102D59]'
                }`}
              >
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 transition-transform duration-150 ${
                  theme === 'dark' ? 'text-[#F4C430]' : 'text-[#102D59]'
                } ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {isOpen && (
              <div
                className={`px-6 pb-5 text-sm leading-relaxed border-t pt-3 ${
                  theme === 'dark'
                    ? 'text-white/85 border-white/10'
                    : 'text-slate-700 border-slate-100'
                }`}
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
