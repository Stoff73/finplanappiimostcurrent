import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductDetailLayout from './ProductDetailLayout';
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
    AlertCircle
} from 'lucide-react';

const PensionDetail = () => {
    const { provider, account } = useParams();
    const [selectedTab, setSelectedTab] = useState('overview');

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

    const tabs = [
        { id: 'overview', label: 'Overview', icon: BarChart3 },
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

                {/* Performance Chart Placeholder */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Over Time</h3>
                    <div className="h-64 bg-gray-50 rounded-xl flex items-center justify-center">
                        <div className="text-center">
                            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-600">Performance chart will be implemented in Phase 3</p>
                        </div>
                    </div>
                </div>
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
                                <span className="font-medium text-gray-900">10.8%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div className="bg-purple-600 h-3 rounded-full transition-all duration-500" style={{ width: '10.8%' }}></div>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100 space-y-3">
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Current Value</span>
                                <span className="text-sm font-medium">£{pensionData.currentValue.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Target Value</span>
                                <span className="text-sm font-medium">£{pensionData.projectedRetirementValue.toLocaleString()}</span>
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

    const FundsTab = () => (
        <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Fund Allocation</h3>

                <div className="space-y-4">
                    {pensionData.funds.map((fund, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                            <div className="flex-1">
                                <h4 className="font-medium text-gray-900">{fund.name}</h4>
                                <p className="text-sm text-gray-600">£{fund.value.toLocaleString()}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-semibold text-gray-900">{fund.allocation}%</p>
                                <p className={`text-sm ${fund.performance > 5 ? 'text-green-600' : fund.performance > 3 ? 'text-blue-600' : 'text-gray-600'}`}>
                                    +{fund.performance}% YTD
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Asset Allocation Chart</h3>
                <div className="h-64 bg-gray-50 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                        <PieChart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600">Interactive pie chart will be implemented in Phase 3</p>
                    </div>
                </div>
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