"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Power, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export function EmployeeToggleButton({
  employeeId,
  employeeName,
  initialActive,
  canEdit,
}: {
  employeeId: string;
  employeeName: string;
  initialActive: boolean;
  canEdit: boolean;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [isActive, setIsActive] = React.useState(initialActive);
  const [loading, setLoading] = React.useState(false);

  async function handleToggle() {
    if (!canEdit) return;
    setLoading(true);
    try {
      const next = !isActive;
      const res = await fetch(`/api/ai-employees/${employeeId}/toggle`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: next }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        toast({
          type: "error",
          title: "Update failed",
          description: json.error || "Unable to update AI employee status.",
        });
        return;
      }

      setIsActive(next);
      toast({
        type: "success",
        title: next ? "AI Employee Activated" : "AI Employee Paused",
        description: `${employeeName} is now ${next ? "active" : "paused"}.`,
      });
      router.refresh();
    } catch {
      toast({
        type: "error",
        title: "Network error",
        description: "Unable to toggle status right now.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      type="button"
      size="sm"
      variant={isActive ? "outline" : "primary"}
      disabled={!canEdit || loading}
      onClick={handleToggle}
    >
      {loading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <Power className="h-3.5 w-3.5" />
      )}
      {isActive ? "Pause Employee" : "Activate Employee"}
    </Button>
  );
}
