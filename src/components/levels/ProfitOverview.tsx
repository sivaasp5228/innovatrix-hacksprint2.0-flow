import React, { useEffect, useState } from 'react';
import { TrendingUp, IndianRupee, Calculator, ArrowRight, CheckCircle2, Zap, X } from 'lucide-react';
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
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-12 max-w-6xl">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200 mb-4">
            <IndianRupee className="w-4 h-4 text-slate-700" />
            <span className="text-xs font-semibold text-slate-700 uppercase">Financial Overview</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">
            Operational Performance Overview
          </h1>
          <p className="text-slate-600 max-w-2xl">
            Sustainable revenue model with efficient cost structure (100 agents baseline)
          </p>
        </div>

        {/* Main Stats Row - COST → REVENUE → PROFIT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* COST */}
          <div className="p-6 bg-white border border-slate-200 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center">
                <Calculator className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-xs font-semibold text-slate-700 uppercase">Operating Cost</h3>
                <p className="text-xs text-slate-600">Monthly spend</p>
              </div>
            </div>
            <div className="mb-4">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-slate-900">
                  <AnimatedCounter end={totalMonthlyCost} prefix="₹" />
                </span>
                <span className="text-slate-600">/month</span>
              </div>
              <div className="mt-2 text-xs text-slate-600">
                Yearly: <span className="text-slate-900 font-semibold">₹{totalYearlyCost.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              {costData.slice(0, 4).map((item, i) => (
                <div key={i} className="flex justify-between">
                  <span className="text-slate-600">{item.item}</span>
                  <span className="text-slate-900 font-medium">₹{item.amount.toLocaleString('en-IN')}</span>
                </div>
              ))}
              {costData.length > 4 && (
                <div className="text-slate-600 text-xs pt-1">+ {costData.length - 4} more items</div>
              )}
            </div>
          </div>

          {/* REVENUE */}
          <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center">
                <IndianRupee className="w-5 h-5 text-emerald-700" />
              </div>
              <div>
                <h3 className="text-xs font-semibold text-emerald-900 uppercase">Total Revenue</h3>
                <p className="text-xs text-emerald-700">Multiple streams</p>
              </div>
            </div>
            <div className="mb-4">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-emerald-900">
                  <AnimatedCounter end={totalMonthlyRevenue} prefix="₹" />
                </span>
                <span className="text-emerald-700">/month</span>
              </div>
              <div className="mt-2 text-xs text-emerald-700">
                Yearly: <span className="text-emerald-900 font-semibold">₹{formatLakhs(totalYearlyRevenue)}</span>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              {revenueData.slice(0, 5).map((item, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedRevenueSource(item.source)}
                  className="w-full flex justify-between items-center text-emerald-700 hover:text-emerald-900 cursor-pointer"
                >
                  <span className="text-emerald-700">{item.source}</span>
                  <span className="font-medium">₹{item.monthly.toLocaleString('en-IN')}</span>
                </button>
              ))}
            </div>
          </div>

          {/* PROFIT - Hero Card */}
          <div
            className="p-6 bg-blue-50 border border-blue-200 rounded-lg cursor-pointer hover:border-blue-300 transition-colors"
            role="button"
            tabIndex={0}
            onClick={() => setIsProfitModalOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setIsProfitModalOpen(true);
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-100 border border-blue-200 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-700" />
              </div>
              <div>
                <h3 className="text-xs font-semibold text-blue-900 uppercase">Net Profit</h3>
                <p className="text-xs text-blue-700">Year 1 projection</p>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-blue-900">
                  <AnimatedCounter end={yearlyProfit} prefix="₹" />
                </span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-700" />
                <span className="text-sm font-bold text-blue-900">{profitMargin}% margin</span>
              </div>
            </div>

            {/* Profit Meter */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-600">
                <span>Cost allocation</span>
                <span>Revenue allocation</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                <div className="bg-blue-600 h-full rounded-full transition-all" style={{ width: profitBarWidth }} />
              </div>
              <div className="text-center text-xs text-slate-600">
                <span className="text-slate-900 font-semibold">{costPercentage}%</span> cost ratio
              </div>
            </div>
          </div>
        </div>

        {/* 5-Year Projection */}
        <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg mb-12">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-600" />
            5-Year Profit Projection
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
            {[1, 2, 3, 4, 5].map((year) => (
              <div key={year} className="text-center p-3 bg-white rounded-lg border border-slate-200">
                <div className="text-xs text-slate-600 mb-1">Year {year}</div>
                <div className="font-bold text-blue-600 text-sm">
                  ₹{formatLakhsShort(yearlyProfit)}
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-slate-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <div>
                <div className="font-bold text-slate-900">5-Year Cumulative Profit</div>
                <div className="text-xs text-slate-600">Conservative projection</div>
              </div>
            </div>
            <div className="text-2xl font-bold text-blue-600">
              <AnimatedCounter end={yearlyProfit * 5} prefix="₹" />
            </div>
          </div>
        </div>

        {/* Key Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <h4 className="font-bold text-slate-900 mb-1">High-Margin Model</h4>
            <p className="text-sm text-slate-600">Subscription + commission ensures recurring revenue with minimal variable cost</p>
          </div>
          
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div className="w-10 h-10 rounded-lg bg-blue-100 border border-blue-200 flex items-center justify-center mb-3">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <h4 className="font-bold text-slate-900 mb-1">Scalable Growth</h4>
            <p className="text-sm text-slate-600">Revenue increases with users while infrastructure costs remain flat</p>
          </div>
          
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div className="w-10 h-10 rounded-lg bg-amber-100 border border-amber-200 flex items-center justify-center mb-3">
              <IndianRupee className="w-5 h-5 text-amber-600" />
            </div>
            <h4 className="font-bold text-slate-900 mb-1">Fast Break-Even</h4>
            <p className="text-sm text-slate-600">Under ₹1 lakh yearly cost means profitability in just 3 months</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button 
            onClick={onContinue}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-base font-medium"
          >
            <span>Next Section</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {selectedRevenueSource && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/30 backdrop-blur-sm">
            <div className="relative w-full max-w-2xl bg-white p-6 md:p-8 rounded-lg border border-slate-200 shadow-lg">
              <button
                type="button"
                onClick={() => setSelectedRevenueSource(null)}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-100 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>

              {(() => {
                const selected = revenueData.find((x) => x.source === selectedRevenueSource);
                const meta = revenueDescriptions[selectedRevenueSource];
                if (!selected || !meta) return null;

                return (
                  <>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center">
                        <IndianRupee className="w-5 h-5 text-emerald-700" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{selected.source}</h3>
                        <p className="text-sm text-slate-600">Revenue details</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4">
                        <div className="text-xs text-slate-600 mb-1">Monthly</div>
                        <div className="font-bold text-emerald-700 text-lg">
                          ₹{selected.monthly.toLocaleString('en-IN')}
                        </div>
                      </div>
                      <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4">
                        <div className="text-xs text-slate-600 mb-1">Yearly</div>
                        <div className="font-bold text-emerald-700 text-lg">
                          ₹{selected.yearly.toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                      <div className="text-sm text-slate-700 leading-relaxed">
                        <div className="font-semibold text-slate-900 mb-2">{meta.title}</div>
                        <div className="text-slate-600">{meta.description}</div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}

        {isProfitModalOpen && (
          <div className="fixed inset-0 z-[101] flex items-center justify-center px-4 bg-black/30 backdrop-blur-sm">
            <div className="relative w-full max-w-4xl bg-white p-6 md:p-8 rounded-lg border border-slate-200 shadow-lg max-h-[90vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => setIsProfitModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-100 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-blue-100 border border-blue-200 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Profit Calculation</h3>
                  <p className="text-sm text-slate-600">Year 1 projection details</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4">
                  <div className="text-xs text-slate-600 mb-1">Yearly Revenue</div>
                  <div className="font-bold text-emerald-700 text-lg">
                    <AnimatedCounter end={totalYearlyRevenue} prefix="₹" />
                  </div>
                </div>
                <div className="rounded-lg bg-red-50 border border-red-200 p-4">
                  <div className="text-xs text-slate-600 mb-1">Yearly Cost</div>
                  <div className="font-bold text-red-700 text-lg">
                    <AnimatedCounter end={totalYearlyCost} prefix="₹" />
                  </div>
                </div>
                <div className="rounded-lg bg-blue-50 border border-blue-200 p-4">
                  <div className="text-xs text-slate-600 mb-1">Net Profit</div>
                  <div className="font-bold text-blue-700 text-lg">
                    <AnimatedCounter end={yearlyProfit} prefix="₹" />
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 mb-6">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Formula</span>
                    <span className="text-slate-900 font-semibold">Revenue − Cost = Profit</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Profit Margin</span>
                    <span className="text-blue-600 font-bold">{profitMargin}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Cost Ratio</span>
                    <span className="text-slate-900 font-semibold">{costPercentage}%</span>
                  </div>
                </div>
              </div>

              {/* Revenue Breakdown */}
              <div className="mb-6">
                <h4 className="font-semibold text-slate-900 mb-3">Revenue Breakdown</h4>
                <div className="space-y-2">
                  {revenueData.map((item, i) => (
                    <div key={i} className="flex justify-between items-center p-3 bg-white rounded-lg border border-slate-200">
                      <span className="text-slate-600 text-sm">{item.source}</span>
                      <span className="font-semibold text-emerald-700">₹{item.monthly.toLocaleString('en-IN')}/mo</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg border border-emerald-200 mt-2">
                    <span className="text-slate-900 font-semibold">Total Monthly Revenue</span>
                    <span className="font-bold text-emerald-700">₹{formatLakhsShort(totalMonthlyRevenue)}</span>
                  </div>
                </div>
              </div>

              {/* Cost Breakdown */}
              <div className="mb-6">
                <h4 className="font-semibold text-slate-900 mb-3">Cost Breakdown</h4>
                <div className="space-y-2">
                  {costData.map((item, i) => (
                    <div key={i} className="flex justify-between items-center p-3 bg-white rounded-lg border border-slate-200">
                      <span className="text-slate-600 text-sm">{item.item}</span>
                      <span className="font-semibold text-red-700">₹{item.amount.toLocaleString('en-IN')}/mo</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-200 mt-2">
                    <span className="text-slate-900 font-semibold">Total Monthly Cost</span>
                    <span className="font-bold text-red-700">₹{formatLakhsShort(totalMonthlyCost)}</span>
                  </div>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="mb-6">
                <h4 className="font-semibold text-slate-900 mb-3">Key Financial Metrics</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg border border-emerald-200">
                    <div className="text-xs text-slate-600 mb-1">Monthly Profit</div>
                    <div className="font-bold text-emerald-700 text-lg">₹{monthlyProfit.toLocaleString('en-IN')}</div>
                    <div className="text-xs text-emerald-600 mt-1">{((monthlyProfit / totalMonthlyRevenue) * 100).toFixed(1)}% of revenue</div>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                    <div className="text-xs text-slate-600 mb-1">Profitability</div>
                    <div className="font-bold text-blue-700 text-lg">{profitMargin}% Margin</div>
                    <div className="text-xs text-blue-600 mt-1">Industry avg: 15-20%</div>
                  </div>
                </div>
              </div>

              {/* Break-Even Analysis */}
              <div className="mb-6">
                <h4 className="font-semibold text-slate-900 mb-3">Break-Even Analysis</h4>
                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="text-xs text-slate-600 mb-1">Monthly Breakeven</div>
                      <div className="font-bold text-amber-700">{(totalMonthlyCost / (totalMonthlyRevenue / 100)).toFixed(1)}%</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-600 mb-1">Days to Break-Even</div>
                      <div className="font-bold text-amber-700">~{Math.ceil((totalMonthlyCost / (totalMonthlyRevenue / 30)))} days</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-600 mb-1">Monthly Surplus</div>
                      <div className="font-bold text-emerald-700">₹{(monthlyProfit / 1000).toFixed(0)}K</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scaling Insights */}
              <div>
                <h4 className="font-semibold text-slate-900 mb-3">Scaling Insights</h4>
                <div className="space-y-2">
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex justify-between">
                      <span className="text-slate-600 text-sm">Revenue per Agent (monthly)</span>
                      <span className="font-semibold text-blue-700">₹{(totalMonthlyRevenue / revenueAssumptions.agentsCount).toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex justify-between">
                      <span className="text-slate-600 text-sm">Cost per Agent (monthly)</span>
                      <span className="font-semibold text-red-700">₹{(totalMonthlyCost / revenueAssumptions.agentsCount).toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex justify-between">
                      <span className="text-slate-600 text-sm">Profit per Agent (monthly)</span>
                      <span className="font-semibold text-emerald-700">₹{(monthlyProfit / revenueAssumptions.agentsCount).toLocaleString('en-IN')}</span>
                    </div>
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