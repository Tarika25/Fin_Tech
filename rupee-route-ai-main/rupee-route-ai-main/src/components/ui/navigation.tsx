import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  CreditCard, 
  BarChart3, 
  Bell, 
  MessageCircle, 
  Award,
  LogOut,
  User
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: Home },
  { path: "/transactions", label: "Transactions", icon: CreditCard },
  { path: "/reports", label: "Reports", icon: BarChart3 },
  { path: "/alerts", label: "Alerts", icon: Bell },
  { path: "/chat", label: "AI Assistant", icon: MessageCircle },
  { path: "/schemes", label: "Gov Schemes", icon: Award },
];

interface NavigationProps {
  userEmail?: string;
  onLogout?: () => void;
}

export function Navigation({ userEmail, onLogout }: NavigationProps) {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="h-screen w-64 bg-card border-r border-border flex flex-col shadow-card-finance">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-finance flex items-center justify-center">
            <span className="text-white font-bold text-lg">₹</span>
          </div>
          <div>
            <h1 className="font-bold text-xl text-foreground">FinanceHub</h1>
            <p className="text-xs text-muted-foreground">Personal Finance Manager</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Button
                key={item.path}
                variant={isActive ? "default" : "ghost"}
                size="sm"
                className={cn(
                  "w-full justify-start gap-3 h-12 font-medium transition-smooth",
                  isActive && "bg-gradient-finance shadow-glow"
                )}
                onClick={() => navigate(item.path)}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Button>
            );
          })}
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <User className="h-4 w-4 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {userEmail || "User"}
            </p>
            <p className="text-xs text-muted-foreground">Premium Member</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onLogout}
            className="text-muted-foreground hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}