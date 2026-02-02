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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Checkbox } from "./ui/checkbox";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";

interface IssueEquityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (equity: any) => void;
}

export function IssueEquityDialog({ open, onOpenChange, onSubmit }: IssueEquityDialogProps) {
  const [equityType, setEquityType] = useState<"shares" | "options" | "safe" | "convertible">("shares");
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [shareClass, setShareClass] = useState("common");
  const [pricePerShare, setPricePerShare] = useState("");
  const [hasVesting, setHasVesting] = useState(false);
  const [vestingYears, setVestingYears] = useState("4");
  const [cliffMonths, setCliffMonths] = useState("12");
  const [grantDate, setGrantDate] = useState<Date | undefined>(new Date());

  const handleSubmit = () => {
    if (!recipient || !amount) return;

    onSubmit({
      type: equityType,
      recipient,
      amount: parseInt(amount),
      shareClass,
      pricePerShare: pricePerShare ? parseFloat(pricePerShare) : 0,
      vesting: hasVesting ? {
        years: parseInt(vestingYears),
        cliffMonths: parseInt(cliffMonths),
        grantDate: grantDate?.toISOString(),
      } : null,
    });

    // Reset form
    setRecipient("");
    setAmount("");
    setPricePerShare("");
    setHasVesting(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>Issue Equity</DialogTitle>
          <DialogDescription>
            Grant shares, options, SAFEs, or convertible notes to stakeholders
          </DialogDescription>
        </DialogHeader>

        <Tabs value={equityType} onValueChange={(val) => setEquityType(val as any)}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="shares">Shares</TabsTrigger>
            <TabsTrigger value="options">Options</TabsTrigger>
            <TabsTrigger value="safe">SAFE</TabsTrigger>
            <TabsTrigger value="convertible">Convertible</TabsTrigger>
          </TabsList>

          <TabsContent value="shares" className="space-y-4">
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="recipient">Recipient Name</Label>
                <Input
                  id="recipient"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="Enter shareholder name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="shares">Number of Shares</Label>
                  <Input
                    id="shares"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="e.g., 100000"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="shareClass">Share Class</Label>
                  <Select value={shareClass} onValueChange={setShareClass}>
                    <SelectTrigger id="shareClass">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="common">Common</SelectItem>
                      <SelectItem value="preferred-a">Preferred A</SelectItem>
                      <SelectItem value="preferred-b">Preferred B</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="price">Price per Share ($)</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={pricePerShare}
                  onChange={(e) => setPricePerShare(e.target.value)}
                  placeholder="e.g., 1.50"
                />
                <p className="text-sm text-gray-500">
                  Total value: ${(parseFloat(amount || "0") * parseFloat(pricePerShare || "0")).toLocaleString()}
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="vesting"
                  checked={hasVesting}
                  onCheckedChange={(checked) => setHasVesting(checked as boolean)}
                />
                <Label htmlFor="vesting" className="cursor-pointer">
                  Apply vesting schedule
                </Label>
              </div>

              {hasVesting && (
                <div className="rounded-lg border p-4 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="vestingYears">Vesting Period (years)</Label>
                      <Select value={vestingYears} onValueChange={setVestingYears}>
                        <SelectTrigger id="vestingYears">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2">2 years</SelectItem>
                          <SelectItem value="3">3 years</SelectItem>
                          <SelectItem value="4">4 years</SelectItem>
                          <SelectItem value="5">5 years</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="cliff">Cliff Period (months)</Label>
                      <Select value={cliffMonths} onValueChange={setCliffMonths}>
                        <SelectTrigger id="cliff">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">No cliff</SelectItem>
                          <SelectItem value="6">6 months</SelectItem>
                          <SelectItem value="12">12 months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label>Grant Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="justify-start text-left">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {grantDate ? format(grantDate, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={grantDate}
                          onSelect={setGrantDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="options" className="space-y-4">
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="optionRecipient">Employee Name</Label>
                <Input
                  id="optionRecipient"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="Enter employee name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="optionAmount">Number of Options</Label>
                  <Input
                    id="optionAmount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="e.g., 50000"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="strikePrice">Strike Price ($)</Label>
                  <Input
                    id="strikePrice"
                    type="number"
                    step="0.01"
                    value={pricePerShare}
                    onChange={(e) => setPricePerShare(e.target.value)}
                    placeholder="e.g., 0.50"
                  />
                </div>
              </div>

              <div className="rounded-lg bg-blue-50 p-4">
                <p className="text-sm text-blue-900">
                  <strong>Note:</strong> Stock options typically include a 4-year vesting schedule with a 1-year cliff. Configure vesting details below.
                </p>
              </div>

              <div className="rounded-lg border p-4 space-y-4">
                <h4 className="font-medium">Vesting Schedule</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="optionVestingYears">Vesting Period</Label>
                    <Select value={vestingYears} onValueChange={setVestingYears}>
                      <SelectTrigger id="optionVestingYears">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="4">4 years</SelectItem>
                        <SelectItem value="3">3 years</SelectItem>
                        <SelectItem value="5">5 years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="optionCliff">Cliff Period</Label>
                    <Select value={cliffMonths} onValueChange={setCliffMonths}>
                      <SelectTrigger id="optionCliff">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="12">12 months</SelectItem>
                        <SelectItem value="6">6 months</SelectItem>
                        <SelectItem value="0">No cliff</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="safe" className="space-y-4">
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="safeInvestor">Investor Name</Label>
                <Input
                  id="safeInvestor"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="Enter investor name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="safeAmount">Investment Amount ($)</Label>
                  <Input
                    id="safeAmount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="e.g., 500000"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="valuationCap">Valuation Cap ($)</Label>
                  <Input
                    id="valuationCap"
                    type="number"
                    value={pricePerShare}
                    onChange={(e) => setPricePerShare(e.target.value)}
                    placeholder="e.g., 10000000"
                  />
                </div>
              </div>

              <div className="rounded-lg bg-yellow-50 p-4">
                <p className="text-sm text-yellow-900">
                  <strong>SAFE (Simple Agreement for Future Equity):</strong> This investment will convert to equity during the next priced round or liquidity event.
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="convertible" className="space-y-4">
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="convertibleInvestor">Investor Name</Label>
                <Input
                  id="convertibleInvestor"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="Enter investor name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="principalAmount">Principal Amount ($)</Label>
                  <Input
                    id="principalAmount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="e.g., 250000"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="interestRate">Interest Rate (%)</Label>
                  <Input
                    id="interestRate"
                    type="number"
                    step="0.1"
                    value={pricePerShare}
                    onChange={(e) => setPricePerShare(e.target.value)}
                    placeholder="e.g., 5.0"
                  />
                </div>
              </div>

              <div className="rounded-lg bg-purple-50 p-4">
                <p className="text-sm text-purple-900">
                  <strong>Convertible Note:</strong> Debt that converts to equity at a qualified financing event, typically with interest and a discount or valuation cap.
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Issue {equityType}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
