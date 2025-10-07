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
    TrendingDown,
    Calendar,
    DollarSign,
    Target,
    Settings,
    BarChart3,
    PieChart,
    Activity,
    Download,
    AlertTriangle,
    Plus,
    CheckCircle,
    Clock,
    Home,
    GraduationCap,
    Zap
} from 'lucide-react';

const InvestmentDetail = () => {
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
    const investmentData = {
        productName: 'Stocks & Shares ISA',
        provider: provider?.charAt(0).toUpperCase() + provider?.slice(1) || 'Vanguard',
        accountNumber: account || 'ISA-789012',
        currentValue: 12750,
        totalInvested: 11200,
        totalReturn: 1550,
        totalReturnPercentage: 13.8,
        monthlyInvestment: 250,
        availableAllowance: 8250, // Remaining ISA allowance
        lastUpdate: '2025-05-29',
        riskLevel: 'Medium',
        holdings: [
            {
                name: 'FTSE Global All Cap Index Fund',
                symbol: 'VWRL',
                allocation: 40,
                value: 5100,
                units: 255,
                averagePrice: 20.00,
                currentPrice: 20.39,
                dayChange: 0.8,
                totalReturn: 9.8
            },
            {
                name: 'S&P 500 UCITS ETF',
                symbol: 'VUSA',
                allocation: 35,
                value: 4462.50,
                units: 62,
                averagePrice: 68.50,
                currentPrice: 71.98,
                dayChange: -0.3,
                totalReturn: 15.2
            },
            {
                name: 'UK Government Bond Index Fund',
                symbol: 'VGOV',
                allocation: 15,
                value: 1912.50,
                units: 95,
                averagePrice: 19.50,
                currentPrice: 20.13,
                dayChange: 0.1,
                totalReturn: 3.2
            },
            {
                name: 'Emerging Markets Stock Index Fund',
                symbol: 'VFEM',
                allocation: 10,
                value: 1275,
                units: 51,
                averagePrice: 23.00,
                currentPrice: 25.00,
                dayChange: 1.2,
                totalReturn: 8.7
            }
        ],
        recentTransactions: [
            { date: '2025-05-15', type: 'Buy', symbol: 'VWRL', amount: -250, units: 12.3, price: 20.33 },
            { date: '2025-04-15', type: 'Buy', symbol: 'VUSA', amount: -250, units: 3.5, price: 71.43 },
            { date: '2025-03-15', type: 'Buy', symbol: 'VWRL', amount: -250, units: 12.8, price: 19.53 },
        ],
        performance: {
            oneDay: 0.4,
            oneWeek: 2.1,
            oneMonth: 3.8,
            threeMonths: 8.2,
            sixMonths: 12.1,
            oneYear: 15.4,
            allTime: 13.8
        }
    };

    // Goal Achievement Calculations
    const goalAchievementData = useMemo(() => {
        // Extract user's investment-related goals from context
        const userGoals = extractedData?.goals?.filter(goal =>
            goal.type?.some(type =>
                type.toLowerCase().includes('investment') ||
                type.toLowerCase().includes('house') ||
                type.toLowerCase().includes('education') ||
                type.toLowerCase().includes('saving')
            )
        ) || [];

        // Determine primary goal based on selected goal or infer from goals
        let primaryGoal = null;
        let targetAmount = 0;
        let targetTimeframe = 10; // Default 10 years
        let goalType = 'general';

        if (userGoals.length > 0) {
            primaryGoal = userGoals[0];
            targetAmount = primaryGoal.amounts?.[0] || 50000; // Default target

            if (primaryGoal.timeframes && primaryGoal.timeframes.length > 0) {
                const timeframe = primaryGoal.timeframes[0];
                targetTimeframe = timeframe.unit === 'years' ? timeframe.value :
                    timeframe.unit === 'months' ? timeframe.value / 12 : 10;
            }

            // Determine goal type for calculations
            if (primaryGoal.type?.some(type => type.toLowerCase().includes('house'))) {
                goalType = 'house';
            } else if (primaryGoal.type?.some(type => type.toLowerCase().includes('education'))) {
                goalType = 'education';
            } else if (primaryGoal.type?.some(type => type.toLowerCase().includes('retirement'))) {
                goalType = 'retirement';
            }
        } else {
            // If no specific goals, assume general wealth building
            targetAmount = 100000;
            targetTimeframe = 15;
        }

        // Calculate projections based on current trajectory
        const annualizedReturn = 0.07; // 7% assumed annual return
        const monthsToGoal = targetTimeframe * 12;
        const monthsElapsed = 12; // Assume 1 year of investing

        // Future value calculation with compound growth
        const projectedValue = investmentData.currentValue * Math.pow(1 + annualizedReturn, targetTimeframe) +
            investmentData.monthlyInvestment * (Math.pow(1 + annualizedReturn / 12, monthsToGoal) - 1) / (annualizedReturn / 12);

        // Progress calculations
        const progressToTarget = (investmentData.currentValue / targetAmount) * 100;
        const timeProgressPercentage = (monthsElapsed / monthsToGoal) * 100;
        const isOnTrack = projectedValue >= targetAmount;

        // Monthly shortfall calculation
        const requiredMonthlyInvestment = (targetAmount - investmentData.currentValue) /
            ((Math.pow(1 + annualizedReturn / 12, monthsToGoal) - 1) / (annualizedReturn / 12));
        const monthlyShortfall = requiredMonthlyInvestment - investmentData.monthlyInvestment;

        return {
            primaryGoal,
            targetAmount,
            targetTimeframe,
            goalType,
            projectedValue,
            progressToTarget: Math.min(progressToTarget, 100),
            timeProgressPercentage: Math.min(timeProgressPercentage, 100),
            isOnTrack,
            monthlyShortfall: Math.max(monthlyShortfall, 0),
            requiredMonthlyInvestment,
            yearsRemaining: targetTimeframe - (monthsElapsed / 12)
        };
    }, [extractedData, investmentData]);

    const tabs = [
        { id: 'overview', label: 'Overview', icon: BarChart3 },
        { id: 'goals', label: 'Goal Tracking', icon: Target },
        { id: 'montecarlo', label: 'Probability Analysis', icon: TrendingUp }, // ADD THIS LINE
        { id: 'holdings', label: 'Holdings', icon: PieChart },
        { id: 'performance', label: 'Performance', icon: TrendingUp },
        { id: 'transactions', label: 'Transactions', icon: Activity },
        { id: 'documents', label: 'Documents', icon: Download }
    ];

    const headerActions = (
        <div className="flex space-x-3">
            <button className="btn-secondary text-sm px-4 py-2">
                <Settings className="w-4 h-4 mr-2" />
                Manage Portfolio
            </button>
            <button className="btn-primary text-sm px-4 py-2">
                <Plus className="w-4 h-4 mr-2" />
                Add Investment
            </button>
        </div>
    );

    const getGoalIcon = (goalType) => {
        switch (goalType) {
            case 'house': return Home;
            case 'education': return GraduationCap;
            case 'retirement': return Clock;
            default: return Target;
        }
    };

    const getGoalLabel = (goalType) => {
        switch (goalType) {
            case 'house': return 'House Purchase';
            case 'education': return 'Education Fund';
            case 'retirement': return 'Early Retirement';
            default: return 'Investment Goal';
        }
    };

    const OverviewTab = () => (
        <div className="grid lg:grid-cols-3 gap-8">
            {/* Key Metrics */}
            <div className="lg:col-span-2 space-y-6">
                {/* Value Cards */}
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Total Value</h3>
                            <TrendingUp className="w-5 h-5 text-blue-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            £{investmentData.currentValue.toLocaleString()}
                        </p>
                        <p className="text-sm text-green-600 font-medium">
                            +£{investmentData.totalReturn} ({investmentData.totalReturnPercentage}%)
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Monthly Investment</h3>
                            <Calendar className="w-5 h-5 text-purple-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            £{investmentData.monthlyInvestment}
                        </p>
                        <p className="text-sm text-gray-600">Auto-investing enabled</p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">ISA Allowance</h3>
                            <Target className="w-5 h-5 text-green-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            £{investmentData.availableAllowance.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-600">Remaining for 2025/26</p>
                    </div>
                </div>

                {/* Goal Achievement Quick View */}
                {goalAchievementData.primaryGoal && (
                    <div className={`rounded-2xl p-6 shadow-sm border ${goalAchievementData.isOnTrack
                        ? 'bg-green-50 border-green-200'
                        : 'bg-amber-50 border-amber-200'}`}>
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-3">
                                {goalAchievementData.isOnTrack ? (
                                    <CheckCircle className="w-6 h-6 text-green-600" />
                                ) : (
                                    <AlertTriangle className="w-6 h-6 text-amber-600" />
                                )}
                                <h3 className="text-lg font-semibold text-gray-900">
                                    {getGoalLabel(goalAchievementData.goalType)} Status
                                </h3>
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
                                <p className="text-sm text-gray-600 mb-1">Projected Value</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    £{goalAchievementData.projectedValue.toLocaleString()}
                                </p>
                            </div>
                        </div>

                        {!goalAchievementData.isOnTrack && goalAchievementData.monthlyShortfall > 0 && (
                            <div className="mt-4 p-3 bg-white rounded-xl border border-amber-200">
                                <p className="text-sm text-amber-800">
                                    <strong>Consider increasing</strong> monthly investments by
                                    £{Math.round(goalAchievementData.monthlyShortfall)} to reach your goal on time.
                                </p>
                            </div>
                        )}
                    </div>
                )}

                {/* Performance Chart - Now with actual chart */}
                <PortfolioPerformanceChart
                    title="Portfolio Performance"
                    currentValue={investmentData.currentValue}
                    type="investment"
                />

                {/* Performance Summary */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Summary</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {Object.entries(investmentData.performance).map(([period, value]) => (
                            <div key={period} className="text-center p-3 bg-gray-50 rounded-xl">
                                <p className="text-sm text-gray-600 mb-1">
                                    {period.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                </p>
                                <p className={`font-bold ${value >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    {value >= 0 ? '+' : ''}{value}%
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
                {/* Goal Progress Summary */}
                {goalAchievementData.primaryGoal && (
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center space-x-3 mb-4">
                            {React.createElement(getGoalIcon(goalAchievementData.goalType), {
                                className: "w-5 h-5 text-blue-600"
                            })}
                            <h3 className="text-lg font-semibold text-gray-900">Goal Progress</h3>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-600">Progress to Target</span>
                                    <span className="font-medium text-gray-900">
                                        {goalAchievementData.progressToTarget.toFixed(1)}%
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-3">
                                    <div
                                        className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                                        style={{ width: `${goalAchievementData.progressToTarget}%` }}
                                    ></div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-100 space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Current Value</span>
                                    <span className="text-sm font-medium">£{investmentData.currentValue.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Target Amount</span>
                                    <span className="text-sm font-medium">£{goalAchievementData.targetAmount.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Years Remaining</span>
                                    <span className="text-sm font-medium">{goalAchievementData.yearsRemaining.toFixed(1)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Portfolio Allocation */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Holdings</h3>

                    <div className="space-y-3">
                        {investmentData.holdings.slice(0, 3).map((holding, index) => (
                            <div key={index} className="flex items-center justify-between">
                                <div className="flex-1">
                                    <h4 className="font-medium text-gray-900 text-sm">{holding.symbol}</h4>
                                    <p className="text-xs text-gray-600">{holding.allocation}%</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-semibold text-gray-900">
                                        £{holding.value.toLocaleString()}
                                    </p>
                                    <p className={`text-xs ${holding.dayChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        {holding.dayChange >= 0 ? '+' : ''}{holding.dayChange}%
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
                        View All Holdings →
                    </button>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>

                    <div className="space-y-3">
                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <Plus className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
                                <span className="font-medium text-gray-900 group-hover:text-blue-800">Add Money</span>
                            </div>
                        </button>

                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <Settings className="w-5 h-5 text-gray-600 group-hover:text-green-600" />
                                <span className="font-medium text-gray-900 group-hover:text-green-800">Rebalance Portfolio</span>
                            </div>
                        </button>

                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <Download className="w-5 h-5 text-gray-600 group-hover:text-purple-600" />
                                <span className="font-medium text-gray-900 group-hover:text-purple-800">Download Report</span>
                            </div>
                        </button>
                    </div>
                </div>

                {/* ISA Allowance Status */}
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
                    <div className="flex items-start space-x-3">
                        <Target className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div>
                            <h4 className="font-semibold text-blue-900 mb-2">ISA Allowance Tracker</h4>
                            <p className="text-sm text-blue-800 mb-3">
                                You've used £{(20000 - investmentData.availableAllowance).toLocaleString()} of your £20,000 ISA allowance for 2025/26.
                            </p>
                            <div className="w-full bg-blue-200 rounded-full h-2 mb-2">
                                <div
                                    className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                                    style={{ width: `${((20000 - investmentData.availableAllowance) / 20000) * 100}%` }}
                                ></div>
                            </div>
                            <p className="text-xs text-blue-700">
                                £{investmentData.availableAllowance.toLocaleString()} remaining
                            </p>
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
                    <div className="flex items-center space-x-3">
                        {React.createElement(getGoalIcon(goalAchievementData.goalType), {
                            className: "w-6 h-6 text-blue-600"
                        })}
                        <h3 className="text-lg font-semibold text-gray-900">
                            {getGoalLabel(goalAchievementData.goalType)} Achievement
                        </h3>
                    </div>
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
                                    <span className="text-sm text-gray-600">Target Amount</span>
                                    <span className="font-semibold text-gray-900">
                                        £{goalAchievementData.targetAmount.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Current Value</span>
                                    <span className="font-semibold text-gray-900">
                                        £{investmentData.currentValue.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Projected Final Value</span>
                                    <span className={`font-semibold ${goalAchievementData.isOnTrack ? 'text-green-600' : 'text-amber-600'}`}>
                                        £{goalAchievementData.projectedValue.toLocaleString()}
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
                            <h4 className="text-md font-semibold text-gray-900 mb-4">Investment Requirements</h4>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Current Monthly Investment</span>
                                    <span className="font-semibold text-gray-900">
                                        £{investmentData.monthlyInvestment}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Required Monthly Investment</span>
                                    <span className={`font-semibold ${goalAchievementData.isOnTrack ? 'text-green-600' : 'text-amber-600'}`}>
                                        £{Math.round(goalAchievementData.requiredMonthlyInvestment)}
                                    </span>
                                </div>

                                {goalAchievementData.monthlyShortfall > 0 && (
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600">Monthly Shortfall</span>
                                        <span className="font-semibold text-red-600">
                                            £{Math.round(goalAchievementData.monthlyShortfall)}
                                        </span>
                                    </div>
                                )}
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
                                        <p className="text-sm font-medium text-gray-900">Years to Goal</p>
                                        <p className="text-2xl font-bold text-blue-600">
                                            {goalAchievementData.yearsRemaining.toFixed(1)}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <Target className="w-5 h-5 text-purple-600" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Target Timeline</p>
                                        <p className="text-2xl font-bold text-purple-600">
                                            {goalAchievementData.targetTimeframe} years
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <Zap className="w-5 h-5 text-green-600" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Time Progress</p>
                                        <p className="text-2xl font-bold text-green-600">
                                            {goalAchievementData.timeProgressPercentage.toFixed(1)}%
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Scenario Analysis */}
                        <div className="p-4 bg-gray-50 rounded-xl">
                            <h4 className="text-md font-semibold text-gray-900 mb-3">What-If Scenarios</h4>

                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">If monthly investment increases by £100:</span>
                                    <span className="font-medium text-green-600">
                                        +£{((100 * 12 * goalAchievementData.targetTimeframe) * 1.4).toLocaleString()} at goal
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">With 2% higher returns:</span>
                                    <span className="font-medium text-blue-600">
                                        +£{(goalAchievementData.projectedValue * 0.25).toLocaleString()} at goal
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">If goal extended by 2 years:</span>
                                    <span className="font-medium text-purple-600">
                                        +£{(goalAchievementData.projectedValue * 0.3).toLocaleString()} extra time
                                    </span>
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
                        <AlertTriangle className="w-6 h-6 text-amber-600 mt-0.5" />
                        <div className="flex-1">
                            <h4 className="font-semibold text-amber-900 mb-3">Recommended Actions to Reach Your Goal</h4>

                            <div className="space-y-3">
                                {goalAchievementData.monthlyShortfall > 0 && (
                                    <div className="flex items-start space-x-2">
                                        <div className="w-2 h-2 bg-amber-600 rounded-full mt-2"></div>
                                        <p className="text-sm text-amber-800">
                                            <strong>Increase monthly investments</strong> by £{Math.round(goalAchievementData.monthlyShortfall)}
                                            to stay on track for your {getGoalLabel(goalAchievementData.goalType).toLowerCase()}.
                                        </p>
                                    </div>
                                )}

                                <div className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-amber-600 rounded-full mt-2"></div>
                                    <p className="text-sm text-amber-800">
                                        <strong>Review your portfolio allocation</strong> to ensure optimal risk/return balance
                                        for your time horizon and risk tolerance.
                                    </p>
                                </div>

                                <div className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-amber-600 rounded-full mt-2"></div>
                                    <p className="text-sm text-amber-800">
                                        <strong>Consider using your full ISA allowance</strong> to maximize tax-efficient growth
                                        - you have £{investmentData.availableAllowance.toLocaleString()} remaining this year.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 flex space-x-3">
                                <button className="btn-primary text-sm px-4 py-2">
                                    Increase Investment
                                </button>
                                <button className="btn-secondary text-sm px-4 py-2">
                                    Get Advice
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
                            <h4 className="font-semibold text-green-900 mb-2">Great Progress!</h4>
                            <p className="text-sm text-green-800">
                                You're currently on track to reach your {getGoalLabel(goalAchievementData.goalType).toLowerCase()}.
                                Continue your disciplined approach and review your progress regularly to ensure you stay on course.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

    const MonteCarloTab = () => {
        const handleParameterChange = (newParams) => {
            console.log('Investment parameters updated:', newParams);
            // You could update local state or context here if needed
        };

        return (
            <MonteCarloSimulation
                productType="investment"
                currentValue={investmentData.currentValue}
                monthlyContribution={investmentData.monthlyInvestment}
                yearsToGoal={goalAchievementData.yearsRemaining}
                targetAmount={goalAchievementData.targetAmount}
                onParameterChange={handleParameterChange}
            />
        );
    };

    const HoldingsTab = () => (
        <div className="space-y-8">
            {/* Charts Row */}
            <div className="grid lg:grid-cols-2 gap-8">
                {/* Asset Allocation Chart */}
                <AssetAllocationChart
                    data={investmentData.holdings}
                    title="Portfolio Allocation"
                />

                {/* Asset Mix Visualization */}
                <AssetMixVisualization
                    data={investmentData.holdings}
                    title="Asset Class Analysis"
                    type="investment"
                />
            </div>

            {/* Fund Performance Table */}
            <FundPerformanceTable
                data={investmentData.holdings}
                title="Holdings Performance Analysis"
                type="investment"
            />
        </div>
    );

    const PerformanceTab = () => (
        <div className="space-y-8">
            {/* Performance Chart */}
            <PortfolioPerformanceChart
                title="Detailed Performance Analysis"
                currentValue={investmentData.currentValue}
                type="investment"
                timeframe="2Y"
            />

            {/* Additional Performance Metrics */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Benchmark Comparison</h3>
                <div className="h-64 bg-gray-50 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                        <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-2">Benchmark comparison charts</p>
                        <p className="text-sm text-gray-500">Will be implemented in Phase 3 with benchmark data</p>
                    </div>
                </div>
            </div>
        </div>
    );

    const TransactionsTab = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Transactions</h3>

                <div className="space-y-4">
                    {investmentData.recentTransactions.map((transaction, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                            <div className="flex items-center space-x-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${transaction.type === 'Buy' ? 'bg-green-50' : 'bg-red-50'
                                    }`}>
                                    {transaction.type === 'Buy' ? (
                                        <TrendingUp className="w-5 h-5 text-green-600" />
                                    ) : (
                                        <TrendingDown className="w-5 h-5 text-red-600" />
                                    )}
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">
                                        {transaction.type} {transaction.symbol}
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        {transaction.units} units @ £{transaction.price.toFixed(2)}
                                    </p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className={`font-semibold ${transaction.amount < 0 ? 'text-red-600' : 'text-green-600'}`}>
                                    £{Math.abs(transaction.amount)}
                                </p>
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
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Documents & Reports</h3>

                <div className="grid md:grid-cols-2 gap-4">
                    {[
                        { name: 'ISA Annual Statement 2024', type: 'PDF', size: '1.2 MB', date: '2024-12-31' },
                        { name: 'Portfolio Report May 2025', type: 'PDF', size: '2.1 MB', date: '2025-05-31' },
                        { name: 'Tax Certificate 2024/25', type: 'PDF', size: '456 KB', date: '2025-04-06' },
                        { name: 'Fund Factsheets', type: 'PDF', size: '3.2 MB', date: '2025-05-01' }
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
            case 'holdings': return <HoldingsTab />;
            case 'performance': return <PerformanceTab />;
            case 'transactions': return <TransactionsTab />;
            case 'documents': return <DocumentsTab />;
            default: return <OverviewTab />;
        }
    };

    return (
        <ProductDetailLayout
            productName={investmentData.productName}
            productType="investment"
            provider={investmentData.provider}
            accountNumber={investmentData.accountNumber}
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

export default InvestmentDetail;