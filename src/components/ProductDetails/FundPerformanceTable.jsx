import React, { useState } from 'react';
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const FundPerformanceTable = ({ data, title = "Fund Performance", type = "pension" }) => {
    const [sortBy, setSortBy] = useState('allocation');
    const [sortOrder, setSortOrder] = useState('desc');

    // Sort data based on current sort settings
    const sortedData = [...data].sort((a, b) => {
        let aValue = a[sortBy];
        let bValue = b[sortBy];

        if (typeof aValue === 'string') {
            aValue = aValue.toLowerCase();
            bValue = bValue.toLowerCase();
        }

        if (sortOrder === 'asc') {
            return aValue > bValue ? 1 : -1;
        } else {
            return aValue < bValue ? 1 : -1;
        }
    });

    const handleSort = (field) => {
        if (sortBy === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(field);
            setSortOrder('desc');
        }
    };

    const SortIcon = ({ field }) => {
        if (sortBy !== field) return null;
        return sortOrder === 'asc' ? (
            <ArrowUpRight className="w-4 h-4 ml-1" />
        ) : (
            <ArrowDownRight className="w-4 h-4 ml-1" />
        );
    };

    const getPerformanceColor = (performance) => {
        if (performance >= 8) return 'text-green-600';
        if (performance >= 5) return 'text-blue-600';
        if (performance >= 3) return 'text-yellow-600';
        return 'text-red-600';
    };

    const getPerformanceIcon = (performance) => {
        return performance >= 0 ? (
            <TrendingUp className="w-4 h-4" />
        ) : (
            <TrendingDown className="w-4 h-4" />
        );
    };

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                <div className="text-sm text-gray-600">
                    {data.length} {type === 'pension' ? 'funds' : 'holdings'}
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b-2 border-gray-200">
                            <th className="text-left py-4 px-4 font-semibold text-gray-900">
                                <button
                                    onClick={() => handleSort('name')}
                                    className="flex items-center hover:text-blue-600 transition-colors"
                                >
                                    Fund Name
                                    <SortIcon field="name" />
                                </button>
                            </th>

                            {type === 'investment' && (
                                <th className="text-right py-4 px-4 font-semibold text-gray-900">
                                    <button
                                        onClick={() => handleSort('units')}
                                        className="flex items-center justify-end hover:text-blue-600 transition-colors"
                                    >
                                        Units
                                        <SortIcon field="units" />
                                    </button>
                                </th>
                            )}

                            <th className="text-right py-4 px-4 font-semibold text-gray-900">
                                <button
                                    onClick={() => handleSort('allocation')}
                                    className="flex items-center justify-end hover:text-blue-600 transition-colors"
                                >
                                    Allocation
                                    <SortIcon field="allocation" />
                                </button>
                            </th>

                            <th className="text-right py-4 px-4 font-semibold text-gray-900">
                                <button
                                    onClick={() => handleSort('value')}
                                    className="flex items-center justify-end hover:text-blue-600 transition-colors"
                                >
                                    Value
                                    <SortIcon field="value" />
                                </button>
                            </th>

                            <th className="text-right py-4 px-4 font-semibold text-gray-900">
                                <button
                                    onClick={() => handleSort('performance')}
                                    className="flex items-center justify-end hover:text-blue-600 transition-colors"
                                >
                                    Performance
                                    <SortIcon field="performance" />
                                </button>
                            </th>

                            {type === 'investment' && (
                                <th className="text-right py-4 px-4 font-semibold text-gray-900">
                                    <button
                                        onClick={() => handleSort('dayChange')}
                                        className="flex items-center justify-end hover:text-blue-600 transition-colors"
                                    >
                                        Day Change
                                        <SortIcon field="dayChange" />
                                    </button>
                                </th>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {sortedData.map((item, index) => (
                            <tr
                                key={index}
                                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                            >
                                <td className="py-4 px-4">
                                    <div>
                                        <p className="font-medium text-gray-900">
                                            {item.symbol || item.name}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            {item.symbol ? item.name : `${item.allocation}% allocation`}
                                        </p>
                                    </div>
                                </td>

                                {type === 'investment' && (
                                    <td className="py-4 px-4 text-right text-gray-900">
                                        {item.units}
                                    </td>
                                )}

                                <td className="py-4 px-4 text-right">
                                    <div className="flex items-center justify-end space-x-2">
                                        <span className="font-semibold text-gray-900">
                                            {item.allocation}%
                                        </span>
                                        <div className="w-16 bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                                                style={{ width: `${Math.min(item.allocation, 100)}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </td>

                                <td className="py-4 px-4 text-right font-semibold text-gray-900">
                                    £{item.value.toLocaleString()}
                                </td>

                                <td className="py-4 px-4 text-right">
                                    <div className={`flex items-center justify-end space-x-1 ${getPerformanceColor(item.performance || item.totalReturn)}`}>
                                        {getPerformanceIcon(item.performance || item.totalReturn)}
                                        <span className="font-medium">
                                            {item.performance || item.totalReturn >= 0 ? '+' : ''}
                                            {(item.performance || item.totalReturn)}%
                                        </span>
                                    </div>
                                </td>

                                {type === 'investment' && (
                                    <td className="py-4 px-4 text-right">
                                        <span className={`font-medium ${item.dayChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                            {item.dayChange >= 0 ? '+' : ''}{item.dayChange}%
                                        </span>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Summary Footer */}
            <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                        <p className="text-sm text-gray-600">Total Value</p>
                        <p className="text-lg font-bold text-gray-900">
                            £{data.reduce((sum, item) => sum + item.value, 0).toLocaleString()}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Avg Performance</p>
                        <p className={`text-lg font-bold ${getPerformanceColor(
                            data.reduce((sum, item) => sum + (item.performance || item.totalReturn), 0) / data.length
                        )}`}>
                            +{(data.reduce((sum, item) => sum + (item.performance || item.totalReturn), 0) / data.length).toFixed(1)}%
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Best Performer</p>
                        <p className="text-lg font-bold text-green-600">
                            +{Math.max(...data.map(item => item.performance || item.totalReturn)).toFixed(1)}%
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Holdings Count</p>
                        <p className="text-lg font-bold text-gray-900">{data.length}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FundPerformanceTable;