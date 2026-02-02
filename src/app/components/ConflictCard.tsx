import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Clock, MessageSquare, Users } from "lucide-react";
import { Button } from "./ui/button";

export interface Conflict {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: "low" | "medium" | "high" | "critical";
  status: "open" | "in-progress" | "resolved" | "escalated";
  createdBy: string;
  createdAt: string;
  assignedTo: string[];
  commentCount: number;
}

interface ConflictCardProps {
  conflict: Conflict;
  onClick: () => void;
}

const priorityColors = {
  low: "bg-blue-100 text-blue-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-orange-100 text-orange-800",
  critical: "bg-red-100 text-red-800",
};

const statusColors = {
  open: "bg-gray-100 text-gray-800",
  "in-progress": "bg-blue-100 text-blue-800",
  resolved: "bg-green-100 text-green-800",
  escalated: "bg-purple-100 text-purple-800",
};

export function ConflictCard({ conflict, onClick }: ConflictCardProps) {
  return (
    <Card className="cursor-pointer transition-shadow hover:shadow-md" onClick={onClick}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold">{conflict.title}</h3>
              <Badge className={priorityColors[conflict.priority]}>{conflict.priority}</Badge>
              <Badge className={statusColors[conflict.status]}>{conflict.status}</Badge>
            </div>
            <p className="mt-2 text-sm text-gray-600 line-clamp-2">{conflict.description}</p>
            <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{conflict.createdAt}</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageSquare className="h-4 w-4" />
                <span>{conflict.commentCount}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{conflict.assignedTo.length} assigned</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm text-gray-500">Created by {conflict.createdBy}</span>
          <Button variant="outline" size="sm" onClick={onClick}>
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
