import React, { useState, useMemo, useCallback } from 'react';
import {
    TrendingUp,
    TrendingDown,
    Target,
    DollarSign,
    Calendar,
    BarChart3,
    Settings,
    RefreshCw,
    AlertTriangle,
    CheckCircle,
    Info,
    Sliders
} from 'lucide-react';

const MonteCarloSimulation = ({
    productType = 'investment', // 'investment' or 'pension'
    currentValue = 0,
    monthlyContribution = 0,
    yearsToGoal = 10,
    targetAmount = 100000,
    onParameterChange = () => { }
}) => {
    // Simulation parameters
    const [simulationParams, setSimulationParams] = useState({
        annualReturn: 7.0, // Base expected return %
        volatility: 15.0, // Annual volatility %
        inflationRate: 2.5, // Annual inflation %
        contributionGrowthRate: 3.0, // Annual contribution increase %
        simulations: 10000, // Number of Monte Carlo runs
        confidenceLevel: 95 // Confidence interval
    });

    // User adjustable parameters
    const [userParams, setUserParams] = useState({
        currentValue: currentValue,
        monthlyContribution: monthlyContribution,
        yearsToGoal: yearsToGoal,
        targetAmount: targetAmount
    });

    // Advanced scenario parameters
    const [scenarioParams, setScenarioParams] = useState({
        marketCrashProbability: 0.15, // 15% chance of major market crash
        crashSeverity: -30, // -30% in crash year
        recoveryYears: 2, // Years to recover from crash
        contributionGapProbability: 0.10, // 10% chance of missing contributions
        contributionGapDuration: 6 // Months of missed contributions
    });

    // Run Monte Carlo simulation
    const simulationResults = useMemo(() => {
        console.log('🎲 Running Monte Carlo simulation with params:', userParams, simulationParams);

        const results = [];
        const { simulations } = simulationParams;
        const { currentValue, monthlyContribution, yearsToGoal, targetAmount } = userParams;
        const { annualReturn, volatility, inflationRate, contributionGrowthRate } = simulationParams;
        const { marketCrashProbability, crashSeverity, recoveryYears, contributionGapProbability, contributionGapDuration } = scenarioParams;

        for (let sim = 0; sim < simulations; sim++) {
            let portfolioValue = currentValue;
            let currentMonthlyContrib = monthlyContribution;
            let crashRecoveryCounter = 0;
            let isInRecovery = false;

            for (let year = 1; year <= yearsToGoal; year++) {
                // Market scenario for this year
                let yearlyReturn = annualReturn / 100;

                // Check for market crash
                const crashOccurs = Math.random() < marketCrashProbability && !isInRecovery;
                if (crashOccurs) {
                    yearlyReturn = crashSeverity / 100;
                    isInRecovery = true;
                    crashRecoveryCounter = recoveryYears;
                } else if (isInRecovery && crashRecoveryCounter > 0) {
                    // Recovery year - higher than normal returns
                    yearlyReturn = (annualReturn * 1.2) / 100;
                    crashRecoveryCounter--;
                    if (crashRecoveryCounter === 0) {
                        isInRecovery = false;
                    }
                } else {
                    // Normal market volatility
                    const randomFactor = (Math.random() - 0.5) * 2; // -1 to 1
                    const volatilityAdjustment = randomFactor * (volatility / 100);
                    yearlyReturn = (annualReturn / 100) + volatilityAdjustment;
                }

                // Apply inflation to target amount (real purchasing power)
                const inflationAdjustedTarget = targetAmount * Math.pow(1 + inflationRate / 100, year);

                // Check for contribution gaps
                let effectiveMonthlyContrib = currentMonthlyContrib;
                if (Math.random() < contributionGapProbability) {
                    // Some months with no contributions
                    const gapMonths = Math.min(contributionGapDuration, 12);
                    effectiveMonthlyContrib = currentMonthlyContrib * (12 - gapMonths) / 12;
                }

                // Calculate portfolio growth for the year
                const monthlyReturn = Math.pow(1 + yearlyReturn, 1 / 12) - 1;

                for (let month = 1; month <= 12; month++) {
                    // Add monthly contribution first
                    portfolioValue += effectiveMonthlyContrib;
                    // Apply monthly return
                    portfolioValue *= (1 + monthlyReturn);
                }

                // Increase contribution for next year (if applicable)
                currentMonthlyContrib *= (1 + contributionGrowthRate / 100);
            }

            // Final inflation adjustment
            const finalInflationAdjustedTarget = targetAmount * Math.pow(1 + inflationRate / 100, yearsToGoal);

            results.push({
                finalValue: portfolioValue,
                realValue: portfolioValue / Math.pow(1 + inflationRate / 100, yearsToGoal), // Real purchasing power
                targetAmount: finalInflationAdjustedTarget,
                achievedGoal: portfolioValue >= finalInflationAdjustedTarget,
                surplus: portfolioValue - finalInflationAdjustedTarget
            });
        }

        // Sort results for percentile calculations
        results.sort((a, b) => a.finalValue - b.finalValue);

        // Calculate statistics
        const finalValues = results.map(r => r.finalValue);
        const realValues = results.map(r => r.realValue);
        const successCount = results.filter(r => r.achievedGoal).length;
        const successRate = (successCount / simulations) * 100;

        const getPercentile = (arr, percentile) => {
            const index = Math.floor((percentile / 100) * arr.length);
            return arr[Math.min(index, arr.length - 1)];
        };

        const stats = {
            successRate,
            successCount,
            totalSimulations: simulations,
            medianValue: getPercentile(finalValues, 50),
            percentile10: getPercentile(finalValues, 10),
            percentile25: getPercentile(finalValues, 25),
            percentile75: getPercentile(finalValues, 75),
            percentile90: getPercentile(finalValues, 90),
            meanValue: finalValues.reduce((a, b) => a + b, 0) / simulations,
            medianRealValue: getPercentile(realValues, 50),
            worstCase: Math.min(...finalValues),
            bestCase: Math.max(...finalValues),
            confidenceInterval: {
                lower: getPercentile(finalValues, (100 - simulationParams.confidenceLevel) / 2),
                upper: getPercentile(finalValues, 100 - (100 - simulationParams.confidenceLevel) / 2)
            }
        };

        console.log('📊 Monte Carlo results:', stats);
        return { results, stats };
    }, [userParams, simulationParams, scenarioParams]);

    // Update user parameters
    const updateUserParam = useCallback((param, value) => {
        setUserParams(prev => ({
            ...prev,
            [param]: parseFloat(value) || 0
        }));
        onParameterChange({ ...userParams, [param]: parseFloat(value) || 0 });
    }, [userParams, onParameterChange]);

    // Update simulation parameters
    const updateSimulationParam = useCallback((param, value) => {
        setSimulationParams(prev => ({
            ...prev,
            [param]: parseFloat(value) || 0
        }));
    }, []);

    // Update scenario parameters
    const updateScenarioParam = useCallback((param, value) => {
        setScenarioParams(prev => ({
            ...prev,
            [param]: parseFloat(value) || 0
        }));
    }, []);

    const { stats } = simulationResults;

    // Generate chart data for probability distribution
    const chartData = useMemo(() => {
        const { results } = simulationResults;
        const buckets = 50;
        const min = Math.min(...results.map(r => r.finalValue));
        const max = Math.max(...results.map(r => r.finalValue));
        const bucketSize = (max - min) / buckets;

        const histogram = new Array(buckets).fill(0);

        results.forEach(result => {
            const bucketIndex = Math.min(Math.floor((result.finalValue - min) / bucketSize), buckets - 1);
            histogram[bucketIndex]++;
        });

        return histogram.map((count, index) => ({
            value: min + (index + 0.5) * bucketSize,
            count,
            probability: (count / results.length) * 100
        }));
    }, [simulationResults]);

    return (
        <div className="space-y-8">
            {/* Header with Key Results */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                        <BarChart3 className="w-6 h-6 text-blue-600" />
                        <h3 className="text-lg font-semibold text-gray-900">Monte Carlo Simulation</h3>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">{simulationParams.simulations.toLocaleString()} simulations</span>
                        <RefreshCw className="w-4 h-4 text-gray-400" />
                    </div>
                </div>

                {/* Success Rate Display */}
                <div className={`p-6 rounded-xl mb-6 ${stats.successRate >= 80 ? 'bg-green-50 border border-green-200' :
                    stats.successRate >= 60 ? 'bg-amber-50 border border-amber-200' :
                        'bg-red-50 border border-red-200'}`}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            {stats.successRate >= 80 ? (
                                <CheckCircle className="w-8 h-8 text-green-600" />
                            ) : stats.successRate >= 60 ? (
                                <AlertTriangle className="w-8 h-8 text-amber-600" />
                            ) : (
                                <AlertTriangle className="w-8 h-8 text-red-600" />
                            )}
                            <div>
                                <h4 className="text-xl font-bold text-gray-900">
                                    {stats.successRate.toFixed(1)}% Success Rate
                                </h4>
                                <p className="text-sm text-gray-600">
                                    Probability of reaching £{userParams.targetAmount.toLocaleString()} goal
                                </p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-600">Successful scenarios</p>
                            <p className="text-lg font-bold text-gray-900">
                                {stats.successCount.toLocaleString()} / {stats.totalSimulations.toLocaleString()}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Key Statistics Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                        <h5 className="text-sm font-medium text-blue-900 mb-1">Median Outcome</h5>
                        <p className="text-xl font-bold text-blue-800">
                            £{stats.medianValue.toLocaleString()}
                        </p>
                        <p className="text-xs text-blue-600">50th percentile</p>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                        <h5 className="text-sm font-medium text-green-900 mb-1">Optimistic Scenario</h5>
                        <p className="text-xl font-bold text-green-800">
                            £{stats.percentile75.toLocaleString()}
                        </p>
                        <p className="text-xs text-green-600">75th percentile</p>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                        <h5 className="text-sm font-medium text-amber-900 mb-1">Pessimistic Scenario</h5>
                        <p className="text-xl font-bold text-amber-800">
                            £{stats.percentile25.toLocaleString()}
                        </p>
                        <p className="text-xs text-amber-600">25th percentile</p>
                    </div>

                    <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                        <h5 className="text-sm font-medium text-purple-900 mb-1">Confidence Range</h5>
                        <p className="text-lg font-bold text-purple-800">
                            £{stats.confidenceInterval.lower.toLocaleString()}
                        </p>
                        <p className="text-xs text-purple-600">
                            to £{stats.confidenceInterval.upper.toLocaleString()}
                        </p>
                    </div>
                </div>
            </div>

            {/* Interactive Parameter Controls */}
            <div className="grid lg:grid-cols-2 gap-8">
                {/* Basic Parameters */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center space-x-3 mb-6">
                        <Sliders className="w-5 h-5 text-blue-600" />
                        <h4 className="text-lg font-semibold text-gray-900">Adjust Your Parameters</h4>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Current Value: £{userParams.currentValue.toLocaleString()}
                            </label>
                            <input
                                type="range"
                                min="0"
                                max="200000"
                                step="1000"
                                value={userParams.currentValue}
                                onChange={(e) => updateUserParam('currentValue', e.target.value)}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>£0</span>
                                <span>£200k</span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Monthly Contribution: £{userParams.monthlyContribution}
                            </label>
                            <input
                                type="range"
                                min="0"
                                max="2000"
                                step="50"
                                value={userParams.monthlyContribution}
                                onChange={(e) => updateUserParam('monthlyContribution', e.target.value)}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>£0</span>
                                <span>£2,000</span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Years to Goal: {userParams.yearsToGoal}
                            </label>
                            <input
                                type="range"
                                min="1"
                                max="50"
                                step="1"
                                value={userParams.yearsToGoal}
                                onChange={(e) => updateUserParam('yearsToGoal', e.target.value)}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>1 year</span>
                                <span>50 years</span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Target Amount: £{userParams.targetAmount.toLocaleString()}
                            </label>
                            <input
                                type="range"
                                min="10000"
                                max="1000000"
                                step="5000"
                                value={userParams.targetAmount}
                                onChange={(e) => updateUserParam('targetAmount', e.target.value)}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>£10k</span>
                                <span>£1M</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Advanced Market Parameters */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center space-x-3 mb-6">
                        <Settings className="w-5 h-5 text-gray-600" />
                        <h4 className="text-lg font-semibold text-gray-900">Market Assumptions</h4>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Expected Annual Return: {simulationParams.annualReturn}%
                            </label>
                            <input
                                type="range"
                                min="2"
                                max="15"
                                step="0.5"
                                value={simulationParams.annualReturn}
                                onChange={(e) => updateSimulationParam('annualReturn', e.target.value)}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>2%</span>
                                <span>15%</span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Market Volatility: {simulationParams.volatility}%
                            </label>
                            <input
                                type="range"
                                min="5"
                                max="30"
                                step="1"
                                value={simulationParams.volatility}
                                onChange={(e) => updateSimulationParam('volatility', e.target.value)}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>5%</span>
                                <span>30%</span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Inflation Rate: {simulationParams.inflationRate}%
                            </label>
                            <input
                                type="range"
                                min="1"
                                max="6"
                                step="0.1"
                                value={simulationParams.inflationRate}
                                onChange={(e) => updateSimulationParam('inflationRate', e.target.value)}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>1%</span>
                                <span>6%</span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Contribution Growth: {simulationParams.contributionGrowthRate}%
                            </label>
                            <input
                                type="range"
                                min="0"
                                max="8"
                                step="0.5"
                                value={simulationParams.contributionGrowthRate}
                                onChange={(e) => updateSimulationParam('contributionGrowthRate', e.target.value)}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>0%</span>
                                <span>8%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Probability Distribution Chart */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h4 className="text-lg font-semibold text-gray-900 mb-6">Outcome Probability Distribution</h4>

                {/* Simple ASCII-style chart for demonstration */}
                <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-600 mb-4">
                        <span>Worst Case: £{stats.worstCase.toLocaleString()}</span>
                        <span>Target: £{userParams.targetAmount.toLocaleString()}</span>
                        <span>Best Case: £{stats.bestCase.toLocaleString()}</span>
                    </div>

                    {/* Visual representation */}
                    <div className="relative h-32 bg-gray-50 rounded-lg p-4">
                        <div className="flex items-end justify-between h-full">
                            {chartData.slice(0, 20).map((bucket, index) => {
                                const height = (bucket.probability / Math.max(...chartData.map(d => d.probability))) * 100;
                                const isTarget = bucket.value >= userParams.targetAmount;
                                return (
                                    <div
                                        key={index}
                                        className={`flex-1 mx-px rounded-t ${isTarget ? 'bg-green-400' : 'bg-blue-400'}`}
                                        style={{ height: `${height}%` }}
                                        title={`£${bucket.value.toLocaleString()}: ${bucket.probability.toFixed(1)}%`}
                                    />
                                );
                            })}
                        </div>

                        {/* Target line */}
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full h-px bg-red-500 relative">
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-xs text-red-600 font-medium">
                                    Target
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-between text-xs text-gray-500">
                        <span className="flex items-center">
                            <div className="w-3 h-3 bg-blue-400 rounded mr-1"></div>
                            Below Target
                        </span>
                        <span className="flex items-center">
                            <div className="w-3 h-3 bg-green-400 rounded mr-1"></div>
                            Above Target
                        </span>
                    </div>
                </div>
            </div>

            {/* Detailed Statistics */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h4 className="text-lg font-semibold text-gray-900 mb-6">Detailed Analysis</h4>

                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h5 className="font-medium text-gray-900 mb-4">Percentile Outcomes</h5>
                        <div className="space-y-3">
                            {[
                                { label: '90th Percentile (Optimistic)', value: stats.percentile90, color: 'text-green-600' },
                                { label: '75th Percentile (Good)', value: stats.percentile75, color: 'text-blue-600' },
                                { label: '50th Percentile (Median)', value: stats.medianValue, color: 'text-gray-900' },
                                { label: '25th Percentile (Poor)', value: stats.percentile25, color: 'text-amber-600' },
                                { label: '10th Percentile (Pessimistic)', value: stats.percentile10, color: 'text-red-600' }
                            ].map((item, index) => (
                                <div key={index} className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">{item.label}</span>
                                    <span className={`font-semibold ${item.color}`}>
                                        £{item.value.toLocaleString()}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h5 className="font-medium text-gray-900 mb-4">Risk Analysis</h5>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Success Probability</span>
                                <span className="font-semibold text-green-600">{stats.successRate.toFixed(1)}%</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Average Outcome</span>
                                <span className="font-semibold text-gray-900">£{stats.meanValue.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Confidence Interval ({simulationParams.confidenceLevel}%)</span>
                                <span className="font-semibold text-blue-600">
                                    £{stats.confidenceInterval.lower.toLocaleString()} - £{stats.confidenceInterval.upper.toLocaleString()}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Real Value (inflation-adjusted)</span>
                                <span className="font-semibold text-purple-600">£{stats.medianRealValue.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recommendations */}
            <div className={`rounded-2xl p-6 border ${stats.successRate >= 80 ? 'bg-green-50 border-green-200' :
                stats.successRate >= 60 ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200'}`}>
                <div className="flex items-start space-x-3">
                    {stats.successRate >= 80 ? (
                        <CheckCircle className="w-6 h-6 text-green-600 mt-0.5" />
                    ) : (
                        <AlertTriangle className="w-6 h-6 text-amber-600 mt-0.5" />
                    )}
                    <div className="flex-1">
                        <h4 className={`font-semibold mb-3 ${stats.successRate >= 80 ? 'text-green-900' :
                            stats.successRate >= 60 ? 'text-amber-900' : 'text-red-900'}`}>
                            {stats.successRate >= 80 ? 'Strong Probability of Success' :
                                stats.successRate >= 60 ? 'Moderate Risk' : 'High Risk'}
                        </h4>

                        <div className="space-y-3">
                            {stats.successRate < 80 && (
                                <div className="space-y-2">
                                    <div className="flex items-start space-x-2">
                                        <div className="w-2 h-2 bg-current rounded-full mt-2"></div>
                                        <p className="text-sm">
                                            <strong>Consider increasing monthly contributions</strong> - An additional £{Math.round((userParams.targetAmount - stats.medianValue) / (userParams.yearsToGoal * 12))} per month could significantly improve your chances.
                                        </p>
                                    </div>
                                    <div className="flex items-start space-x-2">
                                        <div className="w-2 h-2 bg-current rounded-full mt-2"></div>
                                        <p className="text-sm">
                                            <strong>Review your risk allocation</strong> - Adjusting your investment mix might help optimize your expected returns.
                                        </p>
                                    </div>
                                    {userParams.yearsToGoal < 10 && (
                                        <div className="flex items-start space-x-2">
                                            <div className="w-2 h-2 bg-current rounded-full mt-2"></div>
                                            <p className="text-sm">
                                                <strong>Consider extending your timeline</strong> - Even 2-3 extra years could dramatically improve your success probability.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {stats.successRate >= 80 && (
                                <p className="text-sm">
                                    Your current plan has a strong probability of success. Continue with regular contributions and periodic reviews to stay on track.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MonteCarloSimulation;