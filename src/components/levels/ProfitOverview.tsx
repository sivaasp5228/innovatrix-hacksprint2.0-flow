import React, { useEffect, useState } from 'react';
import { TrendingUp, IndianRupee, Calculator, ArrowRight, Sparkles, CheckCircle2, Zap, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedCounter from '@/components/AnimatedCounter';

interface ProfitOverviewProps {
  onContinue: () => void;
}

const costData = [
  { item: 'Cloud Hosting (Backend + API)', amount: 2500, note: 'Node.js server, APIs' },
  { item: 'Firestream (Firebase)', amount: 1200, note: 'Real-time DB  for jobs, milestones, and status updates' },
  { item: 'AI Chatbot – INNOVA', amount: 1500, note: 'Query handling, job suggestions' },
  { item: 'Notification Services', amount: 300, note: 'Email only (SMTP)' },
  { item: 'Payment Gateway Charges', amount: 1000, note: 'Invoices, payouts' },
  { item: 'Maintenance & Monitoring', amount: 800, note: 'Logs, uptime' },
  { item: 'Contingency', amount: 1000, note: 'Unexpected usage' },
];

const revenueAssumptions = {
  agentsCount: 100,
  avgSubscriptionPerAgentPerMonth: 1500,
  jobsPerMonth: 500,
  urgentJobPercentage: 0.2,
  avgUrgentSurchargePerJob: 1000,
  enterpriseUpgradedAgents: 10,
  enterprisePricePerAgentPerMonth: 10000,
};

const agentSubscriptionsMonthly =
  revenueAssumptions.agentsCount * revenueAssumptions.avgSubscriptionPerAgentPerMonth;

const urgentSlaSurchargeMonthly =
  revenueAssumptions.jobsPerMonth *
  revenueAssumptions.urgentJobPercentage *
  revenueAssumptions.avgUrgentSurchargePerJob;

const enterprisePlanMonthly =
  revenueAssumptions.enterpriseUpgradedAgents * revenueAssumptions.enterprisePricePerAgentPerMonth;

const revenueData = [
  { source: 'Agent Subscriptions', monthly: agentSubscriptionsMonthly, yearly: agentSubscriptionsMonthly * 12 },
  { source: 'Transaction Commission (2%)', monthly: 150000, yearly: 1800000 },
  { source: 'Contractor Premium Access', monthly: 96000, yearly: 1152000 },
  {
    source: 'Urgent / SLA Surcharge',
    monthly: urgentSlaSurchargeMonthly,
    yearly: urgentSlaSurchargeMonthly * 12,
  },
  {
    source: 'Enterprise Plan Upgrades',
    monthly: enterprisePlanMonthly,
    yearly: enterprisePlanMonthly * 12,
  },
];

const revenueDescriptions: Record<string, { title: string; description: string }> = {
  'Agent Subscriptions': {
    title: '🟦 Agent Subscriptions (Main Revenue)',
    description:
      'Agents use ExecuteFlow as a subscription-based SaaS platform to create jobs, manage contractors, control milestones, and approve invoices. Each agent pays a fixed monthly subscription fee, giving them full access to execution control, AI assistance (INNOVA), and analytics. This model provides stable and predictable recurring revenue, independent of job volume.',
  },
  'Transaction Commission (2%)': {
    title: '🟩 Transaction Commission (Execution-Based Revenue)',
    description:
      'The platform earns a small commission only when a job is successfully executed. For every completed job, ExecuteFlow charges a 2% commission, ensuring revenue is directly linked to real execution outcomes. This creates a fair, value-driven monetization model, where the platform profits only when agents and contractors succeed.',
  },
  'Contractor Premium Access': {
    title: '🟨 Contractor Premium Access',
    description:
      'Contractors can optionally upgrade to Premium Access to gain higher visibility, priority job recommendations, and access to high-value opportunities based on their ERS™ score. Premium access is charged as a monthly subscription, allowing contractors to grow through performance rather than price competition. This model generates additional revenue while encouraging quality and reliability among contractors.',
  },
  'Urgent / SLA Surcharge': {
    title: '🟩 Time-Critical Job Surcharge ⚡',
    description:
      'Some jobs are business-critical and time-sensitive. When an agent marks a job as Urgent / SLA mode, the platform activates emergency contractor matching, tighter milestone monitoring, and faster escalation. For this guaranteed priority execution, we charge a small surcharge (₹500–₹2,000 per job), generating additional revenue without affecting normal jobs.',
  },
  'Enterprise Plan Upgrades': {
    title: '🏢 Enterprise Plan for Agents',
    description:
      'Large agents and enterprises need deeper visibility and control over multiple jobs. The Enterprise Plan provides advanced analytics dashboards, execution risk forecasting, and team-based access control. This is offered as a monthly subscription (₹8,000–₹15,000), creating stable, recurring revenue from high-value customers.',
  },
};

const ProfitOverview: React.FC<ProfitOverviewProps> = ({ onContinue }) => {
  const [selectedRevenueSource, setSelectedRevenueSource] = useState<string | null>(null);
  const [isProfitModalOpen, setIsProfitModalOpen] = useState(false);
  const totalMonthlyCost = costData.reduce((sum, item) => sum + item.amount, 0);
  const totalYearlyCost = totalMonthlyCost * 12;
  const totalMonthlyRevenue = revenueData.reduce((sum, item) => sum + item.monthly, 0);
  const totalYearlyRevenue = totalMonthlyRevenue * 12;
  const yearlyProfit = totalYearlyRevenue - totalYearlyCost;
  const profitMargin = ((yearlyProfit / totalYearlyRevenue) * 100).toFixed(1);
  const costPercentage = ((totalYearlyCost / totalYearlyRevenue) * 100).toFixed(1);
  const profitBarWidth = `${(100 - Number(costPercentage)).toFixed(1)}%`;

  const monthlyProfit = totalMonthlyRevenue - totalMonthlyCost;

  const formatLakhs = (amount: number) => `${(amount / 100000).toFixed(2)} Lakhs`;
  const formatLakhsShort = (amount: number) => `${(amount / 100000).toFixed(2)}L`;

  useEffect(() => {
    if (!selectedRevenueSource && !isProfitModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (isProfitModalOpen) {
        setIsProfitModalOpen(false);
        return;
      }
      setSelectedRevenueSource(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedRevenueSource, isProfitModalOpen]);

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
                  <AnimatedCounter end={totalMonthlyCost} prefix="₹" />
                </span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                Yearly: <span className="text-foreground font-semibold">₹{totalYearlyCost.toLocaleString('en-IN')}</span>
                <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-success/20 text-success">Under ₹1 Lakh</span>
              </div>
            </div>
            <div className="space-y-2">
              {costData.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{item.item}</span>
                  <span className="text-foreground font-medium">₹{item.amount.toLocaleString('en-IN')}</span>
                </div>
              ))}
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
                  <AnimatedCounter end={totalMonthlyRevenue} prefix="₹" />
                </span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                Yearly: <span className="text-success font-semibold">₹{formatLakhs(totalYearlyRevenue)}</span>
              </div>
            </div>
            <div className="space-y-3">
              {revenueData.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedRevenueSource(item.source)}
                  className="w-full flex justify-between items-center text-sm cursor-pointer hover:bg-success/10 rounded-md px-2 py-1 -mx-2 transition-colors"
                >
                  <span className="text-muted-foreground">{item.source}</span>
                  <span className="text-success font-medium">₹{(item.monthly / 1000).toFixed(0)}K</span>
                </button>
              ))}
            </div>
          </div>

          {/* PROFIT - Hero Card */}
          <div
            className="game-card game-card-profit p-6 animate-fade-in-up stagger-3 opacity-0 relative overflow-visible cursor-pointer hover:border-profit/60 transition-colors"
            role="button"
            tabIndex={0}
            onClick={() => setIsProfitModalOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setIsProfitModalOpen(true);
            }}
          >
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
                  <AnimatedCounter end={yearlyProfit} prefix="₹" />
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
                <div className="progress-glow-bar" style={{ width: profitBarWidth }} />
              </div>
              <div className="text-center text-xs text-muted-foreground">
                Only <span className="text-foreground font-semibold">{costPercentage}%</span> operational cost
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
                  ₹{formatLakhsShort(yearlyProfit)}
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
              <AnimatedCounter end={yearlyProfit * 5} prefix="₹" />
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

        {selectedRevenueSource && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <div
              className="absolute inset-0 bg-background/70 backdrop-blur-sm"
              onClick={() => setSelectedRevenueSource(null)}
            />

            <div className="relative w-full max-w-2xl game-card p-6 md:p-8 border border-success/30">
              <button
                type="button"
                onClick={() => setSelectedRevenueSource(null)}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted/40 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>

              {(() => {
                const selected = revenueData.find((x) => x.source === selectedRevenueSource);
                const meta = revenueDescriptions[selectedRevenueSource];
                if (!selected || !meta) return null;

                return (
                  <>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
                        <IndianRupee className="w-6 h-6 text-success" />
                      </div>
                      <div>
                        <h3 className="font-orbitron text-lg font-bold text-foreground">{selected.source}</h3>
                        <p className="text-sm text-muted-foreground">Revenue stream details</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="rounded-xl bg-success/10 border border-success/30 p-4">
                        <div className="text-xs text-muted-foreground mb-1">Monthly Revenue</div>
                        <div className="font-orbitron text-2xl font-bold text-success">
                          ₹{selected.monthly.toLocaleString('en-IN')}
                        </div>
                      </div>
                      <div className="rounded-xl bg-success/10 border border-success/30 p-4">
                        <div className="text-xs text-muted-foreground mb-1">Yearly Revenue</div>
                        <div className="font-orbitron text-2xl font-bold text-success">
                          ₹{selected.yearly.toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>

                    {selected.source === 'Agent Subscriptions' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="rounded-xl bg-muted/30 border border-border p-4">
                          <div className="text-xs text-muted-foreground mb-1">Agents</div>
                          <div className="font-orbitron text-xl font-bold text-foreground">
                            {revenueAssumptions.agentsCount}
                          </div>
                        </div>
                        <div className="rounded-xl bg-muted/30 border border-border p-4">
                          <div className="text-xs text-muted-foreground mb-1">Avg Plan / Month</div>
                          <div className="font-orbitron text-xl font-bold text-foreground">
                            ₹{revenueAssumptions.avgSubscriptionPerAgentPerMonth.toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>
                    )}

                    {selected.source === 'Urgent / SLA Surcharge' && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="rounded-xl bg-muted/30 border border-border p-4">
                          <div className="text-xs text-muted-foreground mb-1">Jobs / Month</div>
                          <div className="font-orbitron text-xl font-bold text-foreground">
                            {revenueAssumptions.jobsPerMonth.toLocaleString('en-IN')}
                          </div>
                        </div>
                        <div className="rounded-xl bg-muted/30 border border-border p-4">
                          <div className="text-xs text-muted-foreground mb-1">Urgent %</div>
                          <div className="font-orbitron text-xl font-bold text-foreground">
                            {(revenueAssumptions.urgentJobPercentage * 100).toFixed(0)}%
                          </div>
                        </div>
                        <div className="rounded-xl bg-muted/30 border border-border p-4">
                          <div className="text-xs text-muted-foreground mb-1">Avg Surcharge</div>
                          <div className="font-orbitron text-xl font-bold text-foreground">
                            ₹{revenueAssumptions.avgUrgentSurchargePerJob.toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>
                    )}

                    {selected.source === 'Enterprise Plan Upgrades' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="rounded-xl bg-muted/30 border border-border p-4">
                          <div className="text-xs text-muted-foreground mb-1">Upgraded Agents</div>
                          <div className="font-orbitron text-xl font-bold text-foreground">
                            {revenueAssumptions.enterpriseUpgradedAgents}
                          </div>
                        </div>
                        <div className="rounded-xl bg-muted/30 border border-border p-4">
                          <div className="text-xs text-muted-foreground mb-1">Plan / Month</div>
                          <div className="font-orbitron text-xl font-bold text-foreground">
                            ₹{revenueAssumptions.enterprisePricePerAgentPerMonth.toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="rounded-xl bg-muted/30 border border-border p-4">
                      <div className="text-sm text-foreground leading-relaxed">
                        <div className="font-semibold text-foreground mb-2">{meta.title}</div>
                        <div className="text-muted-foreground">{meta.description}</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}

        {isProfitModalOpen && (
          <div className="fixed inset-0 z-[101] flex items-center justify-center px-4">
            <div
              className="absolute inset-0 bg-background/70 backdrop-blur-sm"
              onClick={() => setIsProfitModalOpen(false)}
            />

            <div className="relative w-full max-w-3xl game-card p-6 md:p-8 border border-profit/30">
              <button
                type="button"
                onClick={() => setIsProfitModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted/40 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-profit/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-profit" />
                </div>
                <div>
                  <h3 className="font-orbitron text-lg font-bold text-foreground">Net Profit Calculation</h3>
                  <p className="text-sm text-muted-foreground">Step-by-step (Year 1 Projection)</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="rounded-xl bg-success/10 border border-success/30 p-4">
                  <div className="text-xs text-muted-foreground mb-1">Yearly Revenue</div>
                  <div className="font-orbitron text-2xl font-bold text-success">
                    <AnimatedCounter end={totalYearlyRevenue} prefix="₹" />
                  </div>
                </div>
                <div className="rounded-xl bg-destructive/10 border border-destructive/30 p-4">
                  <div className="text-xs text-muted-foreground mb-1">Yearly Cost</div>
                  <div className="font-orbitron text-2xl font-bold text-destructive">
                    <AnimatedCounter end={totalYearlyCost} prefix="₹" />
                  </div>
                </div>
                <div className="rounded-xl bg-profit/10 border border-profit/30 p-4">
                  <div className="text-xs text-muted-foreground mb-1">Yearly Net Profit</div>
                  <div className="font-orbitron text-2xl font-bold text-profit">
                    <AnimatedCounter end={yearlyProfit} prefix="₹" />
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-muted/30 border border-border p-4 mb-6">
                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Formula</span>
                    <span className="text-foreground font-semibold">Revenue − Cost = Profit</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Profit Margin</span>
                    <span className="text-profit font-bold">{profitMargin}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Yearly Profit Total Margin</span>
                    <span className="text-profit font-bold">{profitMargin}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Operational Cost</span>
                    <span className="text-foreground font-semibold">{costPercentage}%</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="rounded-xl bg-muted/30 border border-border p-4">
                  <div className="text-xs text-muted-foreground mb-1">Monthly Revenue</div>
                  <div className="font-orbitron text-xl font-bold text-success">
                    <AnimatedCounter end={totalMonthlyRevenue} prefix="₹" />
                  </div>
                </div>
                <div className="rounded-xl bg-muted/30 border border-border p-4">
                  <div className="text-xs text-muted-foreground mb-1">Monthly Cost</div>
                  <div className="font-orbitron text-xl font-bold text-destructive">
                    <AnimatedCounter end={totalMonthlyCost} prefix="₹" />
                  </div>
                </div>
                <div className="rounded-xl bg-muted/30 border border-border p-4">
                  <div className="text-xs text-muted-foreground mb-1">Monthly Profit</div>
                  <div className="font-orbitron text-xl font-bold text-profit">
                    <AnimatedCounter end={monthlyProfit} prefix="₹" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-muted/30 border border-border p-4">
                  <div className="font-orbitron text-sm font-bold text-foreground mb-3">Revenue Breakdown (Monthly)</div>
                  <div className="space-y-2">
                    {revenueData.map((r, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{r.source}</span>
                        <span className="text-foreground font-medium">₹{r.monthly.toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-muted/30 border border-border p-4">
                  <div className="font-orbitron text-sm font-bold text-foreground mb-3">Cost Breakdown (Monthly)</div>
                  <div className="space-y-2">
                    {costData.map((c, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{c.item}</span>
                        <span className="text-foreground font-medium">₹{c.amount.toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfitOverview;
