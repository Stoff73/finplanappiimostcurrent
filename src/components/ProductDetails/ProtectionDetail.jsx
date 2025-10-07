import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import ProductDetailLayout from './ProductDetailLayout';
import {
    Shield,
    Heart,
    Users,
    Home,
    DollarSign,
    Clock,
    CheckCircle,
    AlertTriangle,
    TrendingUp,
    Calendar,
    Download,
    Settings,
    Phone,
    FileText,
    Plus,
    Info,
    Target
} from 'lucide-react';

const ProtectionDetail = () => {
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
    const protectionData = {
        productName: 'Life & Critical Illness Cover',
        provider: provider?.charAt(0).toUpperCase() + provider?.slice(1) || 'Aviva',
        accountNumber: account || 'LIC-567890',
        policies: [
            {
                type: 'Life Insurance',
                coverAmount: 250000,
                monthlyPremium: 28.50,
                status: 'Active',
                startDate: '2023-01-15',
                endDate: '2048-01-15',
                beneficiaries: ['Sarah Johnson (Spouse)', 'Emma Johnson (Child)', 'James Johnson (Child)']
            },
            {
                type: 'Critical Illness',
                coverAmount: 100000,
                monthlyPremium: 17.00,
                status: 'Active',
                startDate: '2023-01-15',
                endDate: '2048-01-15',
                beneficiaries: ['Policy Holder']
            }
        ],
        totalMonthlyPremium: 45.50,
        totalCoverAmount: 350000,
        lastUpdate: '2025-05-29',
        claims: [],
        renewalDate: '2026-01-15',
        recentChanges: [
            { date: '2025-01-15', type: 'Premium Review', description: 'Annual premium review - no change required' },
            { date: '2024-06-20', type: 'Beneficiary Update', description: 'Added James Johnson as beneficiary' },
            { date: '2024-01-15', type: 'Premium Review', description: 'Premium increased by 2.5% due to age' }
        ]
    };

    // Goal Achievement Calculations for Protection
    const goalAchievementData = useMemo(() => {
        // Extract user's protection-related data
        const userIncome = extractedData?.income?.reduce((total, income) => {
            let annualAmount = income.amounts?.[0] || 0;
            // Assume monthly income if not specified, convert to annual
            return total + (annualAmount * 12);
        }, 0) || 60000; // Default assumption

        const userExpenses = extractedData?.expenses?.reduce((total, expense) => {
            let monthlyAmount = expense.amounts?.[0] || 0;
            // Convert to annual
            return total + (monthlyAmount * 12);
        }, 0) || 30000; // Default assumption

        // Calculate protection needs
        const dependents = 2; // Mock - would come from user data
        const yearsOfProtection = 20; // Until children are independent
        const mortgageOutstanding = 180000; // Mock data
        const emergencyFund = 20000; // 6 months expenses

        // Standard protection calculation
        const incomeReplacement = userIncome * yearsOfProtection * 0.7; // 70% income replacement
        const totalProtectionNeeded = incomeReplacement + mortgageOutstanding + emergencyFund;

        // Current coverage analysis
        const currentLifeCover = protectionData.policies.find(p => p.type === 'Life Insurance')?.coverAmount || 0;
        const currentCriticalIllnessCover = protectionData.policies.find(p => p.type === 'Critical Illness')?.coverAmount || 0;
        const totalCurrentCover = currentLifeCover + currentCriticalIllnessCover;

        // Gap analysis
        const coverageGap = Math.max(totalProtectionNeeded - currentLifeCover, 0); // Only consider life insurance for main gap
        const coverageRatio = (currentLifeCover / totalProtectionNeeded) * 100;
        const isAdequate = coverageRatio >= 80; // 80% or more is considered adequate

        // Cost analysis
        const annualPremiumCost = protectionData.totalMonthlyPremium * 12;
        const premiumAsPercentageOfIncome = (annualPremiumCost / userIncome) * 100;
        const isAffordable = premiumAsPercentageOfIncome <= 5; // 5% of income is typically affordable

        // Life stage analysis
        const ageGroup = 'young_family'; // Mock - would be calculated from user data
        const recommendedCoverageByAge = {
            'young_single': userIncome * 5,
            'young_family': userIncome * 10,
            'established_family': userIncome * 8,
            'pre_retirement': userIncome * 3
        };

        const recommendedCoverage = recommendedCoverageByAge[ageGroup] || totalProtectionNeeded;
        const meetsRecommendation = currentLifeCover >= recommendedCoverage;

        return {
            userIncome,
            userExpenses,
            dependents,
            totalProtectionNeeded,
            currentLifeCover,
            currentCriticalIllnessCover,
            totalCurrentCover,
            coverageGap,
            coverageRatio: Math.min(coverageRatio, 100),
            isAdequate,
            annualPremiumCost,
            premiumAsPercentageOfIncome,
            isAffordable,
            recommendedCoverage,
            meetsRecommendation,
            incomeReplacement,
            mortgageOutstanding,
            emergencyFund
        };
    }, [extractedData, protectionData]);

    const tabs = [
        { id: 'overview', label: 'Overview', icon: Shield },
        { id: 'coverage', label: 'Coverage Analysis', icon: Target },
        { id: 'policies', label: 'Policy Details', icon: FileText },
        { id: 'claims', label: 'Claims', icon: Heart },
        { id: 'documents', label: 'Documents', icon: Download }
    ];

    const headerActions = (
        <div className="flex space-x-3">
            <button className="btn-secondary text-sm px-4 py-2">
                <Phone className="w-4 h-4 mr-2" />
                Contact Advisor
            </button>
            <button className="btn-primary text-sm px-4 py-2">
                <Plus className="w-4 h-4 mr-2" />
                Add Coverage
            </button>
        </div>
    );

    const OverviewTab = () => (
        <div className="grid lg:grid-cols-3 gap-8">
            {/* Key Metrics */}
            <div className="lg:col-span-2 space-y-6">
                {/* Coverage Cards */}
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Total Coverage</h3>
                            <Shield className="w-5 h-5 text-blue-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            £{protectionData.totalCoverAmount.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-600">Active protection</p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Monthly Premium</h3>
                            <Calendar className="w-5 h-5 text-purple-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            £{protectionData.totalMonthlyPremium}
                        </p>
                        <p className="text-sm text-gray-600">
                            {goalAchievementData.premiumAsPercentageOfIncome.toFixed(1)}% of income
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Coverage Status</h3>
                            <Target className="w-5 h-5 text-green-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            {goalAchievementData.coverageRatio.toFixed(0)}%
                        </p>
                        <p className="text-sm text-gray-600">Of recommended level</p>
                    </div>
                </div>

                {/* Coverage Adequacy Assessment */}
                <div className={`rounded-2xl p-6 shadow-sm border ${goalAchievementData.isAdequate
                    ? 'bg-green-50 border-green-200'
                    : 'bg-amber-50 border-amber-200'}`}>
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                            {goalAchievementData.isAdequate ? (
                                <CheckCircle className="w-6 h-6 text-green-600" />
                            ) : (
                                <AlertTriangle className="w-6 h-6 text-amber-600" />
                            )}
                            <h3 className="text-lg font-semibold text-gray-900">Protection Assessment</h3>
                        </div>
                        <button
                            onClick={() => setSelectedTab('coverage')}
                            className="text-sm font-medium text-blue-600 hover:text-blue-700"
                        >
                            View Details →
                        </button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Current Life Cover</p>
                            <p className="text-2xl font-bold text-gray-900">
                                £{goalAchievementData.currentLifeCover.toLocaleString()}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Recommended Level</p>
                            <p className="text-2xl font-bold text-gray-900">
                                £{goalAchievementData.recommendedCoverage.toLocaleString()}
                            </p>
                        </div>
                    </div>

                    {!goalAchievementData.isAdequate && goalAchievementData.coverageGap > 0 && (
                        <div className="mt-4 p-3 bg-white rounded-xl border border-amber-200">
                            <p className="text-sm text-amber-800">
                                <strong>Coverage gap identified:</strong> Consider increasing life insurance by
                                £{goalAchievementData.coverageGap.toLocaleString()} to adequately protect your family.
                            </p>
                        </div>
                    )}
                </div>

                {/* Policy Overview */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Policies</h3>

                    <div className="space-y-4">
                        {protectionData.policies.map((policy, index) => (
                            <div key={index} className="p-4 border border-gray-200 rounded-xl">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center space-x-3">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${policy.type === 'Life Insurance' ? 'bg-blue-50' : 'bg-purple-50'
                                            }`}>
                                            {policy.type === 'Life Insurance' ? (
                                                <Heart className="w-5 h-5 text-blue-600" />
                                            ) : (
                                                <Shield className="w-5 h-5 text-purple-600" />
                                            )}
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-gray-900">{policy.type}</h4>
                                            <p className="text-sm text-gray-600">
                                                {policy.status} • Expires {new Date(policy.endDate).getFullYear()}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-gray-900">
                                            £{policy.coverAmount.toLocaleString()}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            £{policy.monthlyPremium}/month
                                        </p>
                                    </div>
                                </div>

                                <div className="text-sm text-gray-600">
                                    <span className="font-medium">Beneficiaries:</span> {policy.beneficiaries.join(', ')}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
                {/* Protection Needs Summary */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Protection Needs</h3>

                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-gray-600">Coverage Adequacy</span>
                                <span className="font-medium text-gray-900">
                                    {goalAchievementData.coverageRatio.toFixed(0)}%
                                </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div
                                    className={`h-3 rounded-full transition-all duration-500 ${goalAchievementData.coverageRatio >= 80 ? 'bg-green-500' :
                                            goalAchievementData.coverageRatio >= 60 ? 'bg-amber-500' :
                                                'bg-red-500'
                                        }`}
                                    style={{ width: `${goalAchievementData.coverageRatio}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100 space-y-3">
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Current Cover</span>
                                <span className="text-sm font-medium">£{goalAchievementData.currentLifeCover.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Recommended</span>
                                <span className="text-sm font-medium">£{goalAchievementData.recommendedCoverage.toLocaleString()}</span>
                            </div>
                            {goalAchievementData.coverageGap > 0 && (
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Gap</span>
                                    <span className="text-sm font-medium text-red-600">
                                        £{goalAchievementData.coverageGap.toLocaleString()}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Cost Analysis */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Cost Analysis</h3>

                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Monthly Premium</span>
                            <span className="text-sm font-medium text-gray-900">£{protectionData.totalMonthlyPremium}</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Annual Cost</span>
                            <span className="text-sm font-medium text-gray-900">
                                £{goalAchievementData.annualPremiumCost.toLocaleString()}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-sm text-gray-600">% of Income</span>
                            <span className={`text-sm font-medium ${goalAchievementData.isAffordable ? 'text-green-600' : 'text-amber-600'
                                }`}>
                                {goalAchievementData.premiumAsPercentageOfIncome.toFixed(1)}%
                            </span>
                        </div>
                    </div>

                    <div className={`mt-4 p-3 rounded-xl ${goalAchievementData.isAffordable ? 'bg-green-50 border border-green-200' : 'bg-amber-50 border border-amber-200'
                        }`}>
                        <p className={`text-sm ${goalAchievementData.isAffordable ? 'text-green-800' : 'text-amber-800'
                            }`}>
                            {goalAchievementData.isAffordable
                                ? 'Your premiums are within affordable limits (under 5% of income).'
                                : 'Consider reviewing your coverage options to reduce costs.'
                            }
                        </p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>

                    <div className="space-y-3">
                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <Plus className="w-5 h-5 text-gray-600 group-hover:text-green-600" />
                                <span className="font-medium text-gray-900 group-hover:text-green-800">Increase Coverage</span>
                            </div>
                        </button>

                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <Users className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
                                <span className="font-medium text-gray-900 group-hover:text-blue-800">Update Beneficiaries</span>
                            </div>
                        </button>

                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <Phone className="w-5 h-5 text-gray-600 group-hover:text-purple-600" />
                                <span className="font-medium text-gray-900 group-hover:text-purple-800">Contact Advisor</span>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Renewal Reminder */}
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
                    <div className="flex items-start space-x-3">
                        <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div>
                            <h4 className="font-semibold text-blue-900 mb-2">Renewal Due</h4>
                            <p className="text-sm text-blue-800 mb-2">
                                Your policies renew on {new Date(protectionData.renewalDate).toLocaleDateString()}.
                            </p>
                            <p className="text-xs text-blue-700">
                                Review your coverage needs annually to ensure adequate protection.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const CoverageAnalysisTab = () => (
        <div className="space-y-8">
            {/* Coverage Needs Analysis */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Protection Needs Analysis</h3>
                    <div className="flex items-center space-x-2">
                        {goalAchievementData.isAdequate ? (
                            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                                Adequate Coverage
                            </span>
                        ) : (
                            <span className="px-3 py-1 bg-amber-100 text-amber-800 text-sm font-medium rounded-full">
                                Needs Review
                            </span>
                        )}
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-md font-semibold text-gray-900 mb-4">Coverage Requirements</h4>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                                    <span className="text-sm text-gray-600">Income Replacement (20 years)</span>
                                    <span className="font-semibold text-gray-900">
                                        £{goalAchievementData.incomeReplacement.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                                    <span className="text-sm text-gray-600">Mortgage Outstanding</span>
                                    <span className="font-semibold text-gray-900">
                                        £{goalAchievementData.mortgageOutstanding.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                                    <span className="text-sm text-gray-600">Emergency Fund</span>
                                    <span className="font-semibold text-gray-900">
                                        £{goalAchievementData.emergencyFund.toLocaleString()}
                                    </span>
                                </div>

                                <div className="border-t pt-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-semibold text-gray-900">Total Protection Needed</span>
                                        <span className="font-bold text-lg text-gray-900">
                                            £{goalAchievementData.totalProtectionNeeded.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-md font-semibold text-gray-900 mb-4">Current vs Required</h4>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Current Life Cover</span>
                                    <span className="font-semibold text-gray-900">
                                        £{goalAchievementData.currentLifeCover.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Total Protection Needed</span>
                                    <span className="font-semibold text-gray-900">
                                        £{goalAchievementData.totalProtectionNeeded.toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Coverage Gap</span>
                                    <span className={`font-semibold ${goalAchievementData.coverageGap > 0 ? 'text-red-600' : 'text-green-600'}`}>
                                        {goalAchievementData.coverageGap > 0
                                            ? `£${goalAchievementData.coverageGap.toLocaleString()}`
                                            : 'Fully Covered'
                                        }
                                    </span>
                                </div>

                                <div className="pt-2">
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-gray-600">Coverage Adequacy</span>
                                        <span className="font-medium text-gray-900">
                                            {goalAchievementData.coverageRatio.toFixed(1)}%
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-4">
                                        <div
                                            className={`h-4 rounded-full transition-all duration-500 ${goalAchievementData.coverageRatio >= 80 ? 'bg-green-500' :
                                                    goalAchievementData.coverageRatio >= 60 ? 'bg-amber-500' :
                                                        'bg-red-500'
                                                }`}
                                            style={{ width: `${goalAchievementData.coverageRatio}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h4 className="text-md font-semibold text-gray-900 mb-4">Family Circumstances</h4>

                            <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                    <DollarSign className="w-5 h-5 text-green-600" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Annual Income</p>
                                        <p className="text-lg font-bold text-green-600">
                                            £{goalAchievementData.userIncome.toLocaleString()}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <Users className="w-5 h-5 text-blue-600" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Dependents</p>
                                        <p className="text-lg font-bold text-blue-600">{goalAchievementData.dependents}</p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <Home className="w-5 h-5 text-purple-600" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Mortgage Outstanding</p>
                                        <p className="text-lg font-bold text-purple-600">
                                            £{goalAchievementData.mortgageOutstanding.toLocaleString()}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-3">
                                    <Clock className="w-5 h-5 text-orange-600" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">Protection Period</p>
                                        <p className="text-lg font-bold text-orange-600">20 years</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Affordability Analysis */}
                        <div className="p-4 bg-gray-50 rounded-xl">
                            <h4 className="text-md font-semibold text-gray-900 mb-3">Affordability Check</h4>

                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Current premiums:</span>
                                    <span className="font-medium text-gray-900">
                                        £{goalAchievementData.annualPremiumCost}/year
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">As % of income:</span>
                                    <span className={`font-medium ${goalAchievementData.isAffordable ? 'text-green-600' : 'text-amber-600'}`}>
                                        {goalAchievementData.premiumAsPercentageOfIncome.toFixed(1)}%
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Recommended max:</span>
                                    <span className="font-medium text-gray-600">5.0% of income</span>
                                </div>

                                <div className={`mt-3 p-2 rounded-lg text-xs ${goalAchievementData.isAffordable
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-amber-100 text-amber-800'
                                    }`}>
                                    {goalAchievementData.isAffordable
                                        ? '✓ Premiums are affordable based on income'
                                        : '⚠ Consider reviewing premium costs vs coverage needs'
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recommendations */}
            {!goalAchievementData.isAdequate && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                    <div className="flex items-start space-x-3">
                        <AlertTriangle className="w-6 h-6 text-amber-600 mt-0.5" />
                        <div className="flex-1">
                            <h4 className="font-semibold text-amber-900 mb-3">Protection Recommendations</h4>

                            <div className="space-y-3">
                                {goalAchievementData.coverageGap > 0 && (
                                    <div className="flex items-start space-x-2">
                                        <div className="w-2 h-2 bg-amber-600 rounded-full mt-2"></div>
                                        <p className="text-sm text-amber-800">
                                            <strong>Increase life insurance</strong> by £{goalAchievementData.coverageGap.toLocaleString()}
                                            to adequately protect your family's financial security.
                                        </p>
                                    </div>
                                )}

                                <div className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-amber-600 rounded-full mt-2"></div>
                                    <p className="text-sm text-amber-800">
                                        <strong>Review beneficiaries</strong> to ensure they're up to date with any changes
                                        in your family circumstances.
                                    </p>
                                </div>

                                <div className="flex items-start space-x-2">
                                    <div className="w-2 h-2 bg-amber-600 rounded-full mt-2"></div>
                                    <p className="text-sm text-amber-800">
                                        <strong>Consider critical illness cover</strong> to protect against income loss due to
                                        serious illness that doesn't result in death.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 flex space-x-3">
                                <button className="btn-primary text-sm px-4 py-2">
                                    Get Quote
                                </button>
                                <button className="btn-secondary text-sm px-4 py-2">
                                    Speak to Advisor
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {goalAchievementData.isAdequate && (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                    <div className="flex items-start space-x-3">
                        <CheckCircle className="w-6 h-6 text-green-600 mt-0.5" />
                        <div>
                            <h4 className="font-semibold text-green-900 mb-2">Well Protected!</h4>
                            <p className="text-sm text-green-800">
                                Your current protection levels appear adequate for your family's needs.
                                Remember to review annually or when your circumstances change.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

    const PoliciesTab = () => (
        <div className="space-y-8">
            {protectionData.policies.map((policy, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${policy.type === 'Life Insurance' ? 'bg-blue-50' : 'bg-purple-50'
                                }`}>
                                {policy.type === 'Life Insurance' ? (
                                    <Heart className="w-5 h-5 text-blue-600" />
                                ) : (
                                    <Shield className="w-5 h-5 text-purple-600" />
                                )}
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900">{policy.type}</h3>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${policy.status === 'Active'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                            {policy.status}
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-3">Policy Details</h4>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-600">Cover Amount</span>
                                        <span className="font-semibold text-gray-900">£{policy.coverAmount.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-600">Monthly Premium</span>
                                        <span className="font-semibold text-gray-900">£{policy.monthlyPremium}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-600">Policy Start</span>
                                        <span className="font-semibold text-gray-900">
                                            {new Date(policy.startDate).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-600">Policy End</span>
                                        <span className="font-semibold text-gray-900">
                                            {new Date(policy.endDate).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-3">Beneficiaries</h4>
                                <div className="space-y-2">
                                    {policy.beneficiaries.map((beneficiary, idx) => (
                                        <div key={idx} className="flex items-center space-x-2">
                                            <Users className="w-4 h-4 text-gray-400" />
                                            <span className="text-sm text-gray-900">{beneficiary}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );

    const ClaimsTab = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Claims History</h3>

                {protectionData.claims.length === 0 ? (
                    <div className="text-center py-8">
                        <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">No Claims</h4>
                        <p className="text-gray-600">You haven't made any claims on your protection policies.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {protectionData.claims.map((claim, index) => (
                            <div key={index} className="p-4 border border-gray-200 rounded-xl">
                                {/* Claims would be rendered here */}
                            </div>
                        ))}
                    </div>
                )}

                <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                    <h4 className="font-semibold text-blue-900 mb-2">Need to Make a Claim?</h4>
                    <p className="text-sm text-blue-800 mb-3">
                        Contact our claims team 24/7 for immediate assistance.
                    </p>
                    <button className="btn-primary text-sm px-4 py-2">
                        <Phone className="w-4 h-4 mr-2" />
                        Contact Claims Team
                    </button>
                </div>
            </div>
        </div>
    );

    const DocumentsTab = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Policy Documents</h3>

                <div className="grid md:grid-cols-2 gap-4">
                    {[
                        { name: 'Life Insurance Policy Schedule', type: 'PDF', size: '1.8 MB', date: '2023-01-15' },
                        { name: 'Critical Illness Policy Schedule', type: 'PDF', size: '1.2 MB', date: '2023-01-15' },
                        { name: 'Annual Statement 2024', type: 'PDF', size: '890 KB', date: '2024-12-31' },
                        { name: 'Policy Terms & Conditions', type: 'PDF', size: '3.2 MB', date: '2023-01-15' }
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
            case 'coverage': return <CoverageAnalysisTab />;
            case 'policies': return <PoliciesTab />;
            case 'claims': return <ClaimsTab />;
            case 'documents': return <DocumentsTab />;
            default: return <OverviewTab />;
        }
    };

    return (
        <ProductDetailLayout
            productName={protectionData.productName}
            productType="protection"
            provider={protectionData.provider}
            accountNumber={protectionData.accountNumber}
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

export default ProtectionDetail;