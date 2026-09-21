"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function FilterDropdown({ label, value, icon, options, onChange, active }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const selectedLabel =
    options.find((option) => option.value === value)?.label ?? label;

  return (
    <div ref={wrapperRef} className="relative">
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`group inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-sm font-medium outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary/15 ${active ? `border-primary/50 bg-primary/[0.07] text-foreground` : `border-border bg-background text-muted-foreground hover:border-primary/40 hover:bg-primary/3 hover:text-foreground`}`}
      >
        <span
          className={` flex items-center justify-center ${active ? "text-primary" : "text-muted-foreground"}`}
        >
          {icon}
        </span>

        <span>{selectedLabel}</span>
        <ChevronDown
          className={` h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""} ${active ? "text-primary" : "text-muted-foreground"}`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 top-[calc(100%+8px)] z-50 min-w-50 overflow-hidden rounded-xl border border-border bg-popover p-1.5 shadow-xl shadow-black/10 animate-in fade-in-0 zoom-in-95 duration-150">
          {options.map((option) => {
            const selected = option.value === value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-sm transition-colors
                  ${
                    selected
                      ? ` bg-primary/10 font-medium text-primary `
                      : `text-foreground hover:bg-secondary`
                  }
                `}
              >
                <span>{option.label}</span>

                {selected && <Check className="h-4 w-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
export default FilterDropdown;
