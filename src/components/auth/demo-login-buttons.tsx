"use client";

import { useState } from "react";
import { DEMO_CREDENTIALS } from "@/lib/constants";
import { Button } from "@/components/ui/button";

interface DemoLoginButtonsProps {
  onSelect: (email: string, password: string) => void;
  disabled?: boolean;
}

export function DemoLoginButtons({ onSelect, disabled }: DemoLoginButtonsProps) {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Demo login
      </p>
      <div className="grid grid-cols-3 gap-2">
        {Object.entries(DEMO_CREDENTIALS).map(([key, account]) => (
          <Button
            key={key}
            type="button"
            variant={activeKey === key ? "primary" : "outline"}
            size="sm"
            disabled={disabled}
            onClick={() => {
              setActiveKey(key);
              onSelect(account.email, account.password);
            }}
          >
            {account.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
