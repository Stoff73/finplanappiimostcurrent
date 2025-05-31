import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductDetailLayout from './ProductDetailLayout';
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
    Plus
} from 'lucide-react';

const InvestmentDetail = () => {
    const { provider, account } = useParams();
    const [selectedTab, setSelectedTab] = useState('overview');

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

    const tabs = [
        { id: 'overview', label: 'Overview', icon: BarChart3 },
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

                {/* Performance Chart Placeholder */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">Portfolio Performance</h3>
                        <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-600">Risk Level:</span>
                            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                                {investmentData.riskLevel}
                            </span>
                        </div>
                    </div>
                    <div className="h-64 bg-gray-50 rounded-xl flex items-center justify-center">
                        <div className="text-center">
                            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-600">Performance chart will be implemented in Phase 3</p>
                        </div>
                    </div>
                </div>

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

    const HoldingsTab = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Your Holdings</h3>
                    <button className="btn-primary text-sm px-4 py-2">
                        <Plus className="w-4 h-4 mr-2" />
                        Add New Holding
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 px-4 font-semibold text-gray-900">Fund</th>
                                <th className="text-right py-3 px-4 font-semibold text-gray-900">Units</th>
                                <th className="text-right py-3 px-4 font-semibold text-gray-900">Avg Price</th>
                                <th className="text-right py-3 px-4 font-semibold text-gray-900">Current Price</th>
                                <th className="text-right py-3 px-4 font-semibold text-gray-900">Value</th>
                                <th className="text-right py-3 px-4 font-semibold text-gray-900">Return</th>
                                <th className="text-right py-3 px-4 font-semibold text-gray-900">Day Change</th>
                            </tr>
                        </thead>
                        <tbody>
                            {investmentData.holdings.map((holding, index) => (
                                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="py-4 px-4">
                                        <div>
                                            <p className="font-medium text-gray-900">{holding.symbol}</p>
                                            <p className="text-sm text-gray-600">{holding.name}</p>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 text-right text-gray-900">{holding.units}</td>
                                    <td className="py-4 px-4 text-right text-gray-900">£{holding.averagePrice.toFixed(2)}</td>
                                    <td className="py-4 px-4 text-right text-gray-900">£{holding.currentPrice.toFixed(2)}</td>
                                    <td className="py-4 px-4 text-right font-semibold text-gray-900">
                                        £{holding.value.toLocaleString()}
                                    </td>
                                    <td className={`py-4 px-4 text-right font-medium ${holding.totalReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        {holding.totalReturn >= 0 ? '+' : ''}{holding.totalReturn}%
                                    </td>
                                    <td className={`py-4 px-4 text-right font-medium ${holding.dayChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        {holding.dayChange >= 0 ? '+' : ''}{holding.dayChange}%
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );

    const PerformanceTab = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance Analysis</h3>
                <div className="h-96 bg-gray-50 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                        <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-2">Interactive performance charts and analysis</p>
                        <p className="text-sm text-gray-500">Will be implemented in Phase 3 with benchmarking</p>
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