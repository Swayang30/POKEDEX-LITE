"use client";

import { X } from "lucide-react";
import { useTypeList } from "@/lib/api/queries";
import { getTypeColor } from "@/lib/utils/pokemon";
import { Button } from "@/components/ui/button";

const EXCLUDED_TYPES = ["unknown", "shadow"];

interface TypeFilterProps {
  selected: string[];
  onChange: (types: string[]) => void;
}

export function TypeFilter({ selected, onChange }: TypeFilterProps) {
  const { data } = useTypeList();

  const types =
    data?.results.filter((t) => !EXCLUDED_TYPES.includes(t.name)) ?? [];

  function toggle(name: string) {
    if (selected.includes(name)) {
      onChange(selected.filter((t) => t !== name));
    } else {
      onChange([...selected, name]);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        {types.map((type) => {
          const active = selected.includes(type.name);
          const colorClass = getTypeColor(type.name);
          return (
            <button
              key={type.name}
              onClick={() => toggle(type.name)}
              aria-pressed={active}
              className={`text-xs font-bold uppercase px-3 py-1.5 rounded-full transition-all border-2 min-h-[36px] ${
                active
                  ? `${colorClass} border-transparent scale-105`
                  : "bg-transparent border-border text-muted-foreground hover:border-foreground/30"
              }`}
            >
              {type.name}
            </button>
          );
        })}
      </div>
      {selected.length > 0 && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {selected.length} type{selected.length > 1 ? "s" : ""} selected (OR logic)
          </span>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onChange([])}
            className="h-6 px-2 text-xs gap-1"
          >
            <X className="h-3 w-3" />
            Clear all
          </Button>
        </div>
      )}
    </div>
  );
}
