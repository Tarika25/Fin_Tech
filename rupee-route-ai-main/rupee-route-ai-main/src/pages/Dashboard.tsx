import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  TrendingUp, 
  TrendingDown, 
  IndianRupee, 
  PiggyBank, 
  CreditCard, 
  Target,
  Calendar,
  Filter,
  Plus,
  AlertTriangle,
  Award,
  Sparkles,
  Bell
} from "lucide-react";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Sample data - in real app this would come from API/database
const monthlyData = [
  { month: 'Jan', income: 85000, expenses: 65000, savings: 20000 },
  { month: 'Feb', income: 85000, expenses: 72000, savings: 13000 },
  { month: 'Mar', income: 90000, expenses: 68000, savings: 22000 },
  { month: 'Apr', income: 85000, expenses: 75000, savings: 10000 },
  { month: 'May', income: 95000, expenses: 70000, savings: 25000 },
  { month: 'Jun', income: 85000, expenses: 69000, savings: 16000 },
];

const categoryData = [
  { name: 'Food & Dining', value: 25000, color: '#FF6B6B' },
  { name: 'Transportation', value: 15000, color: '#4ECDC4' },
  { name: 'Shopping', value: 18000, color: '#45B7D1' },
  { name: 'Bills & Utilities', value: 12000, color: '#96CEB4' },
  { name: 'Entertainment', value: 8000, color: '#FFEAA7' },
];

const recentTransactions = [
  { id: 1, description: 'Swiggy Order', amount: -450, category: 'Food', date: '2024-01-15', type: 'expense' },
  { id: 2, description: 'Salary Credit', amount: 85000, category: 'Income', date: '2024-01-15', type: 'income' },
  { id: 3, description: 'Uber Ride', amount: -280, category: 'Transport', date: '2024-01-14', type: 'expense' },
  { id: 4, description: 'Netflix Subscription', amount: -799, category: 'Entertainment', date: '2024-01-14', type: 'expense' },
];

const alerts = [
  { id: 1, title: 'EMI Due Tomorrow', description: 'Home loan EMI of ₹25,000', type: 'warning', urgent: true },
  { id: 2, title: 'Budget Alert', description: 'Food spending 80% of budget', type: 'info', urgent: false },
  { id: 3, title: 'Investment Opportunity', description: 'ELSS tax saving funds', type: 'success', urgent: false },
];

const govSchemes = [
  { name: 'PPF (Public Provident Fund)', description: 'Tax-free returns up to ₹1.5L', interest: '7.1%' },
  { name: 'NSC (National Savings Certificate)', description: '5-year fixed deposit scheme', interest: '6.8%' },
  { name: 'SCSS (Senior Citizens Scheme)', description: 'For citizens above 60 years', interest: '8.2%' },
];

export default function Dashboard() {
  const [dateFilter, setDateFilter] = useState("this-month");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const totalBalance = 245000;
  const totalIncome = 85000;
  const totalSavings = 16000;
  const monthlyExpenses = 69000;

  return (
    <div className="p-6 space-y-6 bg-gradient-subtle min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your financial overview.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Select value={dateFilter} onValueChange={setDateFilter}>
            <SelectTrigger className="w-40">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="this-week">This Week</SelectItem>
              <SelectItem value="this-month">This Month</SelectItem>
              <SelectItem value="last-month">Last Month</SelectItem>
              <SelectItem value="this-year">This Year</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-40">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="food">Food & Dining</SelectItem>
              <SelectItem value="transport">Transportation</SelectItem>
              <SelectItem value="shopping">Shopping</SelectItem>
              <SelectItem value="bills">Bills & Utilities</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Balance</CardTitle>
            <IndianRupee className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">₹{totalBalance.toLocaleString('en-IN')}</div>
            <p className="text-xs text-success flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +2.5% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">₹{totalIncome.toLocaleString('en-IN')}</div>
            <p className="text-xs text-muted-foreground mt-1">
              From salary & other sources
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Expenses</CardTitle>
            <CreditCard className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">₹{monthlyExpenses.toLocaleString('en-IN')}</div>
            <p className="text-xs text-destructive flex items-center mt-1">
              <TrendingDown className="h-3 w-3 mr-1" />
              +8% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Savings</CardTitle>
            <PiggyBank className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">₹{totalSavings.toLocaleString('en-IN')}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {((totalSavings / totalIncome) * 100).toFixed(1)}% of income
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Income vs Expenses Chart */}
        <Card className="shadow-card-finance">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Income vs Expenses
            </CardTitle>
            <CardDescription>Monthly comparison over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, '']}
                />
                <Area 
                  type="monotone" 
                  dataKey="income" 
                  stackId="1" 
                  stroke="hsl(var(--success))" 
                  fill="hsl(var(--success))" 
                  fillOpacity={0.6}
                  name="Income"
                />
                <Area 
                  type="monotone" 
                  dataKey="expenses" 
                  stackId="2" 
                  stroke="hsl(var(--destructive))" 
                  fill="hsl(var(--destructive))" 
                  fillOpacity={0.6}
                  name="Expenses"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category-wise Spending */}
        <Card className="shadow-card-finance">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Category-wise Spending
            </CardTitle>
            <CardDescription>Expense breakdown for this month</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {categoryData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium">₹{item.value.toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions */}
        <Card className="shadow-card-finance">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                Recent Transactions
              </CardTitle>
              <Button variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex-1">
                  <p className="font-medium text-sm">{transaction.description}</p>
                  <p className="text-xs text-muted-foreground">{transaction.category} • {transaction.date}</p>
                </div>
                <div className={`font-semibold ${
                  transaction.type === 'income' ? 'text-success' : 'text-destructive'
                }`}>
                  {transaction.type === 'income' ? '+' : ''}₹{Math.abs(transaction.amount).toLocaleString('en-IN')}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card className="shadow-card-finance">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-warning" />
              Financial Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <AlertTriangle className={`h-4 w-4 mt-0.5 ${
                  alert.type === 'warning' ? 'text-warning' : 
                  alert.type === 'success' ? 'text-success' : 'text-primary'
                }`} />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-sm">{alert.title}</p>
                    {alert.urgent && <Badge variant="destructive" className="text-xs">Urgent</Badge>}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{alert.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Government Schemes */}
        <Card className="shadow-card-finance">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-secondary" />
              Recommended Schemes
            </CardTitle>
            <CardDescription>Government savings schemes for you</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {govSchemes.map((scheme, index) => (
              <div key={index} className="p-3 rounded-lg bg-gradient-subtle border border-secondary/20">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-sm">{scheme.name}</h4>
                  <Badge variant="secondary" className="text-xs">{scheme.interest}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">{scheme.description}</p>
              </div>
            ))}
            <Button variant="outline" className="w-full" size="sm">
              <Sparkles className="h-4 w-4 mr-1" />
              View All Schemes
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}