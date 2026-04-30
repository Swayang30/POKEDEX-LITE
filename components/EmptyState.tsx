import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  message?: string;
  onClear?: () => void;
}

export function EmptyState({
  message = "No Pokémon found.",
  onClear,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
      <SearchX className="h-12 w-12 text-muted-foreground" />
      <p className="text-muted-foreground">{message}</p>
      {onClear && (
        <Button variant="outline" onClick={onClear}>
          Clear filters
        </Button>
      )}
    </div>
  );
}
