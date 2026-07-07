import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Bot, Send, Mic, MicOff, User, TrendingUp, PieChart, 
  Target, CreditCard, IndianRupee, Lightbulb, BookOpen,
  Calculator, AlertCircle, CheckCircle, Clock, Zap
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type?: 'text' | 'suggestion' | 'chart' | 'analysis';
}

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: any;
  action: string;
}

const AIAssistant = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hello! I'm your AI Financial Assistant. I can help you analyze your spending, track your goals, suggest savings opportunities, and answer any financial questions. How can I assist you today?",
      sender: 'ai',
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickActions: QuickAction[] = [
    {
      id: '1',
      title: 'Spending Analysis',
      description: 'Analyze my spending patterns',
      icon: PieChart,
      action: 'Show my spending analysis for this month'
    },
    {
      id: '2',
      title: 'Savings Suggestions',
      description: 'Get personalized savings tips',
      icon: Target,
      action: 'Give me savings suggestions based on my spending'
    },
    {
      id: '3',
      title: 'Budget Review',
      description: 'Review my current budget',
      icon: Calculator,
      action: 'Review my budget and suggest improvements'
    },
    {
      id: '4',
      title: 'Investment Advice',
      description: 'Get investment recommendations',
      icon: TrendingUp,
      action: 'Suggest investment options for my risk profile'
    },
    {
      id: '5',
      title: 'Bill Reminders',
      description: 'Check upcoming bills',
      icon: AlertCircle,
      action: 'Show my upcoming bills and EMIs'
    },
    {
      id: '6',
      title: 'Financial Goals',
      description: 'Track goal progress',
      icon: CheckCircle,
      action: 'How am I progressing towards my financial goals?'
    }
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (message?: string) => {
    const messageText = message || inputMessage.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: messageText,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(messageText);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    
    let response = "";
    let type: 'text' | 'suggestion' | 'analysis' = 'text';

    if (lowerMessage.includes('spending') || lowerMessage.includes('expense')) {
      response = `Based on your spending patterns, I've analyzed your expenses for this month:

• **Food & Dining**: ₹25,000 (28% of total spending)
• **Transportation**: ₹15,000 (17% of total spending)  
• **Shopping**: ₹18,000 (20% of total spending)
• **Bills & Utilities**: ₹12,000 (13% of total spending)

**Key Insights:**
- Your food expenses are 18% higher than the recommended 20% of income
- Shopping budget exceeded by ₹3,000 this month
- You're doing well with utility costs - 8% below average

**Recommendations:**
1. Consider meal planning to reduce food costs by 10-15%
2. Set a stricter shopping budget with alerts at 80% usage
3. Look into bulk buying for household essentials`;
      type = 'analysis';
    } else if (lowerMessage.includes('savings') || lowerMessage.includes('save')) {
      response = `Here are personalized savings suggestions based on your financial profile:

**Immediate Opportunities (₹8,000/month):**
• Reduce dining out frequency from 12 to 8 times/month: ₹3,000
• Optimize subscription services (cancel unused): ₹1,200
• Use cashback credit cards for shopping: ₹1,500
• Switch to energy-efficient appliances: ₹2,300

**Investment Suggestions:**
• Increase SIP by ₹5,000/month in diversified mutual funds
• Start PPF contribution for tax benefits (₹12,500/month max)
• Consider ELSS funds for Section 80C deductions

**Government Schemes:**
• Sukanya Samriddhi (if applicable) - 7.6% interest
• NSC for 5-year lock-in period - 6.8% interest

Would you like me to create a detailed savings plan?`;
      type = 'suggestion';
    } else if (lowerMessage.includes('budget')) {
      response = `**Budget Review for January 2024:**

**Income**: ₹87,000 ✅
**Allocated Budget**: ₹82,000
**Actual Spending**: ₹88,000 ⚠️

**Category Performance:**
• Housing (30%): ₹26,100 - On track ✅
• Food (20%): ₹25,000 - 25% over budget ⚠️
• Transportation (15%): ₹15,000 - On track ✅
• Shopping (10%): ₹18,000 - 80% over budget ❌
• Savings (20%): ₹15,000 - 15% under target ⚠️

**Recommendations:**
1. **Immediate**: Reduce shopping by ₹8,000 this month
2. **Food Budget**: Try meal prep to save ₹3,000-5,000
3. **Savings Goal**: Automate transfers to savings account
4. **Next Month**: Set up spending alerts at 80% of each category

Overall Score: 6.5/10 - Good control, room for improvement in discretionary spending.`;
      type = 'analysis';
    } else if (lowerMessage.includes('investment')) {
      response = `**Investment Recommendations Based on Your Profile:**

**Risk Profile**: Moderate (Based on age 28-35, stable income)
**Investment Horizon**: Long-term (20+ years)

**Recommended Portfolio Allocation:**
• **Equity (60%)**: ₹18,000/month
  - Large Cap Funds: ₹8,000
  - Mid/Small Cap Funds: ₹6,000
  - International Funds: ₹4,000

• **Debt (30%)**: ₹9,000/month
  - PPF: ₹8,000 (Tax benefit + 7.1% returns)
  - Corporate Bonds: ₹1,000

• **Gold (10%)**: ₹3,000/month
  - Gold ETF or Digital Gold

**Tax-Saving Options (80C):**
• ELSS Mutual Funds: ₹12,500/month
• PPF: ₹8,000/month
• Life Insurance: ₹2,000/month

**Top Fund Recommendations:**
1. Axis Bluechip Fund (Large Cap)
2. Parag Parikh Flexi Cap Fund
3. Mirae Asset Emerging Bluechip Fund

Start with ₹30,000/month total investment. Increase by 10% annually.`;
      type = 'suggestion';
    } else if (lowerMessage.includes('bill') || lowerMessage.includes('emi')) {
      response = `**Upcoming Bills & EMIs (Next 30 Days):**

**High Priority (Due within 7 days):**
• Home Loan EMI: ₹35,000 - Due Jan 20 🔴
• Car Loan EMI: ₹18,000 - Due Jan 22 🔴
• Credit Card Payment: ₹15,000 - **OVERDUE** ⚠️

**Medium Priority (Due within 15 days):**
• Electricity Bill: ₹3,200 - Due Jan 22
• Internet Bill: ₹1,500 - Due Jan 25
• Mobile Bill: ₹800 - Due Jan 28

**Auto-Pay Suggestions:**
Set up auto-debit for recurring bills to avoid late fees. You could save ₹500-1,000/month in penalty charges.

**Total Upcoming**: ₹73,500

Would you like me to set up payment reminders or help you optimize these payments?`;
      type = 'analysis';
    } else if (lowerMessage.includes('goal')) {
      response = `**Financial Goals Progress Update:**

**Emergency Fund** 🎯
• Target: ₹5,00,000
• Current: ₹3,50,000 (70% complete)
• Monthly Contribution: ₹15,000
• Expected Completion: June 2024

**House Down Payment** 🏠
• Target: ₹20,00,000
• Current: ₹8,00,000 (40% complete)
• Monthly Contribution: ₹25,000
• Expected Completion: March 2026

**Retirement Fund** 👴
• Target: ₹50,00,000 (by age 60)
• Current: ₹12,00,000 (24% complete)
• Monthly SIP: ₹8,000
• On track for target ✅

**Vacation Fund** ✈️
• Target: ₹1,00,000
• Current: ₹45,000 (45% complete)
• Target Date: December 2024

**Overall Progress**: Excellent! You're ahead of schedule on most goals. Consider increasing retirement contributions by ₹2,000/month for early retirement possibility.`;
      type = 'analysis';
    } else {
      response = `I understand you're asking about "${userMessage}". I can help you with various financial topics:

• **Expense Tracking & Analysis**
• **Budget Planning & Optimization**  
• **Investment Recommendations**
• **Savings Strategies**
• **Bill & EMI Management**
• **Financial Goal Planning**
• **Tax Planning & Optimization**
• **Government Scheme Recommendations**

Could you please be more specific about what you'd like to know? For example:
- "Analyze my spending for this month"
- "Suggest ways to save more money"
- "Help me plan my investments"
- "Show my upcoming bills"

What would you like to explore?`;
    }

    return {
      id: Date.now().toString(),
      content: response,
      sender: 'ai',
      timestamp: new Date(),
      type
    };
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleListening = () => {
    setIsListening(!isListening);
    // Implement speech recognition here
  };

  return (
    <div className="p-6 space-y-6 bg-gradient-subtle min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <Bot className="h-8 w-8 text-primary" />
            AI Financial Assistant
          </h1>
          <p className="text-muted-foreground">Your intelligent financial advisor powered by AI</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="flex items-center gap-1">
            <Zap className="h-3 w-3" />
            AI Powered
          </Badge>
          <Badge variant="outline">
            <Clock className="h-3 w-3 mr-1" />
            24/7 Available
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Quick Actions Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                Quick Actions
              </CardTitle>
              <CardDescription>Common financial queries</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActions.map((action) => (
                <Button
                  key={action.id}
                  variant="ghost"
                  className="w-full h-auto p-3 flex flex-col items-start text-left hover:bg-primary/10"
                  onClick={() => handleSendMessage(action.action)}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <action.icon className="h-4 w-4 text-primary" />
                    <span className="font-medium text-sm">{action.title}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{action.description}</span>
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Financial Tips
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="p-3 bg-primary/10 rounded-lg">
                <div className="font-medium text-primary mb-1">💡 Today's Tip</div>
                <p className="text-muted-foreground">Track your daily expenses for 30 days to identify spending patterns and opportunities to save.</p>
              </div>
              
              <div className="p-3 bg-success/10 rounded-lg">
                <div className="font-medium text-success mb-1">🎯 Goal Reminder</div>
                <p className="text-muted-foreground">You're 70% towards your emergency fund goal. Keep up the great work!</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Interface */}
        <div className="lg:col-span-3">
          <Card className="shadow-card-finance h-[700px] flex flex-col">
            <CardHeader className="border-b border-border">
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-primary" />
                Financial Chat Assistant
              </CardTitle>
              <CardDescription>
                Ask me anything about your finances, investments, budgets, or savings
              </CardDescription>
            </CardHeader>
            
            <CardContent className="flex-1 flex flex-col p-0">
              {/* Messages Area */}
              <ScrollArea className="flex-1 p-6">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {message.sender === 'ai' && (
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            <Bot className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      
                      <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : ''}`}>
                        <div
                          className={`rounded-lg p-4 ${
                            message.sender === 'user'
                              ? 'bg-primary text-primary-foreground ml-4'
                              : message.type === 'analysis'
                              ? 'bg-accent/20 border border-accent/30'
                              : message.type === 'suggestion'
                              ? 'bg-success/20 border border-success/30'
                              : 'bg-muted'
                          }`}
                        >
                          <div className="text-sm whitespace-pre-wrap">{message.content}</div>
                        </div>
                        <div className="text-xs text-muted-foreground mt-1 px-1">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                      
                      {message.sender === 'user' && (
                        <Avatar className="w-8 h-8 order-3">
                          <AvatarFallback className="bg-secondary">
                            <User className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex gap-3 justify-start">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          <Bot className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-muted rounded-lg p-4">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"></div>
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse delay-75"></div>
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse delay-150"></div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>
              
              {/* Input Area */}
              <div className="border-t border-border p-4">
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <Input
                      placeholder="Ask me about your finances, budgets, investments..."
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="pr-12"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`absolute right-1 top-1/2 transform -translate-y-1/2 ${
                        isListening ? 'text-destructive' : 'text-muted-foreground'
                      }`}
                      onClick={toggleListening}
                    >
                      {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                    </Button>
                  </div>
                  <Button 
                    onClick={() => handleSendMessage()}
                    disabled={!inputMessage.trim() || isTyping}
                    className="bg-gradient-primary text-white shadow-finance hover:shadow-finance-hover transition-smooth"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="text-xs text-muted-foreground mt-2">
                  Press Enter to send • Try asking: "Analyze my spending", "Suggest savings tips", "Show my budget"
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;