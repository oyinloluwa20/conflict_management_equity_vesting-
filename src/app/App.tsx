import { useState } from "react";
import { Header } from "./components/Header";
import { StatsCard } from "./components/StatsCard";
import { ConflictCard, Conflict } from "./components/ConflictCard";
import { NewConflictDialog } from "./components/NewConflictDialog";
import { ConflictDetailView } from "./components/ConflictDetailView";
import { AnalyticsView } from "./components/AnalyticsView";
import { CapTableView } from "./components/CapTableView";
import { IssueEquityDialog } from "./components/IssueEquityDialog";
import { ScenarioModelingDialog } from "./components/ScenarioModelingDialog";
import { VestingScheduleView } from "./components/VestingScheduleView";
import { StakeholderPortal } from "./components/StakeholderPortal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import { Plus, Search, SlidersHorizontal, FileText, TrendingUp, Clock, Users, PieChart, Calendar } from "lucide-react";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner";

export default function App() {
  const [conflicts, setConflicts] = useState<Conflict[]>([
    {
      id: "1",
      title: "Disagreement on product roadmap priorities",
      description: "There's a fundamental disagreement between technical and business co-founders about whether to prioritize new features or technical debt. This is affecting our sprint planning and team morale.",
      category: "Product",
      priority: "high",
      status: "in-progress",
      createdBy: "Sarah Chen",
      createdAt: "2 days ago",
      assignedTo: ["Sarah Chen", "Mike Rodriguez"],
      commentCount: 8,
    },
    {
      id: "2",
      title: "Budget allocation for marketing vs engineering",
      description: "Tension around Q2 budget allocation. Marketing wants to increase spend on customer acquisition, while engineering needs to hire 2 more developers.",
      category: "Finance",
      priority: "critical",
      status: "open",
      createdBy: "Mike Rodriguez",
      createdAt: "1 day ago",
      assignedTo: ["Sarah Chen", "Mike Rodriguez", "Alex Kim"],
      commentCount: 12,
    },
    {
      id: "3",
      title: "Remote vs office-first work policy",
      description: "Co-founders have different views on work policy. One wants full remote, the other prefers hybrid with 3 days in office.",
      category: "Culture",
      priority: "medium",
      status: "open",
      createdBy: "Alex Kim",
      createdAt: "3 days ago",
      assignedTo: ["Alex Kim", "Sarah Chen"],
      commentCount: 5,
    },
    {
      id: "4",
      title: "Equity distribution concerns after Series A",
      description: "Need to revisit equity distribution following Series A. Some co-founders feel current split doesn't reflect contributions.",
      category: "Finance",
      priority: "critical",
      status: "escalated",
      createdBy: "Sarah Chen",
      createdAt: "5 days ago",
      assignedTo: ["Sarah Chen", "Mike Rodriguez", "Alex Kim"],
      commentCount: 15,
    },
    {
      id: "5",
      title: "Hiring decision - senior vs multiple junior devs",
      description: "Split decision on whether to hire one senior developer at $180k or three junior developers for the same budget.",
      category: "Hiring",
      priority: "medium",
      status: "resolved",
      createdBy: "Mike Rodriguez",
      createdAt: "1 week ago",
      assignedTo: ["Mike Rodriguez", "Sarah Chen"],
      commentCount: 6,
    },
  ]);

  const [selectedConflict, setSelectedConflict] = useState<Conflict | null>(null);
  const [isNewConflictDialogOpen, setIsNewConflictDialogOpen] = useState(false);
  const [isIssueEquityDialogOpen, setIsIssueEquityDialogOpen] = useState(false);
  const [isScenarioDialogOpen, setIsScenarioDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [currentView, setCurrentView] = useState<"conflict" | "equity">("conflict");
  const [userRole] = useState<"founder" | "employee" | "investor">("founder");

  const handleCreateConflict = (newConflict: Omit<Conflict, "id" | "createdAt" | "commentCount">) => {
    const conflict: Conflict = {
      ...newConflict,
      id: Date.now().toString(),
      createdAt: "Just now",
      commentCount: 0,
    };
    setConflicts([conflict, ...conflicts]);
    toast.success("Conflict report created successfully");
  };

  const handleUpdateStatus = (status: Conflict["status"]) => {
    if (!selectedConflict) return;
    
    setConflicts(conflicts.map(c => 
      c.id === selectedConflict.id ? { ...c, status } : c
    ));
    setSelectedConflict({ ...selectedConflict, status });
    toast.success(`Status updated to ${status}`);
  };

  const handleIssueEquity = (equity: any) => {
    toast.success(`${equity.type} issued successfully to ${equity.recipient}`);
    setIsIssueEquityDialogOpen(false);
  };

  const filteredConflicts = conflicts.filter((conflict) => {
    const matchesSearch = conflict.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         conflict.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || conflict.status === filterStatus;
    const matchesPriority = filterPriority === "all" || conflict.priority === filterPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const stats = {
    total: conflicts.length,
    open: conflicts.filter(c => c.status === "open").length,
    inProgress: conflicts.filter(c => c.status === "in-progress").length,
    resolved: conflicts.filter(c => c.status === "resolved").length,
  };

  if (selectedConflict) {
    return (
      <div className="flex h-screen flex-col bg-gray-50">
        <Header currentUser={{ name: "John Doe", role: "Co-founder & CEO" }} />
        <ConflictDetailView
          conflict={selectedConflict}
          onClose={() => setSelectedConflict(null)}
          onUpdateStatus={handleUpdateStatus}
        />
        <Toaster />
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-gray-50">
      <Header currentUser={{ name: "John Doe", role: "Co-founder & CEO" }} />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Co-Founder Management Platform</h2>
              <p className="text-gray-500">Conflict resolution & equity management in one place</p>
            </div>
            <Button onClick={() => setIsNewConflictDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Report Conflict
            </Button>
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="conflicts">Conflicts</TabsTrigger>
              <TabsTrigger value="cap-table">Cap Table</TabsTrigger>
              <TabsTrigger value="vesting">Vesting</TabsTrigger>
              <TabsTrigger value="portal">My Equity</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                  title="Total Conflicts"
                  value={stats.total}
                  icon={FileText}
                  color="bg-blue-600"
                  trend={{ value: "+3 this week", isPositive: false }}
                />
                <StatsCard
                  title="Open"
                  value={stats.open}
                  icon={Clock}
                  color="bg-orange-600"
                />
                <StatsCard
                  title="In Progress"
                  value={stats.inProgress}
                  icon={Users}
                  color="bg-yellow-600"
                />
                <StatsCard
                  title="Resolved"
                  value={stats.resolved}
                  icon={TrendingUp}
                  color="bg-green-600"
                  trend={{ value: "+2 this week", isPositive: true }}
                />
              </div>

              <div>
                <h3 className="mb-4 font-semibold">Recent Conflicts</h3>
                <div className="grid gap-4">
                  {conflicts.slice(0, 3).map((conflict) => (
                    <ConflictCard
                      key={conflict.id}
                      conflict={conflict}
                      onClick={() => setSelectedConflict(conflict)}
                    />
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="conflicts" className="space-y-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search conflicts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-[150px]">
                      <SlidersHorizontal className="mr-2 h-4 w-4" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                      <SelectItem value="escalated">Escalated</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterPriority} onValueChange={setFilterPriority}>
                    <SelectTrigger className="w-[150px]">
                      <SlidersHorizontal className="mr-2 h-4 w-4" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priority</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4">
                {filteredConflicts.length === 0 ? (
                  <div className="py-12 text-center">
                    <p className="text-gray-500">No conflicts found matching your filters.</p>
                  </div>
                ) : (
                  filteredConflicts.map((conflict) => (
                    <ConflictCard
                      key={conflict.id}
                      conflict={conflict}
                      onClick={() => setSelectedConflict(conflict)}
                    />
                  ))
                )}
              </div>
            </TabsContent>

            <TabsContent value="analytics">
              <AnalyticsView />
            </TabsContent>

            <TabsContent value="cap-table">
              <CapTableView
                onIssueEquity={() => setIsIssueEquityDialogOpen(true)}
                onCreateScenario={() => setIsScenarioDialogOpen(true)}
              />
            </TabsContent>

            <TabsContent value="vesting">
              <VestingScheduleView />
            </TabsContent>

            <TabsContent value="portal">
              <StakeholderPortal userRole={userRole} userName="John Doe" />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <NewConflictDialog
        open={isNewConflictDialogOpen}
        onOpenChange={setIsNewConflictDialogOpen}
        onSubmit={handleCreateConflict}
      />

      <IssueEquityDialog
        open={isIssueEquityDialogOpen}
        onOpenChange={setIsIssueEquityDialogOpen}
        onSubmit={handleIssueEquity}
      />

      <ScenarioModelingDialog
        open={isScenarioDialogOpen}
        onOpenChange={setIsScenarioDialogOpen}
      />

      <Toaster />
    </div>
  );
}