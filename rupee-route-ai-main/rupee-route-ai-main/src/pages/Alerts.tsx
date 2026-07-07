import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  AlertTriangle, Bell, CreditCard, Calendar, TrendingUp, 
  Settings, Plus, X, CheckCircle, Clock, DollarSign,
  Target, Zap, AlertCircle, Info
} from "lucide-react";
import { format, addDays, isAfter, isBefore } from "date-fns";

interface Alert {
  id: string;
  type: 'overdue' | 'emi' | 'overspending' | 'goal' | 'budget' | 'bill';
  title: string;
  description: string;
  amount?: number;
  dueDate?: Date;
  priority: 'high' | 'medium' | 'low';
  status: 'active' | 'resolved' | 'dismissed';
  category?: string;
  createdAt: Date;
}

interface AlertSetting {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  threshold?: number;
  frequency: 'daily' | 'weekly' | 'monthly';
}

const Alerts = () => {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      type: 'overdue',
      title: 'Overdue Credit Card Payment',
      description: 'HDFC Credit Card payment of ₹15,000 is 3 days overdue',
      amount: 15000,
      dueDate: new Date('2024-01-15'),
      priority: 'high',
      status: 'active',
      category: 'Bills & Utilities',
      createdAt: new Date('2024-01-16')
    },
    {
      id: '2',
      type: 'emi',
      title: 'Home Loan EMI Due Tomorrow',
      description: 'SBI Home Loan EMI of ₹35,000 is due tomorrow',
      amount: 35000,
      dueDate: new Date('2024-01-20'),
      priority: 'high',
      status: 'active',
      category: 'EMI',
      createdAt: new Date('2024-01-19')
    },
    {
      id: '3',
      type: 'overspending',
      title: 'Shopping Budget Exceeded',
      description: 'You have spent ₹18,000 against a budget of ₹15,000 this month',
      amount: 18000,
      priority: 'medium',
      status: 'active',
      category: 'Shopping',
      createdAt: new Date('2024-01-18')
    },
    {
      id: '4',
      type: 'bill',
      title: 'Electricity Bill Due Soon',
      description: 'Electricity bill of ₹3,200 is due in 2 days',
      amount: 3200,
      dueDate: new Date('2024-01-22'),
      priority: 'medium',
      status: 'active',
      category: 'Bills & Utilities',
      createdAt: new Date('2024-01-18')
    },
    {
      id: '5',
      type: 'goal',
      title: 'Emergency Fund Goal Progress',
      description: 'You are 70% towards your emergency fund goal of ₹5,00,000',
      amount: 350000,
      priority: 'low',
      status: 'active',
      category: 'Savings',
      createdAt: new Date('2024-01-17')
    }
  ]);

  const [alertSettings, setAlertSettings] = useState<AlertSetting[]>([
    {
      id: '1',
      name: 'Overdue Payments',
      description: 'Alert when payments are overdue',
      enabled: true,
      frequency: 'daily'
    },
    {
      id: '2',
      name: 'Upcoming EMIs',
      description: 'Remind about upcoming EMI payments',
      enabled: true,
      frequency: 'daily'
    },
    {
      id: '3',
      name: 'Budget Overspending',
      description: 'Alert when spending exceeds budget',
      enabled: true,
      threshold: 90,
      frequency: 'weekly'
    },
    {
      id: '4',
      name: 'Bill Reminders',
      description: 'Remind about upcoming bill payments',
      enabled: true,
      frequency: 'daily'
    },
    {
      id: '5',
      name: 'Goal Progress Updates',
      description: 'Update on financial goal progress',
      enabled: false,
      frequency: 'monthly'
    },
    {
      id: '6',
      name: 'Investment Opportunities',
      description: 'Alert about potential investment opportunities',
      enabled: true,
      frequency: 'weekly'
    }
  ]);

  const [isNewAlertDialogOpen, setIsNewAlertDialogOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState('active');

  const activeAlerts = alerts.filter(alert => alert.status === 'active');
  const resolvedAlerts = alerts.filter(alert => alert.status === 'resolved');
  const dismissedAlerts = alerts.filter(alert => alert.status === 'dismissed');

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'overdue': return <AlertTriangle className="h-4 w-4" />;
      case 'emi': return <CreditCard className="h-4 w-4" />;
      case 'overspending': return <TrendingUp className="h-4 w-4" />;
      case 'bill': return <Calendar className="h-4 w-4" />;
      case 'goal': return <Target className="h-4 w-4" />;
      case 'budget': return <DollarSign className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  const markAsResolved = (alertId: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, status: 'resolved' } : alert
    ));
  };

  const dismissAlert = (alertId: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, status: 'dismissed' } : alert
    ));
  };

  const toggleAlertSetting = (settingId: string) => {
    setAlertSettings(alertSettings.map(setting =>
      setting.id === settingId ? { ...setting, enabled: !setting.enabled } : setting
    ));
  };

  const upcomingPayments = [
    { name: 'Home Loan EMI', amount: 35000, dueDate: new Date('2024-01-20'), type: 'EMI' },
    { name: 'Car Loan EMI', amount: 18000, dueDate: new Date('2024-01-22'), type: 'EMI' },
    { name: 'Electricity Bill', amount: 3200, dueDate: new Date('2024-01-22'), type: 'Bill' },
    { name: 'Internet Bill', amount: 1500, dueDate: new Date('2024-01-25'), type: 'Bill' },
    { name: 'Mobile Bill', amount: 800, dueDate: new Date('2024-01-28'), type: 'Bill' },
  ];

  return (
    <div className="p-6 space-y-6 bg-gradient-subtle min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Financial Alerts</h1>
          <p className="text-muted-foreground">Stay on top of your financial commitments</p>
        </div>
        
        <div className="flex gap-3">
          <Dialog open={isNewAlertDialogOpen} onOpenChange={setIsNewAlertDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Create Alert
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Custom Alert</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="alert-type">Alert Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select alert type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bill">Bill Reminder</SelectItem>
                      <SelectItem value="budget">Budget Alert</SelectItem>
                      <SelectItem value="goal">Goal Reminder</SelectItem>
                      <SelectItem value="investment">Investment Alert</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="alert-title">Title</Label>
                  <Input id="alert-title" placeholder="Enter alert title" />
                </div>
                <div>
                  <Label htmlFor="alert-description">Description</Label>
                  <Input id="alert-description" placeholder="Enter alert description" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="alert-amount">Amount (₹)</Label>
                    <Input id="alert-amount" type="number" placeholder="0" />
                  </div>
                  <div>
                    <Label htmlFor="alert-priority">Priority</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button className="w-full bg-gradient-primary text-white">
                  Create Alert
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          
          <Button variant="outline" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </Button>
        </div>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Alerts</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{activeAlerts.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {activeAlerts.filter(a => a.priority === 'high').length} high priority
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Overdue Payments</CardTitle>
            <AlertTriangle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">
              {activeAlerts.filter(a => a.type === 'overdue').length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Require immediate attention
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Due This Week</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {upcomingPayments.filter(p => isBefore(p.dueDate, addDays(new Date(), 7))).length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Upcoming payments
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Budget Alerts</CardTitle>
            <TrendingUp className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">
              {activeAlerts.filter(a => a.type === 'overspending').length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Categories over budget
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full max-w-xl grid-cols-4">
          <TabsTrigger value="active">Active ({activeAlerts.length})</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="resolved">Resolved</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-6">
          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle>Active Alerts</CardTitle>
              <CardDescription>
                Alerts requiring your attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                <div className="space-y-4">
                  {activeAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-start gap-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className={`p-2 rounded-full ${alert.priority === 'high' ? 'bg-destructive/20 text-destructive' : 
                        alert.priority === 'medium' ? 'bg-warning/20 text-warning' : 'bg-muted text-muted-foreground'}`}>
                        {getAlertIcon(alert.type)}
                      </div>
                      
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold text-foreground">{alert.title}</h4>
                            <p className="text-sm text-muted-foreground">{alert.description}</p>
                          </div>
                          <Badge variant={getPriorityColor(alert.priority)}>
                            {alert.priority}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            {alert.amount && (
                              <span className="font-medium">₹{alert.amount.toLocaleString('en-IN')}</span>
                            )}
                            {alert.dueDate && (
                              <span>Due: {format(alert.dueDate, 'dd MMM yyyy')}</span>
                            )}
                            <span>Created: {format(alert.createdAt, 'dd MMM yyyy')}</span>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => dismissAlert(alert.id)}>
                              <X className="h-3 w-3 mr-1" />
                              Dismiss
                            </Button>
                            <Button size="sm" onClick={() => markAsResolved(alert.id)}>
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Resolve
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {activeAlerts.length === 0 && (
                    <div className="text-center py-12">
                      <CheckCircle className="h-12 w-12 text-success mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-foreground mb-2">All caught up!</h3>
                      <p className="text-muted-foreground">No active alerts at the moment.</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-6">
          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle>Upcoming Payments & EMIs</CardTitle>
              <CardDescription>Stay ahead of your financial commitments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingPayments.map((payment, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/20 text-primary rounded-full">
                        {payment.type === 'EMI' ? <CreditCard className="h-4 w-4" /> : <Calendar className="h-4 w-4" />}
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{payment.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          Due: {format(payment.dueDate, 'dd MMM yyyy')} 
                          ({Math.ceil((payment.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days)
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-semibold text-foreground">₹{payment.amount.toLocaleString('en-IN')}</div>
                      <Badge variant="outline">{payment.type}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle>Payment Summary</CardTitle>
              <CardDescription>This month's payment obligations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">₹58,500</div>
                  <div className="text-sm text-muted-foreground">Total EMIs</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">₹5,500</div>
                  <div className="text-sm text-muted-foreground">Total Bills</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">₹64,000</div>
                  <div className="text-sm text-muted-foreground">Total Due</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resolved" className="space-y-6">
          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle>Resolved Alerts</CardTitle>
              <CardDescription>Previously active alerts that have been resolved</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="space-y-4">
                  {resolvedAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-start gap-4 p-4 border border-border rounded-lg opacity-60">
                      <div className="p-2 bg-success/20 text-success rounded-full">
                        <CheckCircle className="h-4 w-4" />
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{alert.title}</h4>
                        <p className="text-sm text-muted-foreground">{alert.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                          {alert.amount && (
                            <span>₹{alert.amount.toLocaleString('en-IN')}</span>
                          )}
                          <span>Resolved</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {resolvedAlerts.length === 0 && (
                    <div className="text-center py-8">
                      <Info className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">No resolved alerts yet.</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle>Alert Settings</CardTitle>
              <CardDescription>Configure your alert preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {alertSettings.map((setting) => (
                  <div key={setting.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Switch
                          checked={setting.enabled}
                          onCheckedChange={() => toggleAlertSetting(setting.id)}
                        />
                        <Label className="font-semibold text-foreground">{setting.name}</Label>
                      </div>
                      <p className="text-sm text-muted-foreground ml-8">{setting.description}</p>
                      <div className="flex items-center gap-4 ml-8 mt-2">
                        <Badge variant="outline">{setting.frequency}</Badge>
                        {setting.threshold && (
                          <span className="text-xs text-muted-foreground">
                            Threshold: {setting.threshold}%
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <Button variant="ghost" size="sm">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose how you want to receive alerts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="font-medium">Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive alerts via email</p>
                </div>
                <Switch defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label className="font-medium">SMS Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive critical alerts via SMS</p>
                </div>
                <Switch defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label className="font-medium">Push Notifications</Label>
                  <p className="text-sm text-muted-foreground">Browser push notifications</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Alerts;