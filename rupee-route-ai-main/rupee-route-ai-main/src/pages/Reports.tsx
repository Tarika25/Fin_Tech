import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from "recharts";
import { 
  TrendingUp, TrendingDown, IndianRupee, Calendar, Download, 
  Target, PieChart as PieChartIcon, BarChart3, LineChart as LineChartIcon,
  AlertTriangle, CheckCircle, DollarSign, CreditCard, Wallet
} from "lucide-react";

const Reports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedYear, setSelectedYear] = useState('2024');

  // Sample data - in real app, this would come from transactions
  const monthlyData = [
    { month: 'Jan', income: 85000, expenses: 62000, savings: 23000 },
    { month: 'Feb', income: 87000, expenses: 58000, savings: 29000 },
    { month: 'Mar', income: 85000, expenses: 65000, savings: 20000 },
    { month: 'Apr', income: 90000, expenses: 63000, savings: 27000 },
    { month: 'May', income: 85000, expenses: 70000, savings: 15000 },
    { month: 'Jun', income: 88000, expenses: 55000, savings: 33000 },
  ];

  const categoryData = [
    { name: 'Food & Dining', value: 25000, color: 'hsl(var(--primary))' },
    { name: 'Transportation', value: 15000, color: 'hsl(var(--success))' },
    { name: 'Shopping', value: 18000, color: 'hsl(var(--warning))' },
    { name: 'Bills & Utilities', value: 12000, color: 'hsl(var(--destructive))' },
    { name: 'Healthcare', value: 8000, color: 'hsl(var(--accent))' },
    { name: 'Entertainment', value: 10000, color: 'hsl(var(--secondary))' },
  ];

  const budgetData = [
    { category: 'Food & Dining', budget: 30000, spent: 25000, percentage: 83 },
    { category: 'Transportation', budget: 20000, spent: 15000, percentage: 75 },
    { category: 'Shopping', budget: 15000, spent: 18000, percentage: 120 },
    { category: 'Bills & Utilities', budget: 15000, spent: 12000, percentage: 80 },
    { category: 'Healthcare', budget: 10000, spent: 8000, percentage: 80 },
    { category: 'Entertainment', budget: 8000, spent: 10000, percentage: 125 },
  ];

  const yearlyTrendData = [
    { year: '2020', income: 800000, expenses: 650000, savings: 150000 },
    { year: '2021', income: 920000, expenses: 720000, savings: 200000 },
    { year: '2022', income: 1050000, expenses: 800000, savings: 250000 },
    { year: '2023', income: 1200000, expenses: 880000, savings: 320000 },
    { year: '2024', income: 1050000, expenses: 750000, savings: 300000 },
  ];

  const goalData = [
    { name: 'Emergency Fund', target: 500000, current: 350000, percentage: 70 },
    { name: 'Vacation Fund', target: 100000, current: 45000, percentage: 45 },
    { name: 'Home Down Payment', target: 2000000, current: 800000, percentage: 40 },
    { name: 'Retirement Fund', target: 5000000, current: 1200000, percentage: 24 },
  ];

  const totalIncome = monthlyData.reduce((sum, month) => sum + month.income, 0);
  const totalExpenses = monthlyData.reduce((sum, month) => sum + month.expenses, 0);
  const totalSavings = monthlyData.reduce((sum, month) => sum + month.savings, 0);

  return (
    <div className="p-6 space-y-6 bg-gradient-subtle min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Financial Reports</h1>
          <p className="text-muted-foreground">Comprehensive insights into your financial health</p>
        </div>
        
        <div className="flex gap-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">₹{totalIncome.toLocaleString('en-IN')}</div>
            <p className="text-xs text-success flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +12% from last period
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Expenses</CardTitle>
            <TrendingDown className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">₹{totalExpenses.toLocaleString('en-IN')}</div>
            <p className="text-xs text-destructive flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +8% from last period
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Savings</CardTitle>
            <IndianRupee className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">₹{totalSavings.toLocaleString('en-IN')}</div>
            <p className="text-xs text-success flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +15% from last period
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Savings Rate</CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{((totalSavings / totalIncome) * 100).toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Target: 30%
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full max-w-2xl grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="budget">Budget</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Income vs Expenses */}
            <Card className="shadow-card-finance">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Income vs Expenses
                </CardTitle>
                <CardDescription>Monthly comparison for {selectedYear}</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, '']} />
                    <Legend />
                    <Bar dataKey="income" name="Income" fill="hsl(var(--success))" />
                    <Bar dataKey="expenses" name="Expenses" fill="hsl(var(--destructive))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Category Distribution */}
            <Card className="shadow-card-finance">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5 text-primary" />
                  Expense Categories
                </CardTitle>
                <CardDescription>Spending breakdown by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, 'Amount']} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Savings Trend */}
          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LineChartIcon className="h-5 w-5 text-primary" />
                Savings Trend
              </CardTitle>
              <CardDescription>Track your savings pattern over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, 'Savings']} />
                  <Area 
                    type="monotone" 
                    dataKey="savings" 
                    stroke="hsl(var(--primary))" 
                    fill="hsl(var(--primary))" 
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle>Yearly Financial Trends</CardTitle>
              <CardDescription>5-year overview of your financial journey</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={yearlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, '']} />
                  <Legend />
                  <Line type="monotone" dataKey="income" stroke="hsl(var(--success))" strokeWidth={3} name="Income" />
                  <Line type="monotone" dataKey="expenses" stroke="hsl(var(--destructive))" strokeWidth={3} name="Expenses" />
                  <Line type="monotone" dataKey="savings" stroke="hsl(var(--primary))" strokeWidth={3} name="Savings" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="shadow-card-finance">
              <CardHeader>
                <CardTitle>Growth Rate</CardTitle>
                <CardDescription>Year-over-year changes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Income Growth</span>
                  <span className="text-success font-semibold">+8.5%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Expense Growth</span>
                  <span className="text-destructive font-semibold">+5.2%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Savings Growth</span>
                  <span className="text-primary font-semibold">+12.3%</span>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card-finance">
              <CardHeader>
                <CardTitle>Average Monthly</CardTitle>
                <CardDescription>Last 6 months average</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Income</span>
                  <span className="font-semibold">₹87,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Expenses</span>
                  <span className="font-semibold">₹62,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Savings</span>
                  <span className="font-semibold">₹25,000</span>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card-finance">
              <CardHeader>
                <CardTitle>Financial Health</CardTitle>
                <CardDescription>Overall score</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-success">85/100</div>
                  <div className="text-sm text-muted-foreground">Excellent</div>
                </div>
                <Progress value={85} className="w-full" />
                <div className="text-xs text-muted-foreground text-center">
                  Based on savings rate, expense control, and income growth
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="budget" className="space-y-6">
          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle>Budget vs Actual Spending</CardTitle>
              <CardDescription>Track your spending against set budgets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {budgetData.map((item) => (
                  <div key={item.category} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{item.category}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">
                          ₹{item.spent.toLocaleString('en-IN')} / ₹{item.budget.toLocaleString('en-IN')}
                        </span>
                        <Badge variant={item.percentage > 100 ? 'destructive' : item.percentage > 80 ? 'secondary' : 'default'}>
                          {item.percentage}%
                        </Badge>
                      </div>
                    </div>
                    <Progress 
                      value={Math.min(item.percentage, 100)} 
                      className="w-full"
                    />
                    {item.percentage > 100 && (
                      <div className="flex items-center gap-1 text-xs text-destructive">
                        <AlertTriangle className="h-3 w-3" />
                        Over budget by ₹{(item.spent - item.budget).toLocaleString('en-IN')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="shadow-card-finance">
              <CardHeader>
                <CardTitle>Budget Summary</CardTitle>
                <CardDescription>Overall budget performance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Budget</span>
                  <span className="font-semibold">₹98,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Spent</span>
                  <span className="font-semibold">₹88,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Remaining</span>
                  <span className="font-semibold text-success">₹10,000</span>
                </div>
                <Progress value={90} className="w-full" />
                <div className="text-sm text-center text-muted-foreground">
                  90% of budget used
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card-finance">
              <CardHeader>
                <CardTitle>Budget Alerts</CardTitle>
                <CardDescription>Categories requiring attention</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-destructive/10 rounded-lg">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  <div className="text-sm">
                    <div className="font-medium">Shopping over budget</div>
                    <div className="text-muted-foreground">120% of allocated amount</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-destructive/10 rounded-lg">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  <div className="text-sm">
                    <div className="font-medium">Entertainment over budget</div>
                    <div className="text-muted-foreground">125% of allocated amount</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-success/10 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <div className="text-sm">
                    <div className="font-medium">Bills & Utilities on track</div>
                    <div className="text-muted-foreground">80% of budget used</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="goals" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {goalData.map((goal) => (
              <Card key={goal.name} className="shadow-card-finance">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {goal.name}
                    <Badge variant="outline">{goal.percentage}%</Badge>
                  </CardTitle>
                  <CardDescription>
                    ₹{goal.current.toLocaleString('en-IN')} of ₹{goal.target.toLocaleString('en-IN')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Progress value={goal.percentage} className="w-full" />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Remaining: ₹{(goal.target - goal.current).toLocaleString('en-IN')}</span>
                    <span>Target by: Dec 2024</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle>Goal Progress Timeline</CardTitle>
              <CardDescription>Track your progress towards financial goals</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={goalData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, '']} />
                  <Bar dataKey="current" name="Current" fill="hsl(var(--primary))" />
                  <Bar dataKey="target" name="Target" fill="hsl(var(--muted))" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="shadow-card-finance">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-success" />
                  Income Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <p className="text-muted-foreground mb-2">Key Observations:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Income increased by 12% this quarter</li>
                    <li>• Salary remains primary source (85%)</li>
                    <li>• Freelance income growing steadily</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card-finance">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-destructive" />
                  Expense Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <p className="text-muted-foreground mb-2">Key Observations:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Food expenses 28% of total spending</li>
                    <li>• Shopping budget exceeded by 20%</li>
                    <li>• Transportation costs decreased</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card-finance">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wallet className="h-5 w-5 text-primary" />
                  Savings Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <p className="text-muted-foreground mb-2">Key Observations:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Savings rate above 25% target</li>
                    <li>• Emergency fund 70% complete</li>
                    <li>• Investment allocation optimal</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle>AI-Generated Recommendations</CardTitle>
              <CardDescription>Personalized financial advice based on your data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-primary/10 rounded-lg">
                  <h4 className="font-semibold text-primary mb-2">Optimize Spending</h4>
                  <p className="text-sm text-muted-foreground">
                    Consider reducing shopping expenses by 15% to meet your savings goal faster. 
                    Focus on needs vs wants evaluation.
                  </p>
                </div>
                <div className="p-4 bg-success/10 rounded-lg">
                  <h4 className="font-semibold text-success mb-2">Investment Opportunity</h4>
                  <p className="text-sm text-muted-foreground">
                    Your savings rate is excellent. Consider increasing SIP investments 
                    by ₹5,000 monthly for better returns.
                  </p>
                </div>
                <div className="p-4 bg-warning/10 rounded-lg">
                  <h4 className="font-semibold text-warning mb-2">Budget Alert</h4>
                  <p className="text-sm text-muted-foreground">
                    Entertainment and shopping categories are consistently over budget. 
                    Review and adjust allocations.
                  </p>
                </div>
                <div className="p-4 bg-accent/10 rounded-lg">
                  <h4 className="font-semibold text-accent mb-2">Tax Planning</h4>
                  <p className="text-sm text-muted-foreground">
                    Consider increasing ELSS investments to optimize tax savings 
                    under Section 80C.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Reports;