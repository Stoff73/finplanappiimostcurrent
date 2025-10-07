import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Calendar, TrendingUp } from 'lucide-react';

const PortfolioPerformanceChart = ({
    title = "Portfolio Performance",
    currentValue,
    type = "pension",
    timeframe = "1Y"
}) => {
    const [selectedTimeframe, setSelectedTimeframe] = useState(timeframe);

    // Generate mock historical data based on current value
    const generateHistoricalData = (timeframe, currentValue) => {
        const months = {
            '3M': 3,
            '6M': 6,
            '1Y': 12,
            '2Y': 24,
            '5Y': 60
        };

        const monthCount = months[timeframe] || 12;
        const data = [];

        // Calculate starting value (assuming 7% annual growth)
        const annualGrowthRate = 0.07;
        const monthlyGrowthRate = Math.pow(1 + annualGrowthRate, 1 / 12) - 1;

        for (let i = monthCount; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);

            // Add some volatility to make it more realistic
            const volatility = (Math.random() - 0.5) * 0.02; // ±1% volatility
            const baseValue = currentValue / Math.pow(1 + monthlyGrowthRate, i);
            const adjustedValue = baseValue * (1 + volatility);

            // Calculate contributions (assuming regular monthly contributions)
            const contributionsValue = type === 'pension' ? i * 400 : i * 250;

            data.push({
                month: date.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }),
                value: Math.round(adjustedValue),
                contributions: Math.round(baseValue - contributionsValue),
                growth: Math.round(adjustedValue - (baseValue - contributionsValue))
            });
        }

        return data.reverse();
    };

    const data = generateHistoricalData(selectedTimeframe, currentValue);

    const timeframeOptions = ['3M', '6M', '1Y', '2Y', '5Y'];

    // Custom tooltip
    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-md">
                    <p className="font-medium text-gray-900 mb-2">{label}</p>
                    <div className="space-y-1">
                        <p className="text-sm">
                            <span className="text-blue-600">Total Value: </span>
                            <span className="font-semibold">£{payload[0].value.toLocaleString()}</span>
                        </p>
                        {type === 'pension' && payload[1] && (
                            <>
                                <p className="text-sm">
                                    <span className="text-green-600">Contributions: </span>
                                    <span className="font-semibold">£{payload[1].value.toLocaleString()}</span>
                                </p>
                                <p className="text-sm">
                                    <span className="text-purple-600">Growth: </span>
                                    <span className="font-semibold">£{payload[2]?.value.toLocaleString()}</span>
                                </p>
                            </>
                        )}
                    </div>
                </div>
            );
        }
        return null;
    };

    // Calculate performance metrics
    const firstValue = data[0]?.value || 0;
    const lastValue = data[data.length - 1]?.value || 0;
    const totalReturn = lastValue - firstValue;
    const totalReturnPercent = firstValue > 0 ? ((totalReturn / firstValue) * 100) : 0;

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                <div className="flex items-center space-x-3 mb-4 sm:mb-0">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                </div>

                {/* Timeframe Selector */}
                <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-gray-600" />
                    <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
                        {timeframeOptions.map((option) => (
                            <button
                                key={option}
                                onClick={() => setSelectedTimeframe(option)}
                                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${selectedTimeframe === option
                                        ? 'bg-white text-blue-600 shadow-sm'
                                        : 'text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Performance Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-3 bg-blue-50 rounded-xl">
                    <p className="text-sm text-blue-600 font-medium">Current Value</p>
                    <p className="text-lg font-bold text-blue-900">
                        £{lastValue.toLocaleString()}
                    </p>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-xl">
                    <p className="text-sm text-green-600 font-medium">Total Return</p>
                    <p className={`text-lg font-bold ${totalReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {totalReturn >= 0 ? '+' : ''}£{totalReturn.toLocaleString()}
                    </p>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-xl">
                    <p className="text-sm text-purple-600 font-medium">Return %</p>
                    <p className={`text-lg font-bold ${totalReturnPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {totalReturnPercent >= 0 ? '+' : ''}{totalReturnPercent.toFixed(1)}%
                    </p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <p className="text-sm text-gray-600 font-medium">Timeframe</p>
                    <p className="text-lg font-bold text-gray-900">{selectedTimeframe}</p>
                </div>
            </div>

            {/* Chart */}
            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                        <XAxis
                            dataKey="month"
                            stroke="#6b7280"
                            fontSize={12}
                            tickLine={false}
                        />
                        <YAxis
                            stroke="#6b7280"
                            fontSize={12}
                            tickLine={false}
                            tickFormatter={(value) => `£${(value / 1000).toFixed(0)}k`}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />

                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#1E3A8A"
                            strokeWidth={3}
                            dot={{ fill: '#1E3A8A', strokeWidth: 2, r: 4 }}
                            name="Total Value"
                        />

                        {type === 'pension' && (
                            <>
                                <Line
                                    type="monotone"
                                    dataKey="contributions"
                                    stroke="#10B981"
                                    strokeWidth={2}
                                    strokeDasharray="5 5"
                                    dot={false}
                                    name="Contributions"
                                />
                                <Line
                                    type="monotone"
                                    dataKey="growth"
                                    stroke="#8B5CF6"
                                    strokeWidth={2}
                                    strokeDasharray="5 5"
                                    dot={false}
                                    name="Growth"
                                />
                            </>
                        )}
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Chart Legend */}
            <div className="mt-4 flex flex-wrap justify-center gap-6 text-sm">
                <div className="flex items-center space-x-2">
                    <div className="w-3 h-0.5 bg-blue-800"></div>
                    <span className="text-gray-600">Total Value</span>
                </div>
                {type === 'pension' && (
                    <>
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-0.5 bg-green-500 border-dashed border-t"></div>
                            <span className="text-gray-600">Contributions</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-3 h-0.5 bg-purple-500 border-dashed border-t"></div>
                            <span className="text-gray-600">Growth</span>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default PortfolioPerformanceChart;