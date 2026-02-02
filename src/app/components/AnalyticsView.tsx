import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

const conflictsByCategory = [
  { name: "Strategy", value: 12 },
  { name: "Finance", value: 8 },
  { name: "Product", value: 15 },
  { name: "Operations", value: 6 },
  { name: "Hiring", value: 4 },
  { name: "Culture", value: 9 },
];

const resolutionTrend = [
  { month: "Jan", resolved: 5, total: 8 },
  { month: "Feb", resolved: 7, total: 10 },
  { month: "Mar", resolved: 12, total: 15 },
  { month: "Apr", resolved: 9, total: 12 },
  { month: "May", resolved: 14, total: 18 },
  { month: "Jun", resolved: 11, total: 14 },
];

const priorityDistribution = [
  { name: "Low", value: 15 },
  { name: "Medium", value: 25 },
  { name: "High", value: 12 },
  { name: "Critical", value: 8 },
];

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

export function AnalyticsView() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-2xl font-semibold">Analytics & Insights</h2>
        <p className="text-gray-500">Track conflict patterns and resolution metrics</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Conflicts by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={conflictsByCategory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Priority Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={priorityDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {priorityDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Resolution Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={resolutionTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="resolved" stroke="#10b981" strokeWidth={2} />
                <Line type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Key Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Average Resolution Time</span>
                  <span className="font-semibold">4.2 days</span>
                </div>
                <div className="mt-1 h-2 w-full rounded-full bg-gray-200">
                  <div className="h-2 w-3/4 rounded-full bg-green-500"></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Resolution Rate</span>
                  <span className="font-semibold">78%</span>
                </div>
                <div className="mt-1 h-2 w-full rounded-full bg-gray-200">
                  <div className="h-2 w-[78%] rounded-full bg-blue-500"></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Escalation Rate</span>
                  <span className="font-semibold">12%</span>
                </div>
                <div className="mt-1 h-2 w-full rounded-full bg-gray-200">
                  <div className="h-2 w-[12%] rounded-full bg-orange-500"></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="rounded-lg bg-blue-50 p-3">
                <p className="text-sm">
                  <strong>Product conflicts</strong> are the most common. Consider establishing clearer product decision-making frameworks.
                </p>
              </div>
              <div className="rounded-lg bg-yellow-50 p-3">
                <p className="text-sm">
                  <strong>Critical priority items</strong> need attention. Schedule a co-founder sync to address these urgently.
                </p>
              </div>
              <div className="rounded-lg bg-green-50 p-3">
                <p className="text-sm">
                  <strong>Resolution rate improved</strong> by 15% this month. Keep up the proactive communication!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
