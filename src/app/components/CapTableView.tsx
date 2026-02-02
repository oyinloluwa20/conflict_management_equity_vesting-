import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Plus, Download, TrendingUp } from "lucide-react";
import { Badge } from "./ui/badge";

export interface Shareholder {
  id: string;
  name: string;
  type: "founder" | "employee" | "investor" | "advisor";
  shareClass: "common" | "preferred-a" | "preferred-b" | "options";
  sharesOwned: number;
  vestingStatus?: {
    total: number;
    vested: number;
    startDate: string;
    cliffDate: string;
    endDate: string;
  };
}

interface CapTableViewProps {
  onIssueEquity: () => void;
  onCreateScenario: () => void;
}

const COLORS = {
  founder: "#3b82f6",
  employee: "#10b981",
  investor: "#f59e0b",
  advisor: "#8b5cf6",
};

export function CapTableView({ onIssueEquity, onCreateScenario }: CapTableViewProps) {
  const shareholders: Shareholder[] = [
    {
      id: "1",
      name: "Sarah Chen",
      type: "founder",
      shareClass: "common",
      sharesOwned: 3500000,
      vestingStatus: {
        total: 3500000,
        vested: 2625000,
        startDate: "2022-01-01",
        cliffDate: "2023-01-01",
        endDate: "2026-01-01",
      },
    },
    {
      id: "2",
      name: "Mike Rodriguez",
      type: "founder",
      shareClass: "common",
      sharesOwned: 3500000,
      vestingStatus: {
        total: 3500000,
        vested: 2625000,
        startDate: "2022-01-01",
        cliffDate: "2023-01-01",
        endDate: "2026-01-01",
      },
    },
    {
      id: "3",
      name: "Alex Kim",
      type: "founder",
      shareClass: "common",
      sharesOwned: 2000000,
      vestingStatus: {
        total: 2000000,
        vested: 1500000,
        startDate: "2022-03-01",
        cliffDate: "2023-03-01",
        endDate: "2026-03-01",
      },
    },
    {
      id: "4",
      name: "Acme Ventures",
      type: "investor",
      shareClass: "preferred-a",
      sharesOwned: 2000000,
    },
    {
      id: "5",
      name: "Employee Option Pool",
      type: "employee",
      shareClass: "options",
      sharesOwned: 1500000,
    },
  ];

  const totalShares = shareholders.reduce((sum, sh) => sum + sh.sharesOwned, 0);
  const totalFullyDiluted = totalShares + 500000; // Reserved for future options

  const calculateOwnership = (shares: number) => {
    return ((shares / totalFullyDiluted) * 100).toFixed(2);
  };

  const pieData = shareholders.map(sh => ({
    name: sh.name,
    value: sh.sharesOwned,
    color: COLORS[sh.type],
  }));

  const ownershipByType = Object.entries(
    shareholders.reduce((acc, sh) => {
      acc[sh.type] = (acc[sh.type] || 0) + sh.sharesOwned;
      return acc;
    }, {} as Record<string, number>)
  ).map(([type, shares]) => ({
    name: type.charAt(0).toUpperCase() + type.slice(1),
    value: shares,
    percentage: calculateOwnership(shares),
  }));

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Cap Table</h2>
          <p className="text-gray-500">Ownership structure and equity distribution</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onCreateScenario}>
            <TrendingUp className="mr-2 h-4 w-4" />
            Model Scenario
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={onIssueEquity}>
            <Plus className="mr-2 h-4 w-4" />
            Issue Equity
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Total Shares Issued</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{totalShares.toLocaleString()}</p>
            <p className="mt-1 text-sm text-gray-500">
              Fully Diluted: {totalFullyDiluted.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Shareholders</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">{shareholders.length}</p>
            <p className="mt-1 text-sm text-gray-500">Across all share classes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Option Pool</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold">
              {calculateOwnership(1500000 + 500000)}%
            </p>
            <p className="mt-1 text-sm text-gray-500">Available for future grants</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Ownership Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${calculateOwnership(value)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>By Stakeholder Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {ownershipByType.map((type) => (
                <div key={type.name}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{type.name}</span>
                    <span className="text-sm font-semibold">{type.percentage}%</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-gray-200">
                    <div
                      className="h-2 rounded-full bg-blue-600"
                      style={{ width: `${type.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detailed Cap Table</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Stakeholder</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Share Class</TableHead>
                <TableHead className="text-right">Shares</TableHead>
                <TableHead className="text-right">Ownership %</TableHead>
                <TableHead className="text-right">Fully Diluted %</TableHead>
                <TableHead>Vesting Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shareholders.map((shareholder) => {
                const vestingPercent = shareholder.vestingStatus
                  ? (shareholder.vestingStatus.vested / shareholder.vestingStatus.total) * 100
                  : 100;

                return (
                  <TableRow key={shareholder.id}>
                    <TableCell className="font-medium">{shareholder.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {shareholder.type}
                      </Badge>
                    </TableCell>
                    <TableCell>{shareholder.shareClass}</TableCell>
                    <TableCell className="text-right">
                      {shareholder.sharesOwned.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      {calculateOwnership(shareholder.sharesOwned)}%
                    </TableCell>
                    <TableCell className="text-right">
                      {calculateOwnership(shareholder.sharesOwned)}%
                    </TableCell>
                    <TableCell>
                      {shareholder.vestingStatus ? (
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 rounded-full bg-gray-200">
                            <div
                              className="h-2 rounded-full bg-green-600"
                              style={{ width: `${vestingPercent}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-500">
                            {vestingPercent.toFixed(0)}%
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-500">Fully vested</span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
