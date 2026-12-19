"use client";

import { useState } from "react";
import type { CapabilityItem } from "@/types";
import { CapabilityRow } from "@/components/capabilities/CapabilityRow";

interface CapabilityIndexProps {
  categories: readonly CapabilityItem[];
}

/**
 * Vertically stacked editorial capability index managing accessible row disclosures.
 */
export function CapabilityIndex({ categories }: CapabilityIndexProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <div data-cap-index className="mt-14 sm:mt-16 lg:mt-20">
      <ol className="border-t border-border-subtle">
        {categories.map((item) => (
          <CapabilityRow
            key={item.id}
            item={item}
            isExpanded={expandedId === item.id}
            onToggle={handleToggle}
          />
        ))}
      </ol>
    </div>
  );
}
