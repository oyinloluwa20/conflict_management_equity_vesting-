import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { FileText, Download, TrendingUp } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

interface StakeholderPortalProps {
  userRole: "founder" | "employee" | "investor";
  userName: string;
}

export function StakeholderPortal({ userRole, userName }: StakeholderPortalProps) {
  // Mock data based on user role
  const founderData = {
    shares: 3500000,
    ownership: 28.0,
    fullyDilutedOwnership: 27.2,
    vestingProgress: 75,
    vestedShares: 2625000,
    unvestedShares: 875000,
    estimatedValue: 8750000, // at $2.50/share
  };

  const employeeData = {
    options: 50000,
    strikePrice: 0.50,
    currentFMV: 2.50,
    vestingProgress: 62.5,
    vestedOptions: 31250,
    unvestedOptions: 18750,
    potentialValue: 100000, // (FMV - strike) * vested
  };

  const investorData = {
    shares: 2000000,
    ownership: 16.0,
    fullyDilutedOwnership: 15.5,
    investmentAmount: 2000000,
    shareClass: "Preferred A",
    currentValue: 5000000,
    multipleOnInvested: 2.5,
  };

  const renderFounderView = () => (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Your Shares</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{founderData.shares.toLocaleString()}</p>
            <p className="text-sm text-gray-500">Common Stock</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ownership %</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{founderData.ownership}%</p>
            <p className="text-sm text-gray-500">Fully Diluted: {founderData.fullyDilutedOwnership}%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vested</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{founderData.vestedShares.toLocaleString()}</p>
            <p className="text-sm text-gray-500">{founderData.vestingProgress}% complete</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Est. Value</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">${(founderData.estimatedValue / 1000000).toFixed(1)}M</p>
            <p className="text-sm text-gray-500">at $2.50/share</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Vesting Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Vesting Progress</span>
              <span className="text-sm font-medium">{founderData.vestingProgress}%</span>
            </div>
            <Progress value={founderData.vestingProgress} className="h-2" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border p-4">
              <p className="text-sm text-gray-500">Vested Shares</p>
              <p className="mt-1 text-xl font-semibold">{founderData.vestedShares.toLocaleString()}</p>
            </div>
            <div className="rounded-lg border p-4">
              <p className="text-sm text-gray-500">Unvested Shares</p>
              <p className="mt-1 text-xl font-semibold">{founderData.unvestedShares.toLocaleString()}</p>
            </div>
          </div>

          <div className="rounded-lg bg-blue-50 p-4">
            <p className="text-sm text-blue-900">
              <strong>Next milestone:</strong> 875,000 shares will be fully vested in 11 months (Jan 2026)
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Activity</CardTitle>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { date: "Dec 1, 2024", action: "Monthly vesting", amount: "72,917 shares vested" },
              { date: "Nov 1, 2024", action: "Monthly vesting", amount: "72,917 shares vested" },
              { date: "Oct 15, 2024", action: "Scenario modeled", amount: "Series A round" },
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between border-b pb-3 last:border-0">
                <div>
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.date}</p>
                </div>
                <span className="text-sm">{activity.amount}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderEmployeeView = () => (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Your Options</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{employeeData.options.toLocaleString()}</p>
            <p className="text-sm text-gray-500">Stock Options</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Strike Price</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">${employeeData.strikePrice}</p>
            <p className="text-sm text-gray-500">per share</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vested</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{employeeData.vestedOptions.toLocaleString()}</p>
            <p className="text-sm text-gray-500">{employeeData.vestingProgress}% complete</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Potential Value</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">${(employeeData.potentialValue / 1000).toFixed(0)}K</p>
            <p className="text-sm text-gray-500">of vested options</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Understanding Your Options</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-blue-50 p-4">
            <h4 className="font-medium text-blue-900">What are stock options?</h4>
            <p className="mt-2 text-sm text-blue-800">
              Stock options give you the right to purchase company shares at a fixed price (strike price).
              As the company value grows, the difference between the strike price and fair market value
              represents your potential gain.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border p-4">
              <p className="text-sm text-gray-500">Your Strike Price</p>
              <p className="mt-1 text-xl font-semibold">${employeeData.strikePrice}</p>
            </div>
            <div className="rounded-lg border p-4">
              <p className="text-sm text-gray-500">Current Fair Market Value</p>
              <p className="mt-1 text-xl font-semibold">${employeeData.currentFMV}</p>
            </div>
            <div className="rounded-lg border p-4">
              <p className="text-sm text-gray-500">Spread per Option</p>
              <p className="mt-1 text-xl font-semibold text-green-600">
                ${(employeeData.currentFMV - employeeData.strikePrice).toFixed(2)}
              </p>
            </div>
            <div className="rounded-lg border p-4">
              <p className="text-sm text-gray-500">Cost to Exercise Vested</p>
              <p className="mt-1 text-xl font-semibold">
                ${(employeeData.vestedOptions * employeeData.strikePrice).toLocaleString()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Vesting Schedule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Progress</span>
              <span className="text-sm font-medium">{employeeData.vestingProgress}%</span>
            </div>
            <Progress value={employeeData.vestingProgress} className="h-2" />
          </div>

          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-sm text-green-900">
              <strong>Vesting monthly:</strong> You receive 1,042 options per month. Your full grant
              will vest by January 2027.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderInvestorView = () => (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Your Shares</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{investorData.shares.toLocaleString()}</p>
            <p className="text-sm text-gray-500">{investorData.shareClass}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ownership</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{investorData.ownership}%</p>
            <p className="text-sm text-gray-500">Fully Diluted: {investorData.fullyDilutedOwnership}%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Current Value</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">${(investorData.currentValue / 1000000).toFixed(1)}M</p>
            <p className="text-sm text-green-600 flex items-center">
              <TrendingUp className="mr-1 h-4 w-4" />
              {investorData.multipleOnInvested}x MOIC
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Investment</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">${(investorData.investmentAmount / 1000000).toFixed(1)}M</p>
            <p className="text-sm text-gray-500">Series A Round</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Investment Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Metric</TableHead>
                <TableHead className="text-right">Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Investment Date</TableCell>
                <TableCell className="text-right">March 2023</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Investment Amount</TableCell>
                <TableCell className="text-right">
                  ${investorData.investmentAmount.toLocaleString()}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Price per Share</TableCell>
                <TableCell className="text-right">$1.00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Current Share Price (409A)</TableCell>
                <TableCell className="text-right">$2.50</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Unrealized Gain</TableCell>
                <TableCell className="text-right text-green-600">
                  +${(investorData.currentValue - investorData.investmentAmount).toLocaleString()}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Reports & Documents</CardTitle>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Download All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[
              { name: "Q4 2024 Board Report", date: "Dec 15, 2024", type: "PDF" },
              { name: "409A Valuation", date: "Nov 30, 2024", type: "PDF" },
              { name: "Cap Table (Current)", date: "Dec 1, 2024", type: "Excel" },
              { name: "Investor Update - November", date: "Nov 1, 2024", type: "PDF" },
            ].map((doc, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg border p-3 hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="font-medium">{doc.name}</p>
                    <p className="text-sm text-gray-500">{doc.date}</p>
                  </div>
                </div>
                <Badge variant="outline">{doc.type}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-semibold">Welcome, {userName}</h2>
        <p className="text-gray-500">Your equity dashboard</p>
      </div>

      {userRole === "founder" && renderFounderView()}
      {userRole === "employee" && renderEmployeeView()}
      {userRole === "investor" && renderInvestorView()}
    </div>
  );
}
