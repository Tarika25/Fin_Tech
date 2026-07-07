import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff, IndianRupee, TrendingUp, Shield, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LoginProps {
  onLogin: (email: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    // Simple validation for demo
    if (password.length < 6) {
      toast({
        title: "Invalid Password",
        description: "Password must be at least 6 characters",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Welcome to FinanceHub!",
      description: `Successfully ${isLogin ? 'logged in' : 'registered'}`,
    });

    onLogin(email);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex">
      {/* Left Panel - Hero */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-finance p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative z-10 flex flex-col justify-center max-w-md">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <IndianRupee className="h-6 w-6" />
              </div>
              <span className="text-2xl font-bold">FinanceHub</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">
              Take Control of Your Financial Future
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Smart budgeting, intelligent insights, and AI-powered financial guidance - all in one place.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <TrendingUp className="h-8 w-8 text-secondary" />
              <div>
                <h3 className="font-semibold">Smart Analytics</h3>
                <p className="text-white/80">Track spending patterns and get actionable insights</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Shield className="h-8 w-8 text-secondary" />
              <div>
                <h3 className="font-semibold">Bank-Level Security</h3>
                <p className="text-white/80">Your financial data is encrypted and secure</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Sparkles className="h-8 w-8 text-secondary" />
              <div>
                <h3 className="font-semibold">AI-Powered Advice</h3>
                <p className="text-white/80">Get personalized recommendations and coaching</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <Card className="w-full max-w-md shadow-finance">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-finance flex items-center justify-center mb-4">
              <IndianRupee className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold">
              {isLogin ? "Welcome Back" : "Create Account"}
            </CardTitle>
            <CardDescription>
              {isLogin 
                ? "Sign in to your FinanceHub account" 
                : "Start your financial journey today"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 pr-12"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <Button type="submit" className="w-full h-12 bg-gradient-finance hover:shadow-glow transition-smooth">
                {isLogin ? "Sign In" : "Create Account"}
              </Button>

              <div className="text-center">
                <Button
                  type="button"
                  variant="link"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-primary hover:text-primary-dark"
                >
                  {isLogin 
                    ? "Don't have an account? Sign up" 
                    : "Already have an account? Sign in"
                  }
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}