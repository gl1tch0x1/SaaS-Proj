/* eslint-disable react/prop-types */
import { Inbox } from "lucide-react";

function EmptyState({ title = "No results found", description = "Try adjusting filters or search query." }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed bg-muted/20 px-6 py-12 text-center">
      <Inbox className="mb-3 text-muted-foreground" size={20} />
      <h3 className="text-sm font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

export default EmptyState;
