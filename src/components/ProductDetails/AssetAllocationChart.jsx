import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const AssetAllocationChart = ({ data, title = "Asset Allocation", showLegend = true }) => {
    // Style guide colors for different allocations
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

    // Format data for the chart
    const chartData = data.map((item, index) => ({
        name: item.name,
        value: item.allocation,
        actualValue: item.value,
        color: COLORS[index % COLORS.length]
    }));

    // Custom tooltip
    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-md">
                    <p className="font-medium text-gray-900">{data.name}</p>
                    <p className="text-sm text-gray-600">
                        Allocation: <span className="font-semibold">{data.value}%</span>
                    </p>
                    {data.actualValue && (
                        <p className="text-sm text-gray-600">
                            Value: <span className="font-semibold">£{data.actualValue.toLocaleString()}</span>
                        </p>
                    )}
                </div>
            );
        }
        return null;
    };

    // Custom legend
    const CustomLegend = ({ payload }) => (
        <div className="flex flex-wrap justify-center gap-4 mt-4">
            {payload.map((entry, index) => (
                <div key={index} className="flex items-center space-x-2">
                    <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: entry.color }}
                    ></div>
                    <span className="text-sm text-gray-700">{entry.value}</span>
                </div>
            ))}
        </div>
    );

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>

            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={120}
                            paddingAngle={2}
                            dataKey="value"
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                        {showLegend && <Legend content={<CustomLegend />} />}
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* Summary below chart */}
            <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                        <p className="text-sm text-gray-600">Total Holdings</p>
                        <p className="text-lg font-bold text-gray-900">{data.length}</p>
                    </div>
                    <div className="text-center">
                        <p className="text-sm text-gray-600">Total Value</p>
                        <p className="text-lg font-bold text-gray-900">
                            £{data.reduce((sum, item) => sum + (item.value || 0), 0).toLocaleString()}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AssetAllocationChart;