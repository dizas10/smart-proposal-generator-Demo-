import { FilePlus, Eye, CheckCircle, PlusCircle, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ActivityItem {
  icon: React.ReactNode;
  text: string;
  timestamp: string;
}

const activities: ActivityItem[] = [
  {
    icon: <FilePlus className="size-4" />,
    text: "Proposal for Acme Corp was generated",
    timestamp: "2 minutes ago",
  },
  {
    icon: <Eye className="size-4" />,
    text: "Globex Solutions opened the proposal",
    timestamp: "1 hour ago",
  },
  {
    icon: <CheckCircle className="size-4" />,
    text: 'Buy n Large signed the agreement',
    timestamp: "4 hours ago",
  },
  {
    icon: <PlusCircle className="size-4" />,
    text: 'New template "SaaS Growth" was added',
    timestamp: "Yesterday at 4:30 PM",
  },
];

function ActivityIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-strong text-body">
      {icon}
    </div>
  );
}

export function RecentActivity() {
  return (
    <div className="rounded-2xl border border-hairline bg-canvas shadow-sm shadow-black/5 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-hairline">
        <h3 className="text-base font-semibold text-ink">Recent Activity</h3>
      </div>

      {/* Activity items */}
      <div className="px-6 py-5 space-y-4">
        {activities.map((item, i) => (
          <div key={i} className="flex items-start gap-3">
            <ActivityIcon icon={item.icon} />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-ink">{item.text}</p>
              <p className="text-xs text-muted-text mt-0.5">{item.timestamp}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-hairline px-6 py-4 bg-surface-soft">
        <Button variant="ghost" size="sm" className="gap-1 text-sm text-body -ml-2">
          Show all activity
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}