"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

import { Chevron } from "react-day-picker";

const CustomChevron: (props: React.ComponentProps<typeof Chevron>) => React.JSX.Element = ({
  className,
  orientation = "left",
  ...props
}) => {
  const Icon = orientation === "right" ? ChevronRight : ChevronLeft;
  return (
    <span
      className={cn("flex items-center justify-center", className)}
      {...props}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
    </span>
  );
};

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        root: "w-full",
        month: "space-y-4",
        caption_label:
          "text-sm font-medium text-ink uppercase tracking-wider",
        nav: "space-x-1 flex items-center",
        button_previous: cn(
          buttonVariants({ variant: "ghost" }),
          "h-7 w-7 bg-transparent p-0 opacity-70 hover:opacity-100 text-ink hover:text-crimson"
        ),
        button_next: cn(
          buttonVariants({ variant: "ghost" }),
          "h-7 w-7 bg-transparent p-0 opacity-70 hover:opacity-100 text-ink hover:text-crimson"
        ),
        weekday:
          "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem] uppercase tracking-wider",
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-9 w-9 p-0 font-normal text-ink aria-selected:bg-crimson aria-selected:text-primary-foreground hover:bg-crimson/10 hover:text-crimson"
        ),
        day_button:
          "h-full w-full flex items-center justify-center text-[0.8rem]",
        selected: "bg-crimson text-primary-foreground",
        today: "bg-accent text-accent-foreground",
        outside: "text-muted-foreground opacity-50",
        ...classNames,
      }}
      components={{
        Chevron: CustomChevron,
      }}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar";

export { Calendar };
