import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import ProductDetailLayout from './ProductDetailLayout';
import {
    TrendingUp,
    Calendar,
    DollarSign,
    Target,
    Settings,
    PiggyBank,
    Home,
    Plane,
    Heart,
    Shield,
    CheckCircle,
    AlertTriangle,
    Plus,
    Clock,
    Download,
    Activity
} from 'lucide-react';

const SavingsDetail = () => {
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
    const savingsData = {
        productName: 'Instant Access Savings',
        provider: provider?.charAt(0).toUpperCase() + provider?.slice(1) || 'Nationwide',
        accountNumber: account || 'SA-345678',
        currentBalance: 23500,
        interestRate: 4.2,
        monthlyDeposit: 500,
        yearToDate: {
            deposited: 6000,
            interestEarned: 982,
            totalGrowth: 6982
        },
        lastUpdate: '2025-05-29',
        accountType: 'Instant Access',
        maturityDate: null,
        minimumBalance: 1,
        recentTransactions: [
            { date: '2025-05-25', type: 'Deposit', amount: 500, balance: 23500, description: 'Monthly savings' },
            { date: '2025-05-01', type: 'Interest', amount: 82, balance: 23000, description: 'Monthly interest payment' },
            { date: '2025-04-25', type: 'Deposit', amount: 500, balance: 22918, description: 'Monthly savings' },
            { date: '2025-04-15', type: 'Withdrawal', amount: -200, balance: 22418, description: 'Emergency expense' },
            { date: '2025-04-01', type: 'Interest', amount: 78, balance: 22618, description: 'Monthly interest payment' }
        ]
    };

    // Goal Achievement Calculations
    const goalAchievementData = useMemo(() => {
        // Extract user's savings-related goals from context
        const userGoals = extractedData?.goals?.filter(goal =>
            goal.type?.some(type =>
                type.toLowerCase().includes('saving') ||
                type.toLowerCase().includes('emergency') ||
                type.toLowerCase().includes('house') ||
                type.toLowerCase().includes('holiday') ||
                type.toLowerCase().includes('deposit')
            )
        ) || [];

        // Determine primary goal based on selected goal or infer from goals
        let primaryGoal = null;
        let targetAmount = 0;
        let targetTimeframe = 2; // Default 2 years
        let goalType = 'emergency';

        if (userGoals.length > 0) {
            primaryGoal = userGoals[0];
            targetAmount = primaryGoal.amounts?.[0] || 10000; // Default target

            if (primaryGoal.timeframes && primaryGoal.timeframes.length > 0) {
                const timeframe = primaryGoal.timeframes[0];
                targetTimeframe = timeframe.unit === 'years' ? timeframe.value :
                    timeframe.unit === 'months' ? timeframe.value / 12 : 2;
            }

            // Determine goal type for calculations
            if (primaryGoal.type?.some(type => type.toLowerCase().includes('emergency'))) {
                goalType = 'emergency';
                targetAmount = targetAmount || 15000; // 3-6 months expenses
            } else if (primaryGoal.type?.some(type => type.toLowerCase().includes('house'))) {
                goalType = 'house';
                targetAmount = targetAmount || 50000; // House deposit
            } else if (primaryGoal.type?.some(type => type.toLowerCase().includes('holiday'))) {
                goalType = 'holiday';
                targetAmount = targetAmount || 5000; // Holiday fund
            }
        } else {
            // If no specific goals, assume emergency fund
            targetAmount = 15000; // 6 months emergency fund
            targetTimeframe = 2.5;
        }

        // Calculate projections based on current trajectory
        const monthsToGoal = targetTimeframe * 12;
        const monthsElapsed = 6; // Assume 6 months of saving

        // Simple future value calculation with compound interest
        const monthlyRate = (savingsData.interestRate / 100) / 12;
        const projectedValue = savingsData.currentBalance * Math.pow(1 + monthlyRate, monthsToGoal) +
            savingsData.monthlyDeposit * ((Math.pow(1 + monthlyRate, monthsToGoal) - 1) / monthlyRate);

        // Progress calculations
        const progressToTarget = (savingsData.currentBalance / targetAmount) * 100;
        const timeProgressPercentage = (monthsElapsed / monthsToGoal) * 100;
        const isOnTrack = projectedValue >= targetAmount;

        // Monthly shortfall calculation
        const remainingAmount = Math.max(targetAmount - savingsData.currentBalance, 0);
        const remainingMonths = Math.max(monthsToGoal - monthsElapsed, 1);
        const requiredMonthlyDeposit = remainingAmount / remainingMonths;
        const monthlyShortfall = Math.max(requiredMonthlyDeposit - savingsData.monthlyDeposit, 0);

        // Calculate time to reach goal at current rate
        const monthsToGoalAtCurrentRate = remainingAmount / savingsData.monthlyDeposit;
        const yearsToGoalAtCurrentRate = monthsToGoalAtCurrentRate / 12;

        return {
            primaryGoal,
            targetAmount,
            targetTimeframe,
            goalType,
            projectedValue,
            progressToTarget: Math.min(progressToTarget, 100),
            timeProgressPercentage: Math.min(timeProgressPercentage, 100),
            isOnTrack,
            monthlyShortfall,
            requiredMonthlyDeposit,
            yearsRemaining: targetTimeframe - (monthsElapsed / 12),
            yearsToGoalAtCurrentRate,
            remainingAmount
        };
    }, [extractedData, savingsData]);

    const tabs = [
        { id: 'overview', label: 'Overview', icon: PiggyBank },
        { id: 'goals', label: 'Goal Tracking', icon: Target },
        { id: 'transactions', label: 'Transactions', icon: Activity },
        { id: 'statements', label: 'Statements', icon: Download }
    ];

    const headerActions = (
        <div className="flex space-x-3">
            <button className="btn-secondary text-sm px-4 py-2">
                <Settings className="w-4 h-4 mr-2" />
                Manage Account
            </button>
            <button className="btn-primary text-sm px-4 py-2">
                <Plus className="w-4 h-4 mr-2" />
                Add Money
            </button>
        </div>
    );

    const getGoalIcon = (goalType) => {
        switch (goalType) {
            case 'house': return Home;
            case 'holiday': return Plane;
            case 'emergency': return Shield;
            case 'wedding': return Heart;
            default: return Target;
        }
    };

    const getGoalLabel = (goalType) => {
        switch (goalType) {
            case 'house': return 'House Deposit';
            case 'holiday': return 'Holiday Fund';
            case 'emergency': return 'Emergency Fund';
            case 'wedding': return 'Wedding Fund';
            default: return 'Savings Goal';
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
                            <h3 className="text-lg font-semibold text-gray-900">Current Balance</h3>
                            <PiggyBank className="w-5 h-5 text-green-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            £{savingsData.currentBalance.toLocaleString()}
                        </p>
                        <p className="text-sm text-green-600 font-medium">
                            +£{savingsData.yearToDate.interestEarned} interest this year
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Interest Rate</h3>
                            <TrendingUp className="w-5 h-5 text-blue-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            {savingsData.interestRate}%
                        </p>
                        <p className="text-sm text-gray-600">Annual interest rate</p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Monthly Deposit</h3>
                            <Calendar className="w-5 h-5 text-purple-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            £{savingsData.monthlyDeposit}
                        </p>
                        <p className="text-sm text-gray-600">Automatic transfer</p>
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
                                <p className="text-sm text-gray-600 mb-1">Time to Goal</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    {goalAchievementData.yearsToGoalAtCurrentRate.toFixed(1)} years
                                </p>
                            </div>
                        </div>

                        {!goalAchievementData.isOnTrack && goalAchievementData.monthlyShortfall > 0 && (
                            <div className="mt-4 p-3 bg-white rounded-xl border border-amber-200">
                                <p className="text-sm text-amber-800">
                                    <strong>Consider increasing</strong> monthly deposits by
                                    £{Math.round(goalAchievementData.monthlyShortfall)} to reach your goal on time.
                                </p>
                            </div>
                        )}
                    </div>
                )}

                {/* Year to Date Performance */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Year to Date Performance</h3>

                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center p-4 bg-blue-50 rounded-xl">
                            <p className="text-sm text-gray-600 mb-2">Total Deposited</p>
                            <p className="text-2xl font-bold text-blue-600">£{savingsData.yearToDate.deposited.toLocaleString()}</p>
                        </div>

                        <div className="text-center p-4 bg-green-50 rounded-xl">
                            <p className="text-sm text-gray-600 mb-2">Interest Earned</p>
                            <p className="text-2xl font-bold text-green-600">£{savingsData.yearToDate.interestEarned.toLocaleString()}</p>
                        </div>

                        <div className="text-center p-4 bg-purple-50 rounded-xl">
                            <p className="text-sm text-gray-600 mb-2">Total Growth</p>
                            <p className="text-2xl font-bold text-purple-600">£{savingsData.yearToDate.totalGrowth.toLocaleString()}</p>
                        </div>
                    </div>

                    <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                        <h4 className="font-semibold text-gray-900 mb-2">Interest Projection</h4>
                        <p className="text-sm text-gray-600 mb-1">
                            At the current rate of {savingsData.interestRate}%, you'll earn approximately:
                        </p>
                        <div className="grid grid-cols-2 gap-4 mt-3">
                            <div>
                                <p className="text-xs text-gray-500">Rest of Year</p>
                                <p className="font-semibold text-gray-900">
                                    £{Math.round((savingsData.currentBalance * (savingsData.interestRate / 100)) * (7 / 12))}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Next 12 Months</p>
                                <p className="font-semibold text-gray-900">
                                    £{Math.round(savingsData.currentBalance * (savingsData.interestRate / 100))}
                                </p>
                            </div>
                        </div>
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
                                className: "w-5 h-5 text-green-600"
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
                                        className="bg-green-600 h-3 rounded-full transition-all duration-500"
                                        style={{ width: `${goalAchievementData.progressToTarget}%` }}
                                    ></div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-100 space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Current Balance</span>
                                    <span className="text-sm font-medium">£{savingsData.currentBalance.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Target Amount</span>
                                    <span className="text-sm font-medium">£{goalAchievementData.targetAmount.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Remaining</span>
                                    <span className="text-sm font-medium">£{goalAchievementData.remainingAmount.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Account Details */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Details</h3>

                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Account Type</span>
                            <span className="text-sm font-medium text-gray-900">{savingsData.accountType}</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Interest Rate</span>
                            <span className="text-sm font-medium text-gray-900">{savingsData.interestRate}% AER</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Minimum Balance</span>
                            <span className="text-sm font-medium text-gray-900">£{savingsData.minimumBalance}</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Access</span>
                            <span className="text-sm font-medium text-gray-900">Instant</span>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>

                    <div className="space-y-3">
                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <Plus className="w-5 h-5 text-gray-600 group-hover:text-green-600" />
                                <span className="font-medium text-gray-900 group-hover:text-green-800">Add Money</span>
                            </div>
                        </button>

                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <Settings className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
                                <span className="font-medium text-gray-900 group-hover:text-blue-800">Set Up Standing Order</span>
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

                {/* Rate Comparison */}
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
                    <div className="flex items-start space-x-3">
                        <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div>
                            <h4 className="font-semibold text-blue-900 mb-2">Competitive Rate</h4>
                            <p className="text-sm text-blue-800 mb-2">
                                Your {savingsData.interestRate}% rate is competitive in the current market.
                            </p>
                            <p className="text-xs text-blue-700">
                                We'll monitor rates and let you know if better options become available.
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
                            className: "w-6 h-6 text-green-600"
                        })}
                        <h3 className="text-lg font-semibold text-gray-900">
                            {getGoalLabel(goalAchievementData.goalType)} Progress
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
                                    <span className="text-sm text-gray-600">Current Balance</span>
                                    <span className="font-semibold text-gray-900">
                                        £{savingsData.currentBalance.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Remaining to Save</span>
                                    <span className={`font-semibold ${goalAchievementData.remainingAmount > 0 ? 'text-amber-600' : 'text-green-600'}`}>
                                        £{goalAchievementData.remainingAmount.toLocaleString()}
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
                            <h4 className="text-md font-semibold text-gray-900 mb-4">Savings Requirements</h4>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Current Monthly Deposit</span>
                                    <span className="font-semibold text-gray-900">
                                        £{savingsData.monthlyDeposit}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Required Monthly Deposit</span>
                                    <span className={`font-semibold ${goalAchievementData.isOnTrack ? 'text-green-600' : 'text-amber-600'}`}>
                                        £{Math.round(goalAchievementData.requiredMonthlyDeposit)}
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
                            <h4 className="text-md font-semibold text-gray-900 mb-4">Timeline Analysis</h4>

                            <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                    <Clock className="w-5 h-5 text-blue-600" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Target Timeline</p>
                                        <p className="text-2xl font-bold text-blue-600">
                                            {goalAchievementData.targetTimeframe} years
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <Target className="w-5 h-5 text-green-600" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">At Current Rate</p>
                                        <p className="text-2xl font-bold text-green-600">
                                            {goalAchievementData.yearsToGoalAtCurrentRate.toFixed(1)} years
                                        </p>
                                    </div>
                                </div>

                                {!goalAchievementData.isOnTrack && (
                                    <div className="flex items-center space-x-3">
                                        <AlertTriangle className="w-5 h-5 text-amber-600" />
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">Timeline Difference</p>
                                            <p className="text-2xl font-bold text-amber-600">
                                                +{(goalAchievementData.yearsToGoalAtCurrentRate - goalAchievementData.targetTimeframe).toFixed(1)} years
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Interest Impact */}
                        <div className="p-4 bg-gray-50 rounded-xl">
                            <h4 className="text-md font-semibold text-gray-900 mb-3">Interest Impact</h4>

                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Interest earned to date:</span>
                                    <span className="font-medium text-green-600">
                                        £{savingsData.yearToDate.interestEarned}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Projected interest by goal:</span>
                                    <span className="font-medium text-blue-600">
                                        £{Math.round((savingsData.currentBalance + (savingsData.monthlyDeposit * goalAchievementData.targetTimeframe * 12)) * (savingsData.interestRate / 100) * goalAchievementData.targetTimeframe)}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Interest contribution to goal:</span>
                                    <span className="font-medium text-purple-600">
                                        {((Math.round((savingsData.currentBalance + (savingsData.monthlyDeposit * goalAchievementData.targetTimeframe * 12)) * (savingsData.interestRate / 100) * goalAchievementData.targetTimeframe) / goalAchievementData.targetAmount) * 100).toFixed(1)}%
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Recommendations */}
            {!goalAchievementData.isOnTrack && goalAchievementData.monthlyShortfall > 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                    <div className="flex items-start space-x-3">
                        <AlertTriangle className="w-6 h-6 text-amber-600 mt-0.5" />
                        <div className="flex-1">
                            <h4 className="font-semibold text-amber-900 mb-3">Recommended Actions to Reach Your Goal</h4>

                            <div className="space-y-3">
                                <div className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-amber-600 rounded-full mt-2"></div>
                                    <p className="text-sm text-amber-800">
                                        <strong>Increase monthly deposits</strong> by £{Math.round(goalAchievementData.monthlyShortfall)}
                                        to reach your {getGoalLabel(goalAchievementData.goalType).toLowerCase()} on time.
                                    </p>
                                </div>

                                <div className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-amber-600 rounded-full mt-2"></div>
                                    <p className="text-sm text-amber-800">
                                        <strong>Set up automatic transfers</strong> to ensure consistent saving without having
                                        to remember monthly deposits.
                                    </p>
                                </div>

                                <div className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-amber-600 rounded-full mt-2"></div>
                                    <p className="text-sm text-amber-800">
                                        <strong>Review your budget</strong> to identify areas where you could redirect
                                        money towards your savings goal.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 flex space-x-3">
                                <button className="btn-primary text-sm px-4 py-2">
                                    Increase Deposit
                                </button>
                                <button className="btn-secondary text-sm px-4 py-2">
                                    Get Savings Advice
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {goalAchievementData.progressToTarget >= 100 && (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                    <div className="flex items-start space-x-3">
                        <CheckCircle className="w-6 h-6 text-green-600 mt-0.5" />
                        <div>
                            <h4 className="font-semibold text-green-900 mb-2">Congratulations! Goal Achieved!</h4>
                            <p className="text-sm text-green-800">
                                You've successfully reached your {getGoalLabel(goalAchievementData.goalType).toLowerCase()}.
                                Consider setting a new savings goal or exploring investment options for further growth.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

    const TransactionsTab = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Transactions</h3>

                <div className="space-y-4">
                    {savingsData.recentTransactions.map((transaction, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                            <div className="flex items-center space-x-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${transaction.type === 'Deposit' ? 'bg-green-50' :
                                        transaction.type === 'Interest' ? 'bg-blue-50' : 'bg-red-50'
                                    }`}>
                                    {transaction.type === 'Deposit' ? (
                                        <Plus className="w-5 h-5 text-green-600" />
                                    ) : transaction.type === 'Interest' ? (
                                        <TrendingUp className="w-5 h-5 text-blue-600" />
                                    ) : (
                                        <DollarSign className="w-5 h-5 text-red-600" />
                                    )}
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">{transaction.type}</h4>
                                    <p className="text-sm text-gray-600">{transaction.description}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className={`font-semibold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    {transaction.amount > 0 ? '+' : ''}£{Math.abs(transaction.amount)}
                                </p>
                                <p className="text-sm text-gray-600">
                                    Balance: £{transaction.balance.toLocaleString()}
                                </p>
                                <p className="text-xs text-gray-500">{transaction.date}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const StatementsTab = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Account Statements</h3>

                <div className="grid md:grid-cols-2 gap-4">
                    {[
                        { name: 'May 2025 Statement', type: 'PDF', size: '245 KB', date: '2025-05-31' },
                        { name: 'April 2025 Statement', type: 'PDF', size: '238 KB', date: '2025-04-30' },
                        { name: 'March 2025 Statement', type: 'PDF', size: '251 KB', date: '2025-03-31' },
                        { name: 'Annual Summary 2024', type: 'PDF', size: '1.2 MB', date: '2024-12-31' }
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
            case 'transactions': return <TransactionsTab />;
            case 'statements': return <StatementsTab />;
            default: return <OverviewTab />;
        }
    };

    return (
        <ProductDetailLayout
            productName={savingsData.productName}
            productType="savings"
            provider={savingsData.provider}
            accountNumber={savingsData.accountNumber}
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

export default SavingsDetail;