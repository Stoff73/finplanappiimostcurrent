import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BarChart3, PieChart as PieChartIcon, TrendingUp } from 'lucide-react';

const AssetMixVisualization = ({ data, title = "Asset Mix", type = "pension" }) => {
    const [chartType, setChartType] = useState('bar');

    // Style guide colors
    const COLORS = [
        '#1E3A8A', // Primary Blue
        '#3B82F6', // Secondary Blue Light
        '#10B981', // Accent Green
        '#34D399', // Accent Green Light
        '#06B6D4', // Accent Blue Bright
        '#6B7280', // Secondary Gray
        '#F59E0B', // Warning Amber
        '#DC2626'  // Error Red
    ];

    // Process data for different visualizations
    const processedData = data.map((item, index) => ({
        ...item,
        color: COLORS[index % COLORS.length],
        displayName: item.name.length > 20 ? `${item.name.substring(0, 20)}...` : item.name
    }));

    // Group assets by category for better visualization
    const assetCategories = {
        'Equity': ['Global Equity', 'UK Equity', 'US Equity', 'Emerging Markets', 'S&P 500'],
        'Bonds': ['Bond', 'Government Bond', 'Corporate Bond'],
        'Property': ['Property', 'Real Estate', 'REIT'],
        'Cash': ['Cash', 'Money Market'],
        'Alternative': ['Commodity', 'Infrastructure']
    };

    const categorizeAssets = () => {
        const categories = {};

        data.forEach(item => {
            let category = 'Other';

            for (const [cat, keywords] of Object.entries(assetCategories)) {
                if (keywords.some(keyword => item.name.includes(keyword))) {
                    category = cat;
                    break;
                }
            }

            if (!categories[category]) {
                categories[category] = { name: category, allocation: 0, value: 0, count: 0 };
            }

            categories[category].allocation += item.allocation;
            categories[category].value += item.value;
            categories[category].count += 1;
        });

        return Object.values(categories);
    };

    const categoryData = categorizeAssets();

    // Custom tooltip for bar chart
    const BarTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-md">
                    <p className="font-medium text-gray-900">{data.name}</p>
                    <p className="text-sm text-gray-600">
                        Allocation: <span className="font-semibold">{data.allocation}%</span>
                    </p>
                    <p className="text-sm text-gray-600">
                        Value: <span className="font-semibold">£{data.value.toLocaleString()}</span>
                    </p>
                    {data.performance && (
                        <p className="text-sm text-gray-600">
                            Performance: <span className={`font-semibold ${data.performance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {data.performance >= 0 ? '+' : ''}{data.performance}%
                            </span>
                        </p>
                    )}
                </div>
            );
        }
        return null;
    };

    // Custom tooltip for pie chart
    const PieTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-md">
                    <p className="font-medium text-gray-900">{data.name}</p>
                    <p className="text-sm text-gray-600">
                        Allocation: <span className="font-semibold">{data.allocation.toFixed(1)}%</span>
                    </p>
                    <p className="text-sm text-gray-600">
                        Value: <span className="font-semibold">£{data.value.toLocaleString()}</span>
                    </p>
                    <p className="text-sm text-gray-600">
                        Holdings: <span className="font-semibold">{data.count}</span>
                    </p>
                </div>
            );
        }
        return null;
    };

    const renderBarChart = () => (
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={processedData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis
                    dataKey="displayName"
                    stroke="#6b7280"
                    fontSize={12}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    tickLine={false}
                />
                <YAxis
                    stroke="#6b7280"
                    fontSize={12}
                    tickLine={false}
                    tickFormatter={(value) => `${value}%`}
                />
                <Tooltip content={<BarTooltip />} />
                <Bar
                    dataKey="allocation"
                    fill="#1E3A8A"
                    radius={[4, 4, 0, 0]}
                />
            </BarChart>
        </ResponsiveContainer>
    );

    const renderPieChart = () => (
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="allocation"
                    label={({ name, allocation }) => `${name}: ${allocation.toFixed(1)}%`}
                    labelLine={false}
                >
                    {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
            </PieChart>
        </ResponsiveContainer>
    );

    // Calculate risk metrics
    const calculateRiskMetrics = () => {
        const equityPercentage = categoryData.find(cat => cat.name === 'Equity')?.allocation || 0;
        const bondPercentage = categoryData.find(cat => cat.name === 'Bonds')?.allocation || 0;

        let riskLevel = 'Medium';
        let riskColor = 'text-yellow-600';

        if (equityPercentage > 70) {
            riskLevel = 'High';
            riskColor = 'text-red-600';
        } else if (equityPercentage < 30) {
            riskLevel = 'Low';
            riskColor = 'text-green-600';
        }

        return { riskLevel, riskColor, equityPercentage, bondPercentage };
    };

    const riskMetrics = calculateRiskMetrics();

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                <div className="flex items-center space-x-3 mb-4 sm:mb-0">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                </div>

                {/* Chart Type Selector */}
                <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
                    <button
                        onClick={() => setChartType('bar')}
                        className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-md transition-colors ${chartType === 'bar'
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }`}
                    >
                        <BarChart3 className="w-4 h-4" />
                        <span>Bar Chart</span>
                    </button>
                    <button
                        onClick={() => setChartType('pie')}
                        className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-md transition-colors ${chartType === 'pie'
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }`}
                    >
                        <PieChartIcon className="w-4 h-4" />
                        <span>Categories</span>
                    </button>
                </div>
            </div>

            {/* Risk Assessment */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <p className="text-sm text-gray-600 font-medium">Risk Level</p>
                    <p className={`text-lg font-bold ${riskMetrics.riskColor}`}>
                        {riskMetrics.riskLevel}
                    </p>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-xl">
                    <p className="text-sm text-blue-600 font-medium">Equity Allocation</p>
                    <p className="text-lg font-bold text-blue-900">
                        {riskMetrics.equityPercentage.toFixed(1)}%
                    </p>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-xl">
                    <p className="text-sm text-green-600 font-medium">Bond Allocation</p>
                    <p className="text-lg font-bold text-green-900">
                        {riskMetrics.bondPercentage.toFixed(1)}%
                    </p>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-xl">
                    <p className="text-sm text-purple-600 font-medium">Diversification</p>
                    <p className="text-lg font-bold text-purple-900">
                        {data.length} Holdings
                    </p>
                </div>
            </div>

            {/* Chart */}
            <div className="mb-6">
                {chartType === 'bar' ? renderBarChart() : renderPieChart()}
            </div>

            {/* Asset Summary */}
            <div className="border-t border-gray-100 pt-4">
                <h4 className="font-semibold text-gray-900 mb-3">
                    {chartType === 'bar' ? 'Individual Holdings' : 'Asset Categories'}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {(chartType === 'bar' ? processedData : categoryData).slice(0, 6).map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                                <div
                                    className="w-4 h-4 rounded-full"
                                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                                ></div>
                                <span className="text-sm font-medium text-gray-900">
                                    {item.displayName || item.name}
                                </span>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-semibold text-gray-900">
                                    {chartType === 'bar' ? item.allocation : item.allocation.toFixed(1)}%
                                </p>
                                <p className="text-xs text-gray-600">
                                    £{item.value.toLocaleString()}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AssetMixVisualization;