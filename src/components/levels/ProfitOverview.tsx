import React from 'react';
import { TrendingUp, IndianRupee, Calculator, ArrowRight, Sparkles, CheckCircle2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedCounter from '@/components/AnimatedCounter';

interface ProfitOverviewProps {
  onContinue: () => void;
}

const costData = [
  { item: 'Cloud Hosting (Backend + API)', amount: 2500, note: 'Node.js server, APIs' },
  { item: 'PostgreSQL Database', amount: 1200, note: 'Managed Postgres (AWS/RDS/Supabase)' },
  { item: 'AI Chatbot – INNOVA', amount: 1500, note: 'Query handling, job suggestions' },
  { item: 'Notification Services', amount: 300, note: 'Email only (SMTP)' },
  { item: 'Payment Gateway Charges', amount: 1000, note: 'Invoices, payouts' },
  { item: 'Maintenance & Monitoring', amount: 800, note: 'Logs, uptime' },
  { item: 'Contingency', amount: 1000, note: 'Unexpected usage' },
];

const revenueData = [
  { source: 'Agent Subscriptions', monthly: 250000, yearly: 3000000 },
  { source: 'Transaction Commission (2%)', monthly: 150000, yearly: 1800000 },
  { source: 'Contractor Premium Access', monthly: 96000, yearly: 1152000 },
];

const ProfitOverview: React.FC<ProfitOverviewProps> = ({ onContinue }) => {
  const totalMonthlyCost = 8300;
  const totalYearlyCost = 99600;
  const totalMonthlyRevenue = 496000;
  const totalYearlyRevenue = 5952000;
  const yearlyProfit = totalYearlyRevenue - totalYearlyCost;
  const profitMargin = ((yearlyProfit / totalYearlyRevenue) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid-animated opacity-30" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-profit/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[80px]" />
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-profit/10 border border-profit/30 mb-4">
            <Sparkles className="w-4 h-4 text-profit" />
            <span className="text-sm font-semibold text-profit uppercase tracking-wider">Profit First Platform</span>
          </div>
          <h1 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Low-Cost, <span className="text-gradient-profit">High-Profit</span> Execution
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A lean SaaS model generating sustainable profits from Day 1 / 100 AGENTS ONLY FOR DEMO
          </p>
        </div>

        {/* Main Stats Row - COST → REVENUE → PROFIT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* COST */}
          <div className="game-card p-6 animate-fade-in-up stagger-1 opacity-0">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-destructive/20 flex items-center justify-center">
                <Calculator className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <h3 className="font-orbitron text-sm text-muted-foreground uppercase tracking-wider">Total Cost</h3>
                <p className="text-xs text-muted-foreground">Monthly Operating</p>
              </div>
            </div>
            <div className="mb-4">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl md:text-4xl font-orbitron font-bold text-foreground">
                  <AnimatedCounter end={8300} prefix="₹" />
                </span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                Yearly: <span className="text-foreground font-semibold">₹99,600</span>
                <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-success/20 text-success">Under ₹1 Lakh</span>
              </div>
            </div>
            <div className="space-y-2">
              {costData.slice(0, 4).map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{item.item}</span>
                  <span className="text-foreground font-medium">₹{item.amount.toLocaleString('en-IN')}</span>
                </div>
              ))}
              <div className="text-xs text-muted-foreground text-right">+ 3 more items</div>
            </div>
          </div>

          {/* REVENUE */}
          <div className="game-card game-card-success p-6 animate-fade-in-up stagger-2 opacity-0">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
                <IndianRupee className="w-6 h-6 text-success" />
              </div>
              <div>
                <h3 className="font-orbitron text-sm text-muted-foreground uppercase tracking-wider">Total Revenue</h3>
                <p className="text-xs text-muted-foreground">Multiple Streams</p>
              </div>
            </div>
            <div className="mb-4">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl md:text-4xl font-orbitron font-bold text-success neon-text-success">
                  <AnimatedCounter end={496000} prefix="₹" />
                </span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                Yearly: <span className="text-success font-semibold">₹59.52 Lakhs</span>
              </div>
            </div>
            <div className="space-y-3">
              {revenueData.map((item, i) => (
                <div key={i} className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">{item.source}</span>
                  <span className="text-success font-medium">₹{(item.monthly / 1000).toFixed(0)}K</span>
                </div>
              ))}
            </div>
          </div>

          {/* PROFIT - Hero Card */}
          <div className="game-card game-card-profit p-6 animate-fade-in-up stagger-3 opacity-0 relative overflow-visible">
            <div className="absolute -top-3 -right-3 px-4 py-1.5 rounded-full bg-gradient-profit text-profit-foreground text-xs font-bold uppercase tracking-wider shadow-lg animate-pulse-slow">
              Profitable from Day 1
            </div>
            
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-profit/20 flex items-center justify-center pulse-glow-profit">
                <TrendingUp className="w-6 h-6 text-profit" />
              </div>
              <div>
                <h3 className="font-orbitron text-sm text-muted-foreground uppercase tracking-wider">Net Profit</h3>
                <p className="text-xs text-muted-foreground">Year 1 Projection</p>
              </div>
            </div>
            
            <div className="mb-6">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl md:text-5xl font-orbitron font-bold text-profit neon-text-profit">
                  <AnimatedCounter end={5852400} prefix="₹" />
                </span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-profit">
                  <TrendingUp className="w-4 h-4" />
                  <span className="font-bold">{profitMargin}%</span>
                </div>
                <span className="text-sm text-muted-foreground">Profit Margin</span>
              </div>
            </div>

            {/* Profit Meter */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Cost</span>
                <span>Revenue</span>
              </div>
              <div className="progress-glow">
                <div className="progress-glow-bar" style={{ width: '98.3%' }} />
              </div>
              <div className="text-center text-xs text-muted-foreground">
                Only <span className="text-foreground font-semibold">1.7%</span> operational cost
              </div>
            </div>
          </div>
        </div>

        {/* 5-Year Projection */}
        <div className="game-card p-8 mb-12 animate-fade-in-up stagger-4 opacity-0">
          <h3 className="font-orbitron text-xl font-bold text-foreground mb-6 flex items-center gap-3">
            <Zap className="w-6 h-6 text-profit" />
            5-Year Profit Projection
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            {[1, 2, 3, 4, 5].map((year) => (
              <div key={year} className="text-center p-4 rounded-xl bg-muted/30 border border-border hover:border-profit/50 transition-colors">
                <div className="text-sm text-muted-foreground mb-1">Year {year}</div>
                <div className="font-orbitron text-xl font-bold text-profit">
                  ₹58.52L
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-between p-4 rounded-xl bg-profit/10 border border-profit/30">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-profit" />
              <div>
                <div className="font-orbitron font-bold text-foreground">Total 5-Year Profit</div>
                <div className="text-sm text-muted-foreground">Conservative estimate at 100 agents scale</div>
              </div>
            </div>
            <div className="font-orbitron text-3xl font-bold text-profit neon-text-profit">
              <AnimatedCounter end={29262000} prefix="₹" />
            </div>
          </div>
        </div>

        {/* Key Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="glass rounded-xl p-6 text-center animate-fade-in-up stagger-4 opacity-0">
            <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-success" />
            </div>
            <h4 className="font-orbitron text-lg font-bold text-foreground mb-2">High-Margin SaaS</h4>
            <p className="text-sm text-muted-foreground">Subscription + commission model ensures recurring revenue with minimal incremental cost</p>
          </div>
          
          <div className="glass rounded-xl p-6 text-center animate-fade-in-up stagger-5 opacity-0">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
            <h4 className="font-orbitron text-lg font-bold text-foreground mb-2">Scalable Model</h4>
            <p className="text-sm text-muted-foreground">Revenue grows with users while infrastructure costs remain nearly flat</p>
          </div>
          
          <div className="glass rounded-xl p-6 text-center animate-fade-in-up stagger-6 opacity-0">
            <div className="w-16 h-16 rounded-full bg-profit/20 flex items-center justify-center mx-auto mb-4">
              <IndianRupee className="w-8 h-8 text-profit" />
            </div>
            <h4 className="font-orbitron text-lg font-bold text-foreground mb-2">Low Barrier</h4>
            <p className="text-sm text-muted-foreground">Under ₹1 Lakh yearly cost means break-even in just 3 months</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center animate-fade-in-up stagger-6 opacity-0">
          <Button variant="hero" size="xl" onClick={onContinue} className="group">
            <span>Explore How It Works</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProfitOverview;
