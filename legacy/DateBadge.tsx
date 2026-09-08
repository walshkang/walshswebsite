import { Button } from "@/components/ui/button";
import { CalendarIcon } from "lucide-react";

interface DateBadgeProps {
  date: string;
}

const DateBadge = ({ date }: DateBadgeProps) => {
  return (
    <Button
      variant="outline"
      size="sm"
      className="pointer-events-none shrink-0"
    >
      <CalendarIcon className="mr-2 h-4 w-4" />
      {date}
    </Button>
  );
};

export default DateBadge;
