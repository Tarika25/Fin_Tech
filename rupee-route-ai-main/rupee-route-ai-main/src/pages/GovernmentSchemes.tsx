import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import { 
  Building2, Banknote, Shield, TrendingUp, Calculator, 
  Search, Filter, ExternalLink, Star, Clock, Users,
  CheckCircle, AlertCircle, IndianRupee, Calendar,
  Award, Target, Briefcase, Home, GraduationCap
} from "lucide-react";

interface Scheme {
  id: string;
  name: string;
  provider: string;
  type: 'savings' | 'investment' | 'insurance' | 'pension' | 'loan' | 'tax';
  description: string;
  interestRate: number;
  minAmount: number;
  maxAmount: number;
  tenure: string;
  taxBenefit: boolean;
  eligibility: string[];
  features: string[];
  documents: string[];
  category: string;
  rating: number;
  popularity: number;
  launched?: Date;
  isNew?: boolean;
  isRecommended?: boolean;
}

const GovernmentSchemes = () => {
  const [schemes] = useState<Scheme[]>([
    {
      id: '1',
      name: 'Public Provident Fund (PPF)',
      provider: 'Government of India',
      type: 'savings',
      description: 'Long-term savings scheme with tax benefits and compounding returns. 15-year lock-in period with option to extend.',
      interestRate: 7.1,
      minAmount: 500,
      maxAmount: 150000,
      tenure: '15 years',
      taxBenefit: true,
      eligibility: ['Indian citizen', 'One account per person', 'Age: No limit'],
      features: ['EEE tax benefit', 'Loan facility after 6 years', 'Partial withdrawal after 7 years', 'No TDS'],
      documents: ['PAN Card', 'Aadhaar Card', 'Address Proof', 'Passport size photos'],
      category: 'Retirement Planning',
      rating: 4.8,
      popularity: 95,
      isRecommended: true
    },
    {
      id: '2',
      name: 'Sukanya Samriddhi Yojana',
      provider: 'Government of India',
      type: 'savings',
      description: 'Savings scheme for girl child education and marriage expenses. Attractive interest rates with tax benefits.',
      interestRate: 7.6,
      minAmount: 250,
      maxAmount: 150000,
      tenure: '21 years',
      taxBenefit: true,
      eligibility: ['Girl child below 10 years', 'Maximum 2 accounts per family', 'Indian resident'],
      features: ['Highest interest rate', 'EEE tax benefit', 'Partial withdrawal for education', 'Transferable anywhere in India'],
      documents: ['Girl child birth certificate', 'Guardian PAN', 'Aadhaar of guardian and child', 'Address proof'],
      category: 'Child Education',
      rating: 4.9,
      popularity: 88,
      isRecommended: true
    },
    {
      id: '3',
      name: 'National Savings Certificate (NSC)',
      provider: 'India Post',
      type: 'investment',
      description: '5-year fixed deposit scheme with guaranteed returns and tax benefits under Section 80C.',
      interestRate: 6.8,
      minAmount: 1000,
      maxAmount: 0, // No maximum limit
      tenure: '5 years',
      taxBenefit: true,
      eligibility: ['Indian citizen', 'HUF allowed', 'Age: No limit'],
      features: ['Fixed returns', '80C tax deduction', 'Can be used as collateral', 'Auto-renewal option'],
      documents: ['PAN Card', 'Aadhaar Card', 'Address Proof', 'Passport photos'],
      category: 'Fixed Income',
      rating: 4.3,
      popularity: 72
    },
    {
      id: '4',
      name: 'Atal Pension Yojana (APY)',
      provider: 'PFRDA',
      type: 'pension',
      description: 'Pension scheme providing guaranteed pension between ₹1,000 to ₹5,000 per month after 60 years.',
      interestRate: 8.0, // Expected returns
      minAmount: 1000,
      maxAmount: 5000,
      tenure: 'Until 60 years',
      taxBenefit: true,
      eligibility: ['Age: 18-40 years', 'Bank account holder', 'Indian citizen', 'Unorganized sector worker'],
      features: ['Guaranteed pension', 'Government co-contribution', 'Nomination facility', 'Spouse pension'],
      documents: ['Aadhaar Card', 'Bank account details', 'Mobile number'],
      category: 'Pension',
      rating: 4.2,
      popularity: 65
    },
    {
      id: '5',
      name: 'Pradhan Mantri Kisan Samman Nidhi',
      provider: 'Government of India',
      type: 'loan',
      description: 'Financial support scheme providing ₹6,000 per year to farmer families in three equal installments.',
      interestRate: 0,
      minAmount: 2000,
      maxAmount: 2000,
      tenure: 'Annual',
      taxBenefit: false,
      eligibility: ['Small & marginal farmer families', 'Land ownership records', 'Aadhaar linked bank account'],
      features: ['Direct cash transfer', 'Three installments per year', 'No interest', 'Quick processing'],
      documents: ['Land records', 'Aadhaar Card', 'Bank account details'],
      category: 'Agriculture',
      rating: 4.6,
      popularity: 82
    },
    {
      id: '6',
      name: 'ELSS Mutual Funds',
      provider: 'AMFI',
      type: 'investment',
      description: 'Equity Linked Savings Scheme with tax benefits and potential for higher returns through equity investments.',
      interestRate: 12.0, // Expected returns
      minAmount: 500,
      maxAmount: 150000,
      tenure: '3 years lock-in',
      taxBenefit: true,
      eligibility: ['Indian resident', 'Age: No limit', 'PAN mandatory'],
      features: ['80C tax deduction', 'Potentially high returns', 'SIP option', 'Professional fund management'],
      documents: ['PAN Card', 'Aadhaar Card', 'Bank details', 'KYC documents'],
      category: 'Wealth Creation',
      rating: 4.1,
      popularity: 78,
      isNew: true
    },
    {
      id: '7',
      name: 'Pradhan Mantri Suraksha Bima Yojana',
      provider: 'Government of India',
      type: 'insurance',
      description: 'Accident insurance scheme providing ₹2 lakh coverage for accidental death or disability.',
      interestRate: 0,
      minAmount: 20,
      maxAmount: 20,
      tenure: '1 year (renewable)',
      taxBenefit: false,
      eligibility: ['Age: 18-70 years', 'Bank account holder', 'Aadhaar linked'],
      features: ['Low premium', 'Accident death coverage', 'Disability coverage', 'Easy renewal'],
      documents: ['Aadhaar Card', 'Bank account details', 'Consent form'],
      category: 'Insurance',
      rating: 4.0,
      popularity: 71
    },
    {
      id: '8',
      name: 'Kisan Vikas Patra (KVP)',
      provider: 'India Post',
      type: 'savings',
      description: 'Savings certificate that doubles your investment in approximately 10 years and 4 months.',
      interestRate: 6.9,
      minAmount: 1000,
      maxAmount: 0,
      tenure: '124 months',
      taxBenefit: false,
      eligibility: ['Indian citizen', 'Single/Joint account', 'Age: No limit'],
      features: ['Money doubles', 'Transferable', 'Loan facility', 'Premature encashment after 2.5 years'],
      documents: ['PAN Card', 'Aadhaar Card', 'Address proof', 'Photos'],
      category: 'Long-term Savings',
      rating: 4.2,
      popularity: 58
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('rating');

  const filteredSchemes = schemes.filter(scheme => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         scheme.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         scheme.provider.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || scheme.type === filterType;
    const matchesCategory = filterCategory === 'all' || scheme.category === filterCategory;
    
    return matchesSearch && matchesType && matchesCategory;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'returns':
        return b.interestRate - a.interestRate;
      case 'popularity':
        return b.popularity - a.popularity;
      default:
        return 0;
    }
  });

  const categories = [...new Set(schemes.map(s => s.category))];
  const totalSchemes = schemes.length;
  const recommendedSchemes = schemes.filter(s => s.isRecommended).length;
  const newSchemes = schemes.filter(s => s.isNew).length;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'savings': return <Banknote className="h-4 w-4" />;
      case 'investment': return <TrendingUp className="h-4 w-4" />;
      case 'insurance': return <Shield className="h-4 w-4" />;
      case 'pension': return <Users className="h-4 w-4" />;
      case 'loan': return <Calculator className="h-4 w-4" />;
      case 'tax': return <Building2 className="h-4 w-4" />;
      default: return <Building2 className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'savings': return 'bg-success/20 text-success';
      case 'investment': return 'bg-primary/20 text-primary';
      case 'insurance': return 'bg-destructive/20 text-destructive';
      case 'pension': return 'bg-accent/20 text-accent';
      case 'loan': return 'bg-warning/20 text-warning';
      case 'tax': return 'bg-secondary/20 text-secondary-foreground';
      default: return 'bg-muted/20 text-muted-foreground';
    }
  };

  return (
    <div className="p-6 space-y-6 bg-gradient-subtle min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <Building2 className="h-8 w-8 text-primary" />
            Government Schemes
          </h1>
          <p className="text-muted-foreground">Discover and explore beneficial government financial schemes</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="flex items-center gap-1">
            <Star className="h-3 w-3" />
            {recommendedSchemes} Recommended
          </Badge>
          <Badge variant="outline">
            <Clock className="h-3 w-3 mr-1" />
            {newSchemes} New Schemes
          </Badge>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Schemes</CardTitle>
            <Building2 className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalSchemes}</div>
            <p className="text-xs text-muted-foreground mt-1">Available schemes</p>
          </CardContent>
        </Card>

        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Best Interest Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">
              {Math.max(...schemes.map(s => s.interestRate))}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">Sukanya Samriddhi</p>
          </CardContent>
        </Card>

        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tax Saving</CardTitle>
            <Shield className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">
              {schemes.filter(s => s.taxBenefit).length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Schemes with 80C benefits</p>
          </CardContent>
        </Card>

        <Card className="shadow-card-finance hover:shadow-finance transition-smooth">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Recommended</CardTitle>
            <Award className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{recommendedSchemes}</div>
            <p className="text-xs text-muted-foreground mt-1">Top picks for you</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="browse" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="browse">Browse Schemes</TabsTrigger>
          <TabsTrigger value="compare">Compare</TabsTrigger>
          <TabsTrigger value="applied">My Applications</TabsTrigger>
        </TabsList>

        <TabsContent value="browse" className="space-y-6">
          {/* Filters */}
          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters & Search
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search schemes..."
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>

                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="savings">Savings</SelectItem>
                    <SelectItem value="investment">Investment</SelectItem>
                    <SelectItem value="insurance">Insurance</SelectItem>
                    <SelectItem value="pension">Pension</SelectItem>
                    <SelectItem value="loan">Loan</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sort By" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="returns">Best Returns</SelectItem>
                    <SelectItem value="popularity">Most Popular</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Schemes Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSchemes.map((scheme) => (
              <Card key={scheme.id} className="shadow-card-finance hover:shadow-finance transition-smooth">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-lg">{scheme.name}</CardTitle>
                        {scheme.isRecommended && (
                          <Badge variant="default" className="text-xs">
                            <Star className="h-3 w-3 mr-1" />
                            Recommended
                          </Badge>
                        )}
                        {scheme.isNew && (
                          <Badge variant="secondary" className="text-xs">New</Badge>
                        )}
                      </div>
                      <CardDescription className="text-sm">{scheme.provider}</CardDescription>
                    </div>
                    
                    <div className="flex flex-col items-end gap-2">
                      <div className={`px-2 py-1 rounded-full text-xs flex items-center gap-1 ${getTypeColor(scheme.type)}`}>
                        {getTypeIcon(scheme.type)}
                        {scheme.type.charAt(0).toUpperCase() + scheme.type.slice(1)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-yellow-500" />
                        <span className="text-sm font-medium">{scheme.rating}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{scheme.description}</p>
                  
                  {/* Key Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-muted-foreground">Interest Rate</div>
                      <div className="font-semibold text-primary">
                        {scheme.interestRate > 0 ? `${scheme.interestRate}% p.a.` : 'No Interest'}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Tenure</div>
                      <div className="font-semibold">{scheme.tenure}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Min Amount</div>
                      <div className="font-semibold">₹{scheme.minAmount.toLocaleString('en-IN')}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Max Amount</div>
                      <div className="font-semibold">
                        {scheme.maxAmount === 0 ? 'No Limit' : `₹${scheme.maxAmount.toLocaleString('en-IN')}`}
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <div className="text-xs text-muted-foreground mb-2">Key Features</div>
                    <div className="flex flex-wrap gap-1">
                      {scheme.features.slice(0, 3).map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                      {scheme.features.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{scheme.features.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Tax Benefit */}
                  {scheme.taxBenefit && (
                    <div className="flex items-center gap-2 p-2 bg-success/10 rounded-lg">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span className="text-sm text-success font-medium">Tax benefits under Section 80C</span>
                    </div>
                  )}

                  {/* Popularity */}
                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Popularity</span>
                      <span>{scheme.popularity}%</span>
                    </div>
                    <Progress value={scheme.popularity} className="h-2" />
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button className="flex-1 bg-gradient-primary text-white">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Apply Now
                    </Button>
                    <Button variant="outline" className="flex-1">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredSchemes.length === 0 && (
            <Card className="shadow-card-finance">
              <CardContent className="text-center py-12">
                <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No schemes found</h3>
                <p className="text-muted-foreground">Try adjusting your filters or search criteria.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="compare" className="space-y-6">
          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle>Scheme Comparison</CardTitle>
              <CardDescription>Compare multiple schemes side by side</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Calculator className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Coming Soon</h3>
                <p className="text-muted-foreground">Compare schemes feature will be available soon.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="applied" className="space-y-6">
          <Card className="shadow-card-finance">
            <CardHeader>
              <CardTitle>My Applications</CardTitle>
              <CardDescription>Track your scheme applications and investments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 border border-border rounded-lg">
                  <div className="p-2 bg-success/20 text-success rounded-full">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">PPF Account</h4>
                    <p className="text-sm text-muted-foreground">Active since March 2023</p>
                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <span>Balance: ₹45,000</span>
                      <span>This Year Contribution: ₹12,000</span>
                    </div>
                  </div>
                  <Badge variant="default">Active</Badge>
                </div>

                <div className="flex items-start gap-4 p-4 border border-border rounded-lg">
                  <div className="p-2 bg-warning/20 text-warning rounded-full">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">NSC Certificate</h4>
                    <p className="text-sm text-muted-foreground">Applied on January 15, 2024</p>
                    <div className="text-sm mt-2">Amount: ₹50,000</div>
                  </div>
                  <Badge variant="secondary">Processing</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default GovernmentSchemes;