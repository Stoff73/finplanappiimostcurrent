import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import ProductDetailLayout from './ProductDetailLayout';
import AssetAllocationChart from './AssetAllocationChart';
import FundPerformanceTable from './FundPerformanceTable';
import PortfolioPerformanceChart from './PortfolioPerformanceChart';
import AssetMixVisualization from './AssetMixVisualization';
import MonteCarloSimulation from './MonteCarloSimulation';
import {
    TrendingUp,
    Calendar,
    DollarSign,
    Target,
    Settings,
    BarChart3,
    PieChart,
    Info,
    Download,
    AlertCircle,
    CheckCircle,
    Clock,
    Award,
    TrendingDown
} from 'lucide-react';

const PensionDetail = () => {
    const { provider, account } = useParams();
    const [selectedTab, setSelectedTab] = useState('overview');

    // Get goal context and user data
    const {
        selectedGoal,
        goalDefinitions,
        extractedData,
        getGoalSpecificData,
        goalProgress
    } = useApp();

    // Mock data - in real implementation, this would come from API/context
    const pensionData = {
        productName: 'Workplace Pension Scheme',
        provider: provider?.charAt(0).toUpperCase() + provider?.slice(1) || 'Aviva',
        accountNumber: account || 'WP-123456',
        currentValue: 45750,
        monthlyContribution: 400,
        employerContribution: 200,
        employeeContribution: 200,
        totalContributions: 28500,
        projectedRetirementValue: 425000,
        targetRetirementAge: 67,
        yearsToRetirement: 32,
        annualGrowthRate: 5.2,
        lastUpdate: '2025-05-29',
        funds: [
            { name: 'Global Equity Fund', allocation: 45, value: 20587.50, performance: 8.2 },
            { name: 'UK Equity Fund', allocation: 25, value: 11437.50, performance: 6.8 },
            { name: 'Bond Fund', allocation: 20, value: 9150.00, performance: 3.4 },
            { name: 'Property Fund', allocation: 10, value: 4575.00, performance: 4.1 }
        ],
        recentTransactions: [
            { date: '2025-05-01', type: 'Contribution', amount: 400, description: 'Monthly contribution (Employee: £200, Employer: £200)' },
            { date: '2025-04-01', type: 'Contribution', amount: 400, description: 'Monthly contribution (Employee: £200, Employer: £200)' },
            { date: '2025-03-01', type: 'Contribution', amount: 400, description: 'Monthly contribution (Employee: £200, Employer: £200)' }
        ]
    };

    // Goal Achievement Calculations
    const goalAchievementData = useMemo(() => {
        // Extract user's retirement goals from context
        const userGoals = extractedData?.goals?.filter(goal =>
            goal.type?.some(type =>
                type.toLowerCase().includes('retirement') ||
                type.toLowerCase().includes('pension')
            )
        ) || [];

        // Calculate retirement income need (typically 70% of pre-retirement income)
        const userIncome = extractedData?.income?.reduce((total, income) => {
            let annualAmount = income.amounts?.[0] || 0;
            // Assume monthly income if not specified
            return total + (annualAmount * 12);
        }, 0) || 60000; // Default assumption

        const targetAnnualRetirementIncome = userIncome * 0.7; // 70% replacement ratio
        const targetRetirementPot = targetAnnualRetirementIncome * 25; // 4% withdrawal rule

        // Calculate projected annual income from current pension value
        const projectedAnnualIncome = pensionData.projectedRetirementValue * 0.04;

        // Calculate if on track
        const progressToTarget = (pensionData.currentValue / targetRetirementPot) * 100;
        const isOnTrack = projectedAnnualIncome >= targetAnnualRetirementIncome;

        // Calculate monthly shortfall/surplus
        const monthlyTarget = (targetRetirementPot - pensionData.currentValue) / (pensionData.yearsToRetirement * 12);
        const monthlyShortfall = monthlyTarget - pensionData.monthlyContribution;

        return {
            userGoals,
            targetRetirementPot,
            targetAnnualRetirementIncome,
            projectedAnnualIncome,
            progressToTarget: Math.min(progressToTarget, 100),
            isOnTrack,
            monthlyShortfall,
            yearsToTarget: pensionData.yearsToRetirement,
            currentTrajectory: pensionData.projectedRetirementValue
        };
    }, [extractedData, pensionData]);

    const tabs = [
        { id: 'overview', label: 'Overview', icon: BarChart3 },
        { id: 'goals', label: 'Goal Tracking', icon: Target },
        { id: 'montecarlo', label: 'Probability Analysis', icon: TrendingUp },
        { id: 'funds', label: 'Fund Breakdown', icon: PieChart },
        { id: 'projections', label: 'Projections', icon: TrendingUp },
        { id: 'contributions', label: 'Contributions', icon: DollarSign },
        { id: 'documents', label: 'Documents', icon: Download }
    ];

    const headerActions = (
        <div className="flex space-x-3">
            <button className="btn-secondary text-sm px-4 py-2">
                <Settings className="w-4 h-4 mr-2" />
                Manage
            </button>
            <button className="btn-primary text-sm px-4 py-2">
                <DollarSign className="w-4 h-4 mr-2" />
                Increase Contributions
            </button>
        </div>
    );

    const OverviewTab = () => (
        <div className="grid lg:grid-cols-3 gap-8">
            {/* Key Metrics */}
            <div className="lg:col-span-2 space-y-6">
                {/* Value Cards */}
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Current Value</h3>
                            <TrendingUp className="w-5 h-5 text-green-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            £{pensionData.currentValue.toLocaleString()}
                        </p>
                        <p className="text-sm text-green-600 font-medium">+£1,240 this month</p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Monthly Contributions</h3>
                            <Calendar className="w-5 h-5 text-blue-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            £{pensionData.monthlyContribution}
                        </p>
                        <p className="text-sm text-gray-600">Employee: £200 • Employer: £200</p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Retirement Target</h3>
                            <Target className="w-5 h-5 text-purple-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            £{pensionData.projectedRetirementValue.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-600">{pensionData.yearsToRetirement} years to go</p>
                    </div>
                </div>

                {/* Goal Achievement Quick View */}
                {selectedGoal === 'retirement' && (
                    <div className={`rounded-2xl p-6 shadow-sm border ${goalAchievementData.isOnTrack
                        ? 'bg-green-50 border-green-200'
                        : 'bg-amber-50 border-amber-200'}`}>
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-3">
                                {goalAchievementData.isOnTrack ? (
                                    <CheckCircle className="w-6 h-6 text-green-600" />
                                ) : (
                                    <AlertCircle className="w-6 h-6 text-amber-600" />
                                )}
                                <h3 className="text-lg font-semibold text-gray-900">Retirement Goal Status</h3>
                            </div>
                            <button
                                onClick={() => setSelectedTab('goals')}
                                className="text-sm font-medium text-blue-600 hover:text-blue-700"
                            >
                                View Details →
                            </button>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Progress to Target</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    {goalAchievementData.progressToTarget.toFixed(1)}%
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Projected Annual Income</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    £{goalAchievementData.projectedAnnualIncome.toLocaleString()}
                                </p>
                            </div>
                        </div>

                        {!goalAchievementData.isOnTrack && goalAchievementData.monthlyShortfall > 0 && (
                            <div className="mt-4 p-3 bg-white rounded-xl border border-amber-200">
                                <p className="text-sm text-amber-800">
                                    <strong>Action needed:</strong> Consider increasing monthly contributions by
                                    £{Math.round(goalAchievementData.monthlyShortfall)} to stay on track for your retirement goal.
                                </p>
                            </div>
                        )}
                    </div>
                )}

                {/* Performance Chart - Now with actual chart */}
                <PortfolioPerformanceChart
                    title="Performance Over Time"
                    currentValue={pensionData.currentValue}
                    type="pension"
                />
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
                {/* Progress to Retirement */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Retirement Progress</h3>

                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-gray-600">Progress to Target</span>
                                <span className="font-medium text-gray-900">{goalAchievementData.progressToTarget.toFixed(1)}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div
                                    className="bg-purple-600 h-3 rounded-full transition-all duration-500"
                                    style={{ width: `${goalAchievementData.progressToTarget}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100 space-y-3">
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Current Value</span>
                                <span className="text-sm font-medium">£{pensionData.currentValue.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Target Value</span>
                                <span className="text-sm font-medium">£{goalAchievementData.targetRetirementPot.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Years Remaining</span>
                                <span className="text-sm font-medium">{pensionData.yearsToRetirement}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>

                    <div className="space-y-3">
                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <DollarSign className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
                                <span className="font-medium text-gray-900 group-hover:text-blue-800">Change Contributions</span>
                            </div>
                        </button>

                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <PieChart className="w-5 h-5 text-gray-600 group-hover:text-green-600" />
                                <span className="font-medium text-gray-900 group-hover:text-green-800">Review Fund Mix</span>
                            </div>
                        </button>

                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <Download className="w-5 h-5 text-gray-600 group-hover:text-purple-600" />
                                <span className="font-medium text-gray-900 group-hover:text-purple-800">Download Statement</span>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Important Notice */}
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                    <div className="flex items-start space-x-3">
                        <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                        <div>
                            <h4 className="font-semibold text-amber-900 mb-2">Annual Review Due</h4>
                            <p className="text-sm text-amber-800">
                                Your pension needs an annual review. Book a free consultation to ensure you're on track.
                            </p>
                            <button className="mt-3 text-sm font-medium text-amber-900 hover:text-amber-800 underline">
                                Book Review
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const GoalTrackingTab = () => (
        <div className="space-y-8">
            {/* Goal Achievement Overview */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Retirement Goal Achievement</h3>
                    <div className="flex items-center space-x-2">
                        {goalAchievementData.isOnTrack ? (
                            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                                On Track
                            </span>
                        ) : (
                            <span className="px-3 py-1 bg-amber-100 text-amber-800 text-sm font-medium rounded-full">
                                Needs Attention
                            </span>
                        )}
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-md font-semibold text-gray-900 mb-4">Target vs Current Progress</h4>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Target Retirement Pot</span>
                                    <span className="font-semibold text-gray-900">
                                        £{goalAchievementData.targetRetirementPot.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Current Value</span>
                                    <span className="font-semibold text-gray-900">
                                        £{pensionData.currentValue.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Projected Final Value</span>
                                    <span className={`font-semibold ${goalAchievementData.isOnTrack ? 'text-green-600' : 'text-amber-600'}`}>
                                        £{goalAchievementData.currentTrajectory.toLocaleString()}
                                    </span>
                                </div>

                                <div className="pt-2">
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-gray-600">Overall Progress</span>
                                        <span className="font-medium text-gray-900">
                                            {goalAchievementData.progressToTarget.toFixed(1)}%
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-4">
                                        <div
                                            className={`h-4 rounded-full transition-all duration-500 ${goalAchievementData.progressToTarget > 80 ? 'bg-green-500' :
                                                    goalAchievementData.progressToTarget > 50 ? 'bg-blue-500' :
                                                        goalAchievementData.progressToTarget > 25 ? 'bg-amber-500' :
                                                            'bg-red-500'
                                                }`}
                                            style={{ width: `${goalAchievementData.progressToTarget}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-md font-semibold text-gray-900 mb-4">Income Replacement Target</h4>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Target Annual Income</span>
                                    <span className="font-semibold text-gray-900">
                                        £{goalAchievementData.targetAnnualRetirementIncome.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Projected Annual Income</span>
                                    <span className={`font-semibold ${goalAchievementData.isOnTrack ? 'text-green-600' : 'text-amber-600'}`}>
                                        £{goalAchievementData.projectedAnnualIncome.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Income Gap</span>
                                    <span className={`font-semibold ${goalAchievementData.projectedAnnualIncome >= goalAchievementData.targetAnnualRetirementIncome
                                            ? 'text-green-600' : 'text-red-600'
                                        }`}>
                                        {goalAchievementData.projectedAnnualIncome >= goalAchievementData.targetAnnualRetirementIncome
                                            ? `+£${(goalAchievementData.projectedAnnualIncome - goalAchievementData.targetAnnualRetirementIncome).toLocaleString()}`
                                            : `-£${(goalAchievementData.targetAnnualRetirementIncome - goalAchievementData.projectedAnnualIncome).toLocaleString()}`
                                        }
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h4 className="text-md font-semibold text-gray-900 mb-4">Timeline Projection</h4>

                            <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                    <Clock className="w-5 h-5 text-blue-600" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Years to Retirement</p>
                                        <p className="text-2xl font-bold text-blue-600">{goalAchievementData.yearsToTarget}</p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <Target className="w-5 h-5 text-purple-600" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Target Retirement Age</p>
                                        <p className="text-2xl font-bold text-purple-600">{pensionData.targetRetirementAge}</p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <TrendingUp className="w-5 h-5 text-green-600" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Annual Growth Rate</p>
                                        <p className="text-2xl font-bold text-green-600">{pensionData.annualGrowthRate}%</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Scenario Analysis */}
                        <div className="p-4 bg-gray-50 rounded-xl">
                            <h4 className="text-md font-semibold text-gray-900 mb-3">What-If Scenarios</h4>

                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">If contributions increase by £100/month:</span>
                                    <span className="font-medium text-green-600">+£38,400 at retirement</span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">If retiring 2 years later:</span>
                                    <span className="font-medium text-blue-600">+£95,200 at retirement</span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">With 1% higher growth rate:</span>
                                    <span className="font-medium text-purple-600">+£127,800 at retirement</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Recommendations */}
            {!goalAchievementData.isOnTrack && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                    <div className="flex items-start space-x-3">
                        <AlertCircle className="w-6 h-6 text-amber-600 mt-0.5" />
                        <div className="flex-1">
                            <h4 className="font-semibold text-amber-900 mb-3">Recommended Actions to Reach Your Goal</h4>

                            <div className="space-y-3">
                                {goalAchievementData.monthlyShortfall > 0 && (
                                    <div className="flex items-start space-x-2">
                                        <div className="w-2 h-2 bg-amber-600 rounded-full mt-2"></div>
                                        <p className="text-sm text-amber-800">
                                            <strong>Increase monthly contributions</strong> by £{Math.round(goalAchievementData.monthlyShortfall)}
                                            to stay on track for your retirement goal.
                                        </p>
                                    </div>
                                )}

                                <div className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-amber-600 rounded-full mt-2"></div>
                                    <p className="text-sm text-amber-800">
                                        <strong>Review your fund allocation</strong> to ensure optimal growth potential while
                                        managing risk appropriately for your time horizon.
                                    </p>
                                </div>

                                <div className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-amber-600 rounded-full mt-2"></div>
                                    <p className="text-sm text-amber-800">
                                        <strong>Consider additional retirement savings</strong> through a SIPP or ISA to
                                        supplement your workplace pension.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 flex space-x-3">
                                <button className="btn-primary text-sm px-4 py-2">
                                    Increase Contributions
                                </button>
                                <button className="btn-secondary text-sm px-4 py-2">
                                    Book Consultation
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {goalAchievementData.isOnTrack && (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                    <div className="flex items-start space-x-3">
                        <CheckCircle className="w-6 h-6 text-green-600 mt-0.5" />
                        <div>
                            <h4 className="font-semibold text-green-900 mb-2">Excellent Progress!</h4>
                            <p className="text-sm text-green-800">
                                You're currently on track to meet your retirement goal. Keep up the great work with your
                                regular contributions and consider reviewing your plan annually to ensure you stay on course.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

    const MonteCarloTab = () => {
        const handleParameterChange = (newParams) => {
            console.log('Pension parameters updated:', newParams);
            // You could update local state or context here if needed
        };

        return (
            <MonteCarloSimulation
                productType="pension"
                currentValue={pensionData.currentValue}
                monthlyContribution={pensionData.monthlyContribution}
                yearsToGoal={pensionData.yearsToRetirement}
                targetAmount={goalAchievementData.targetRetirementPot}
                onParameterChange={handleParameterChange}
            />
        );
    };

    const FundsTab = () => (
        <div className="grid lg:grid-cols-2 gap-8">
            {/* Asset Allocation Chart */}
            <AssetAllocationChart
                data={pensionData.funds}
                title="Fund Allocation"
            />

            {/* Asset Mix Visualization */}
            <AssetMixVisualization
                data={pensionData.funds}
                title="Asset Class Breakdown"
                type="pension"
            />

            {/* Fund Performance Table - Full Width */}
            <div className="lg:col-span-2">
                <FundPerformanceTable
                    data={pensionData.funds}
                    title="Fund Performance Analysis"
                    type="pension"
                />
            </div>
        </div>
    );

    const ProjectionsTab = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Retirement Projections</h3>
                <div className="h-96 bg-gray-50 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                        <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-2">Monte Carlo simulation and projections</p>
                        <p className="text-sm text-gray-500">Will be implemented in Phase 3 with interactive controls</p>
                    </div>
                </div>
            </div>
        </div>
    );

    const ContributionsTab = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Contributions</h3>

                <div className="space-y-4">
                    {pensionData.recentTransactions.map((transaction, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                                    <DollarSign className="w-5 h-5 text-green-600" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">{transaction.type}</h4>
                                    <p className="text-sm text-gray-600">{transaction.description}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-semibold text-gray-900">£{transaction.amount}</p>
                                <p className="text-sm text-gray-600">{transaction.date}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const DocumentsTab = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Documents & Statements</h3>

                <div className="grid md:grid-cols-2 gap-4">
                    {[
                        { name: 'Annual Statement 2024', type: 'PDF', size: '2.4 MB', date: '2024-12-31' },
                        { name: 'Fund Factsheets', type: 'PDF', size: '1.8 MB', date: '2025-01-15' },
                        { name: 'Pension Illustration', type: 'PDF', size: '890 KB', date: '2025-03-01' },
                        { name: 'Tax Relief Certificate', type: 'PDF', size: '456 KB', date: '2025-04-30' }
                    ].map((doc, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-colors group cursor-pointer">
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                                    <Download className="w-5 h-5 text-red-600" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900 group-hover:text-blue-800">{doc.name}</h4>
                                    <p className="text-sm text-gray-600">{doc.type} • {doc.size} • {doc.date}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderTabContent = () => {
        switch (selectedTab) {
            case 'overview': return <OverviewTab />;
            case 'goals': return <GoalTrackingTab />;
            case 'montecarlo': return <MonteCarloTab />;
            case 'funds': return <FundsTab />;
            case 'projections': return <ProjectionsTab />;
            case 'contributions': return <ContributionsTab />;
            case 'documents': return <DocumentsTab />;
            default: return <OverviewTab />;
        }
    };

    return (
        <ProductDetailLayout
            productName={pensionData.productName}
            productType="pension"
            provider={pensionData.provider}
            accountNumber={pensionData.accountNumber}
            headerActions={headerActions}
        >
            {/* Tab Navigation */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="border-b border-gray-200">
                    <nav className="flex space-x-8 px-6">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setSelectedTab(tab.id)}
                                className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${selectedTab === tab.id
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                <tab.icon className="w-4 h-4" />
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="p-6">
                    {renderTabContent()}
                </div>
            </div>
        </ProductDetailLayout>
    );
};

export default PensionDetail;