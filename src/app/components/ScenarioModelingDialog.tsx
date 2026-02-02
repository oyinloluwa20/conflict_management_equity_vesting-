import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { TrendingDown, TrendingUp } from "lucide-react";

interface ScenarioModelingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface ScenarioResult {
  stakeholder: string;
  currentOwnership: number;
  newOwnership: number;
  change: number;
  currentShares: number;
  newShares: number;
}

export function ScenarioModelingDialog({ open, onOpenChange }: ScenarioModelingDialogProps) {
  const [scenarioType, setScenarioType] = useState<"funding" | "exit" | "option-pool">("funding");
  const [fundingAmount, setFundingAmount] = useState("2000000");
  const [valuation, setValuation] = useState("10000000");
  const [newInvestorName, setNewInvestorName] = useState("Series A Investor");
  const [showResults, setShowResults] = useState(false);

  const currentCapTable = [
    { name: "Sarah Chen", shares: 3500000, ownership: 28.0 },
    { name: "Mike Rodriguez", shares: 3500000, ownership: 28.0 },
    { name: "Alex Kim", shares: 2000000, ownership: 16.0 },
    { name: "Acme Ventures", shares: 2000000, ownership: 16.0 },
    { name: "Employee Pool", shares: 1500000, ownership: 12.0 },
  ];

  const calculateScenario = (): ScenarioResult[] => {
    const currentTotal = 12500000;
    const postMoneyVal = parseFloat(valuation);
    const investment = parseFloat(fundingAmount);
    
    const pricePerShare = postMoneyVal / currentTotal;
    const newShares = investment / pricePerShare;
    const newTotal = currentTotal + newShares;

    return currentCapTable.map(stakeholder => {
      const newOwnership = (stakeholder.shares / newTotal) * 100;
      return {
        stakeholder: stakeholder.name,
        currentOwnership: stakeholder.ownership,
        newOwnership: parseFloat(newOwnership.toFixed(2)),
        change: parseFloat((newOwnership - stakeholder.ownership).toFixed(2)),
        currentShares: stakeholder.shares,
        newShares: stakeholder.shares,
      };
    }).concat([{
      stakeholder: newInvestorName,
      currentOwnership: 0,
      newOwnership: parseFloat(((newShares / newTotal) * 100).toFixed(2)),
      change: parseFloat(((newShares / newTotal) * 100).toFixed(2)),
      currentShares: 0,
      newShares: Math.round(newShares),
    }]);
  };

  const handleRunScenario = () => {
    setShowResults(true);
  };

  const results = showResults ? calculateScenario() : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Scenario Modeling</DialogTitle>
          <DialogDescription>
            Model "what-if" scenarios for funding rounds, exits, or equity changes
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="scenarioType">Scenario Type</Label>
              <div className="flex gap-2">
                <Button
                  variant={scenarioType === "funding" ? "default" : "outline"}
                  onClick={() => {
                    setScenarioType("funding");
                    setShowResults(false);
                  }}
                  className="flex-1"
                >
                  Funding Round
                </Button>
                <Button
                  variant={scenarioType === "exit" ? "default" : "outline"}
                  onClick={() => {
                    setScenarioType("exit");
                    setShowResults(false);
                  }}
                  className="flex-1"
                >
                  Exit/Acquisition
                </Button>
                <Button
                  variant={scenarioType === "option-pool" ? "default" : "outline"}
                  onClick={() => {
                    setScenarioType("option-pool");
                    setShowResults(false);
                  }}
                  className="flex-1"
                >
                  Option Pool Increase
                </Button>
              </div>
            </div>

            {scenarioType === "funding" && (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="investorName">New Investor Name</Label>
                  <Input
                    id="investorName"
                    value={newInvestorName}
                    onChange={(e) => setNewInvestorName(e.target.value)}
                    placeholder="e.g., Series A Investor"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="fundingAmount">Investment Amount ($)</Label>
                    <Input
                      id="fundingAmount"
                      type="number"
                      value={fundingAmount}
                      onChange={(e) => setFundingAmount(e.target.value)}
                      placeholder="e.g., 2000000"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="valuation">Post-Money Valuation ($)</Label>
                    <Input
                      id="valuation"
                      type="number"
                      value={valuation}
                      onChange={(e) => setValuation(e.target.value)}
                      placeholder="e.g., 10000000"
                    />
                  </div>
                </div>

                <div className="rounded-lg bg-blue-50 p-4">
                  <p className="text-sm text-blue-900">
                    This scenario will issue new shares at a price of{" "}
                    <strong>
                      ${(parseFloat(valuation) / 12500000).toFixed(2)}
                    </strong>{" "}
                    per share, diluting existing shareholders by approximately{" "}
                    <strong>
                      {((parseFloat(fundingAmount) / parseFloat(valuation)) * 100).toFixed(1)}%
                    </strong>
                  </p>
                </div>
              </>
            )}
          </div>

          {!showResults ? (
            <Button onClick={handleRunScenario} className="w-full">
              Run Scenario
            </Button>
          ) : (
            <div className="space-y-6">
              <Separator />

              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Current Cap Table</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {currentCapTable.map((item) => (
                        <div key={item.name} className="flex items-center justify-between">
                          <span className="text-sm">{item.name}</span>
                          <Badge variant="outline">{item.ownership.toFixed(1)}%</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Projected Cap Table</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {results.map((item) => (
                        <div key={item.stakeholder} className="flex items-center justify-between">
                          <span className="text-sm">{item.stakeholder}</span>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{item.newOwnership.toFixed(1)}%</Badge>
                            {item.change !== 0 && (
                              <span
                                className={`flex items-center text-xs ${
                                  item.change < 0 ? "text-red-600" : "text-green-600"
                                }`}
                              >
                                {item.change > 0 ? (
                                  <TrendingUp className="mr-1 h-3 w-3" />
                                ) : (
                                  <TrendingDown className="mr-1 h-3 w-3" />
                                )}
                                {Math.abs(item.change).toFixed(1)}%
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Detailed Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Stakeholder</TableHead>
                        <TableHead className="text-right">Current Shares</TableHead>
                        <TableHead className="text-right">Current %</TableHead>
                        <TableHead className="text-right">New Shares</TableHead>
                        <TableHead className="text-right">New %</TableHead>
                        <TableHead className="text-right">Change</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {results.map((result) => (
                        <TableRow key={result.stakeholder}>
                          <TableCell className="font-medium">{result.stakeholder}</TableCell>
                          <TableCell className="text-right">
                            {result.currentShares.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            {result.currentOwnership.toFixed(2)}%
                          </TableCell>
                          <TableCell className="text-right">
                            {result.newShares.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            {result.newOwnership.toFixed(2)}%
                          </TableCell>
                          <TableCell className="text-right">
                            <span
                              className={
                                result.change < 0
                                  ? "text-red-600"
                                  : result.change > 0
                                  ? "text-green-600"
                                  : "text-gray-600"
                              }
                            >
                              {result.change > 0 ? "+" : ""}
                              {result.change.toFixed(2)}%
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <div className="rounded-lg bg-green-50 p-4">
                <h4 className="font-medium text-green-900">Key Insights</h4>
                <ul className="mt-2 space-y-1 text-sm text-green-800">
                  <li>
                    • Total dilution for existing shareholders:{" "}
                    <strong>
                      {(
                        (parseFloat(fundingAmount) / parseFloat(valuation)) *
                        100
                      ).toFixed(1)}
                      %
                    </strong>
                  </li>
                  <li>
                    • New investor receives{" "}
                    <strong>
                      {results[results.length - 1]?.newShares.toLocaleString()} shares
                    </strong>
                  </li>
                  <li>
                    • Price per share: <strong>${(parseFloat(valuation) / 12500000).toFixed(4)}</strong>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          {showResults && (
            <Button onClick={() => setShowResults(false)}>
              Modify Scenario
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
