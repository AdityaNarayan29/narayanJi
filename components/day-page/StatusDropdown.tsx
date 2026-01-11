"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import type { Status } from "@/lib/types";
import { STATUS_CONFIG } from "@/lib/types";

interface StatusDropdownProps {
  currentStatus: Status;
  onChange: (status: Status) => void;
}

export function StatusDropdown({ currentStatus, onChange }: StatusDropdownProps) {
  const config = STATUS_CONFIG[currentStatus];
  const statuses: Status[] = ["draft", "scripted", "recorded", "edited", "posted"];

  const statusColors: Record<Status, string> = {
    draft: "text-zinc-400",
    scripted: "text-orange-400",
    recorded: "text-yellow-400",
    edited: "text-blue-400",
    posted: "text-green-400",
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className={`${statusColors[currentStatus]} border-zinc-700`}>
          {config.emoji} {config.label}
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="bg-zinc-900 border-zinc-800">
        {statuses.map((status) => (
          <DropdownMenuItem
            key={status}
            onClick={() => onChange(status)}
            className={`${statusColors[status]} focus:bg-zinc-800 cursor-pointer`}
          >
            {STATUS_CONFIG[status].emoji} {STATUS_CONFIG[status].label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
