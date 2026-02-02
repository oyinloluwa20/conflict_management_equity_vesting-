import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, CheckCircle2, Clock } from "lucide-react";
import { differenceInMonths, addMonths, format } from "date-fns";

interface VestingSchedule {
  id: string;
  grantee: string;
  grantType: "shares" | "options";
  totalAmount: number;
  vestedAmount: number;
  startDate: string;
  cliffDate: string;
  endDate: string;
  cliffMonths: number;
  vestingYears: number;
  status: "active" | "cliff-pending" | "fully-vested";
}

export function VestingScheduleView() {
  const vestingSchedules: VestingSchedule[] = [
    {
      id: "1",
      grantee: "Sarah Chen",
      grantType: "shares",
      totalAmount: 3500000,
      vestedAmount: 2625000,
      startDate: "2022-01-01",
      cliffDate: "2023-01-01",
      endDate: "2026-01-01",
      cliffMonths: 12,
      vestingYears: 4,
      status: "active",
    },
    {
      id: "2",
      grantee: "Mike Rodriguez",
      grantType: "shares",
      totalAmount: 3500000,
      vestedAmount: 2625000,
      startDate: "2022-01-01",
      cliffDate: "2023-01-01",
      endDate: "2026-01-01",
      cliffMonths: 12,
      vestingYears: 4,
      status: "active",
    },
    {
      id: "3",
      grantee: "Alex Kim",
      grantType: "shares",
      totalAmount: 2000000,
      vestedAmount: 1500000,
      startDate: "2022-03-01",
      cliffDate: "2023-03-01",
      endDate: "2026-03-01",
      cliffMonths: 12,
      vestingYears: 4,
      status: "active",
    },
    {
      id: "4",
      grantee: "Emily Zhang",
      grantType: "options",
      totalAmount: 50000,
      vestedAmount: 31250,
      startDate: "2023-01-15",
      cliffDate: "2024-01-15",
      endDate: "2027-01-15",
      cliffMonths: 12,
      vestingYears: 4,
      status: "active",
    },
    {
      id: "5",
      grantee: "David Park",
      grantType: "options",
      totalAmount: 40000,
      vestedAmount: 0,
      startDate: "2024-06-01",
      cliffDate: "2025-06-01",
      endDate: "2028-06-01",
      cliffMonths: 12,
      vestingYears: 4,
      status: "cliff-pending",
    },
  ];

  const calculateVestingProgress = (schedule: VestingSchedule) => {
    const today = new Date();
    const start = new Date(schedule.startDate);
    const cliff = new Date(schedule.cliffDate);
    const end = new Date(schedule.endDate);

    const monthsFromStart = differenceInMonths(today, start);
    const totalMonths = differenceInMonths(end, start);

    if (today < cliff) {
      return 0;
    }

    const progress = Math.min((monthsFromStart / totalMonths) * 100, 100);
    return progress;
  };

  const getMonthsUntilMilestone = (schedule: VestingSchedule) => {
    const today = new Date();
    const cliff = new Date(schedule.cliffDate);
    const end = new Date(schedule.endDate);

    if (today < cliff) {
      const monthsToCliff = differenceInMonths(cliff, today);
      return { type: "cliff", months: monthsToCliff };
    } else if (today < end) {
      const monthsToEnd = differenceInMonths(end, today);
      return { type: "completion", months: monthsToEnd };
    } else {
      return { type: "complete", months: 0 };
    }
  };

  const totalVesting = vestingSchedules.reduce((sum, s) => sum + s.totalAmount, 0);
  const totalVested = vestingSchedules.reduce((sum, s) => sum + s.vestedAmount, 0);
  const activeSchedules = vestingSchedules.filter((s) => s.status === "active").length;

  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-semibold">Vesting Schedules</h2>
        <p className="text-gray-500">Track equity vesting progress for all stakeholders</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Total Under Vesting</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{totalVesting.toLocaleString()}</p>
            <p className="mt-1 text-sm text-gray-500">shares & options</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Vested</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{totalVested.toLocaleString()}</p>
            <p className="mt-1 text-sm text-gray-500">
              {((totalVested / totalVesting) * 100).toFixed(1)}% of total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active Schedules</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{activeSchedules}</p>
            <p className="mt-1 text-sm text-gray-500">currently vesting</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4">
        {vestingSchedules.map((schedule) => {
          const progress = calculateVestingProgress(schedule);
          const milestone = getMonthsUntilMilestone(schedule);
          const vestingPercent = (schedule.vestedAmount / schedule.totalAmount) * 100;

          return (
            <Card key={schedule.id}>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{schedule.grantee}</h3>
                        <Badge variant={schedule.status === "active" ? "default" : "secondary"}>
                          {schedule.grantType}
                        </Badge>
                        {schedule.status === "cliff-pending" && (
                          <Badge variant="outline" className="bg-yellow-50 text-yellow-800">
                            Cliff Pending
                          </Badge>
                        )}
                        {schedule.status === "fully-vested" && (
                          <Badge variant="outline" className="bg-green-50 text-green-800">
                            <CheckCircle2 className="mr-1 h-3 w-3" />
                            Fully Vested
                          </Badge>
                        )}
                      </div>
                      <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">
                        <span>
                          {schedule.vestedAmount.toLocaleString()} of{" "}
                          {schedule.totalAmount.toLocaleString()} vested
                        </span>
                        <span>•</span>
                        <span>{vestingPercent.toFixed(1)}% complete</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Vesting Progress</span>
                      <span className="font-medium">{progress.toFixed(0)}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500">Start Date</p>
                        <p className="text-sm font-medium">
                          {format(new Date(schedule.startDate), "MMM d, yyyy")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500">Cliff Date</p>
                        <p className="text-sm font-medium">
                          {format(new Date(schedule.cliffDate), "MMM d, yyyy")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500">End Date</p>
                        <p className="text-sm font-medium">
                          {format(new Date(schedule.endDate), "MMM d, yyyy")}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg bg-gray-50 p-3">
                    <p className="text-sm text-gray-700">
                      {milestone.type === "cliff" && (
                        <>
                          <strong>Cliff in {milestone.months} months:</strong> No shares will vest
                          until the cliff date is reached.
                        </>
                      )}
                      {milestone.type === "completion" && (
                        <>
                          <strong>Fully vests in {milestone.months} months:</strong> Vesting monthly
                          at {(schedule.totalAmount / (schedule.vestingYears * 12)).toLocaleString()}{" "}
                          {schedule.grantType} per month.
                        </>
                      )}
                      {milestone.type === "complete" && (
                        <>
                          <strong>Fully vested:</strong> All {schedule.grantType} have completed
                          their vesting schedule.
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Vesting Milestones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <p className="font-medium">David Park - Cliff Date</p>
                <p className="text-sm text-gray-500">40,000 options will begin vesting</p>
              </div>
              <Badge>In 3 months</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <p className="font-medium">Sarah Chen - Fully Vested</p>
                <p className="text-sm text-gray-500">3,500,000 shares complete vesting</p>
              </div>
              <Badge>In 11 months</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <p className="font-medium">Mike Rodriguez - Fully Vested</p>
                <p className="text-sm text-gray-500">3,500,000 shares complete vesting</p>
              </div>
              <Badge>In 11 months</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
