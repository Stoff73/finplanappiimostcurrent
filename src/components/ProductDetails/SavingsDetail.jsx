import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductDetailLayout from './ProductDetailLayout';
import {
    PiggyBank,
    Calendar,
    DollarSign,
    Target,
    Settings,
    BarChart3,
    Activity,
    Download,
    Info,
    Plus,
    ArrowUpRight,
    ArrowDownLeft
} from 'lucide-react';

const SavingsDetail = () => {
    const { provider, account } = useParams();
    const [selectedTab, setSelectedTab] = useState('overview');

    // Mock data - in real implementation, this would come from API/context
    const savingsData = {
        productName: 'Instant Access Savings',
        provider: provider?.charAt(0).toUpperCase() + provider?.slice(1) || 'Nationwide',
        accountNumber: account || 'SA-345678',
        currentBalance: 23500,
        interestRate: 4.2,
        interestEarned: 82,
        interestEarnedThisYear: 890,
        monthlyDeposit: 500,
        lastUpdate: '2025-05-29',
        accountType: 'Easy Access',
        goals: [
            { name: 'Emergency Fund', target: 18000, current: 18000, status: 'complete' },
            { name: 'Holiday Fund', target: 5000, current: 3500, status: 'in-progress' },
            { name: 'Car Replacement', target: 15000, current: 2000, status: 'in-progress' }
        ],
        recentTransactions: [
            { date: '2025-05-28', type: 'Interest', amount: 8.20, description: 'Monthly interest payment', balance: 23500 },
            { date: '2025-05-15', type: 'Deposit', amount: 500, description: 'Standing order deposit', balance: 23491.80 },
            { date: '2025-05-10', type: 'Withdrawal', amount: -200, description: 'ATM withdrawal', balance: 22991.80 },
            { date: '2025-05-01', type: 'Deposit', amount: 1000, description: 'Transfer from current account', balance: 23191.80 },
            { date: '2025-04-28', type: 'Interest', amount: 7.95, description: 'Monthly interest payment', balance: 22191.80 }
        ],
        interestHistory: [
            { month: 'May 2025', amount: 8.20, rate: 4.2, balance: 23500 },
            { month: 'Apr 2025', amount: 7.95, rate: 4.2, balance: 22800 },
            { month: 'Mar 2025', amount: 7.68, rate: 4.2, balance: 22100 },
            { month: 'Feb 2025', amount: 7.42, rate: 4.2, balance: 21400 },
            { month: 'Jan 2025', amount: 7.15, rate: 4.2, balance: 20700 }
        ]
    };

    const tabs = [
        { id: 'overview', label: 'Overview', icon: BarChart3 },
        { id: 'goals', label: 'Savings Goals', icon: Target },
        { id: 'transactions', label: 'Transactions', icon: Activity },
        { id: 'interest', label: 'Interest History', icon: PiggyBank },
        { id: 'documents', label: 'Documents', icon: Download }
    ];

    const headerActions = (
        <div className="flex space-x-3">
            <button className="btn-secondary text-sm px-4 py-2">
                <Settings className="w-4 h-4 mr-2" />
                Account Settings
            </button>
            <button className="btn-primary text-sm px-4 py-2">
                <Plus className="w-4 h-4 mr-2" />
                Add Money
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
                            <h3 className="text-lg font-semibold text-gray-900">Current Balance</h3>
                            <PiggyBank className="w-5 h-5 text-green-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            £{savingsData.currentBalance.toLocaleString()}
                        </p>
                        <p className="text-sm text-green-600 font-medium">+£{savingsData.interestEarned} this month</p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Interest Rate</h3>
                            <BarChart3 className="w-5 h-5 text-blue-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            {savingsData.interestRate}%
                        </p>
                        <p className="text-sm text-gray-600">AER (gross/net)</p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Interest This Year</h3>
                            <Calendar className="w-5 h-5 text-purple-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            £{savingsData.interestEarnedThisYear}
                        </p>
                        <p className="text-sm text-gray-600">2025 tax year</p>
                    </div>
                </div>

                {/* Balance Chart Placeholder */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Balance Growth Over Time</h3>
                    <div className="h-64 bg-gray-50 rounded-xl flex items-center justify-center">
                        <div className="text-center">
                            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-600">Balance growth chart will be implemented in Phase 3</p>
                        </div>
                    </div>
                </div>

                {/* Account Information */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h3>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Account Type</span>
                                <span className="font-medium text-gray-900">{savingsData.accountType}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Interest Rate</span>
                                <span className="font-medium text-gray-900">{savingsData.interestRate}% AER</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Interest Paid</span>
                                <span className="font-medium text-gray-900">Monthly</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Minimum Balance</span>
                                <span className="font-medium text-gray-900">£1</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Access</span>
                                <span className="font-medium text-gray-900">Instant</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Withdrawals</span>
                                <span className="font-medium text-gray-900">Unlimited</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">FSCS Protection</span>
                                <span className="font-medium text-gray-900">Up to £85,000</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Online Banking</span>
                                <span className="font-medium text-gray-900">Available</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
                {/* Savings Goals Summary */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Savings Goals</h3>

                    <div className="space-y-4">
                        {savingsData.goals.slice(0, 2).map((goal, index) => (
                            <div key={index} className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-sm font-medium text-gray-900">{goal.name}</span>
                                    <span className="text-sm text-gray-600">
                                        £{goal.current.toLocaleString()} / £{goal.target.toLocaleString()}
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className={`h-2 rounded-full transition-all duration-500 ${goal.status === 'complete' ? 'bg-green-600' : 'bg-blue-600'
                                            }`}
                                        style={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
                        View All Goals →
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
                                <Target className="w-5 h-5 text-gray-600 group-hover:text-green-600" />
                                <span className="font-medium text-gray-900 group-hover:text-green-800">Set Savings Goal</span>
                            </div>
                        </button>

                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <Calendar className="w-5 h-5 text-gray-600 group-hover:text-purple-600" />
                                <span className="font-medium text-gray-900 group-hover:text-purple-800">Set Up Standing Order</span>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Interest Calculator */}
                <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                    <div className="flex items-start space-x-3">
                        <PiggyBank className="w-5 h-5 text-green-600 mt-0.5" />
                        <div>
                            <h4 className="font-semibold text-green-900 mb-2">Interest Projection</h4>
                            <p className="text-sm text-green-800 mb-3">
                                At the current rate of {savingsData.interestRate}%, you'll earn approximately £{Math.round(savingsData.currentBalance * savingsData.interestRate / 100)} in interest this year.
                            </p>
                            <button className="text-sm font-medium text-green-900 hover:text-green-800 underline">
                                View Interest Calculator
                            </button>
                        </div>
                    </div>
                </div>

                {/* Rate Alert */}
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
                    <div className="flex items-start space-x-3">
                        <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div>
                            <h4 className="font-semibold text-blue-900 mb-2">Rate Alert</h4>
                            <p className="text-sm text-blue-800 mb-3">
                                We'll notify you if better savings rates become available that match your needs.
                            </p>
                            <button className="text-sm font-medium text-blue-900 hover:text-blue-800 underline">
                                Set Up Rate Alerts
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const GoalsTab = () => (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Your Savings Goals</h3>
                <button className="btn-primary text-sm px-4 py-2">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Goal
                </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savingsData.goals.map((goal, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="font-semibold text-gray-900">{goal.name}</h4>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${goal.status === 'complete'
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-blue-100 text-blue-800'
                                }`}>
                                {goal.status === 'complete' ? 'Complete' : 'In Progress'}
                            </span>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-600">Progress</span>
                                    <span className="font-medium">
                                        £{goal.current.toLocaleString()} / £{goal.target.toLocaleString()}
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-3">
                                    <div
                                        className={`h-3 rounded-full transition-all duration-500 ${goal.status === 'complete' ? 'bg-green-600' : 'bg-blue-600'
                                            }`}
                                        style={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%` }}
                                    ></div>
                                </div>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Completion</span>
                                <span className="text-sm font-medium">
                                    {Math.round((goal.current / goal.target) * 100)}%
                                </span>
                            </div>

                            {goal.status !== 'complete' && (
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-600">Remaining</span>
                                    <span className="text-sm font-medium text-blue-600">
                                        £{(goal.target - goal.current).toLocaleString()}
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="mt-6 pt-4 border-t border-gray-100">
                            <button className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium">
                                {goal.status === 'complete' ? 'View Details' : 'Update Goal'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    const TransactionsTab = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
                    <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                        Download Statement
                    </button>
                </div>

                <div className="space-y-4">
                    {savingsData.recentTransactions.map((transaction, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                            <div className="flex items-center space-x-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${transaction.type === 'Deposit' ? 'bg-green-50' :
                                        transaction.type === 'Interest' ? 'bg-blue-50' : 'bg-red-50'
                                    }`}>
                                    {transaction.type === 'Deposit' ? (
                                        <ArrowDownLeft className="w-5 h-5 text-green-600" />
                                    ) : transaction.type === 'Interest' ? (
                                        <PiggyBank className="w-5 h-5 text-blue-600" />
                                    ) : (
                                        <ArrowUpRight className="w-5 h-5 text-red-600" />
                                    )}
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">{transaction.type}</h4>
                                    <p className="text-sm text-gray-600">{transaction.description}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className={`font-semibold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    {transaction.amount > 0 ? '+' : ''}£{Math.abs(transaction.amount).toLocaleString()}
                                </p>
                                <p className="text-sm text-gray-600">{transaction.date}</p>
                                <p className="text-xs text-gray-500">Balance: £{transaction.balance.toLocaleString()}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const InterestTab = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Interest Payment History</h3>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 px-4 font-semibold text-gray-900">Month</th>
                                <th className="text-right py-3 px-4 font-semibold text-gray-900">Interest Rate</th>
                                <th className="text-right py-3 px-4 font-semibold text-gray-900">Average Balance</th>
                                <th className="text-right py-3 px-4 font-semibold text-gray-900">Interest Earned</th>
                            </tr>
                        </thead>
                        <tbody>
                            {savingsData.interestHistory.map((entry, index) => (
                                <tr key={index} className="border-b border-gray-100">
                                    <td className="py-4 px-4 font-medium text-gray-900">{entry.month}</td>
                                    <td className="py-4 px-4 text-right text-gray-900">{entry.rate}%</td>
                                    <td className="py-4 px-4 text-right text-gray-900">£{entry.balance.toLocaleString()}</td>
                                    <td className="py-4 px-4 text-right font-semibold text-green-600">
                                        £{entry.amount.toFixed(2)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200">
                    <div className="flex items-center justify-between">
                        <div>
                            <h4 className="font-semibold text-green-900">Total Interest Earned (2025)</h4>
                            <p className="text-sm text-green-700">Year to date earnings</p>
                        </div>
                        <p className="text-2xl font-bold text-green-600">
                            £{savingsData.interestEarnedThisYear.toLocaleString()}
                        </p>
                    </div>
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
                        { name: 'May 2025 Statement', type: 'PDF', size: '245 KB', date: '2025-05-31' },
                        { name: 'April 2025 Statement', type: 'PDF', size: '238 KB', date: '2025-04-30' },
                        { name: 'Annual Summary 2024', type: 'PDF', size: '1.2 MB', date: '2024-12-31' },
                        { name: 'Interest Certificate 2024', type: 'PDF', size: '156 KB', date: '2025-01-15' },
                        { name: 'Terms & Conditions', type: 'PDF', size: '2.1 MB', date: '2024-09-01' },
                        { name: 'FSCS Information', type: 'PDF', size: '890 KB', date: '2024-04-01' }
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
            case 'goals': return <GoalsTab />;
            case 'transactions': return <TransactionsTab />;
            case 'interest': return <InterestTab />;
            case 'documents': return <DocumentsTab />;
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