import React, { useState } from 'react';
import { calculateCompoundInterest, CalculationResult } from '../utils/FinancialMath';

const InvestmentCalculatorTool: React.FC = () => {
    const [principal, setPrincipal] = useState<string>('10000');
    const [rate, setRate] = useState<string>('7');
    const [years, setYears] = useState<string>('15');
    const [compoundsPerYear, setCompoundsPerYear] = useState<number>(12);
    const [result, setResult] = useState<CalculationResult | null>(null);
    const [error, setError] = useState<string>('');

    const handleCalculate = () => {
        const p = parseFloat(principal);
        const r = parseFloat(rate);
        const t = parseFloat(years);
        
        if (isNaN(p) || isNaN(r) || isNaN(t) || p <= 0 || r < 0 || t <= 0) {
            setError('Please enter valid, positive numbers for all fields.');
            setResult(null);
            return;
        }
        
        setError('');
        const calculation = calculateCompoundInterest(p, r, t, compoundsPerYear);
        setResult(calculation);
    };

    const formatCurrency = (value: number) => {
        return value.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
    };

    return (
        <div className="max-w-4xl mx-auto p-6 md:p-8 bg-gray-800 bg-opacity-60 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-700">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Input Form Section */}
                <div>
                    <h2 className="text-3xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-400">Plan Your Growth</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="principal">Initial Investment ($)</label>
                            <input type="number" id="principal" value={principal} onChange={e => setPrincipal(e.target.value)} className="w-full bg-gray-900 bg-opacity-70 border border-gray-600 rounded-md p-3 text-white placeholder:text-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300" placeholder="e.g., 10000" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="rate">Annual Interest Rate (%)</label>
                            <input type="number" id="rate" value={rate} onChange={e => setRate(e.target.value)} className="w-full bg-gray-900 bg-opacity-70 border border-gray-600 rounded-md p-3 text-white placeholder:text-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300" placeholder="e.g., 7" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="years">Investment Term (Years)</label>
                            <input type="number" id="years" value={years} onChange={e => setYears(e.target.value)} className="w-full bg-gray-900 bg-opacity-70 border border-gray-600 rounded-md p-3 text-white placeholder:text-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300" placeholder="e.g., 15" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="compounding">Compounding Frequency</label>
                            <select id="compounding" value={compoundsPerYear} onChange={e => setCompoundsPerYear(Number(e.target.value))} className="w-full bg-gray-900 bg-opacity-70 border border-gray-600 rounded-md p-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300">
                                <option value={1}>Annually</option>
                                <option value={2}>Semi-Annually</option>
                                <option value={4}>Quarterly</option>
                                <option value={12}>Monthly</option>
                                <option value={365}>Daily</option>
                            </select>
                        </div>
                    </div>
                    {error && <p className="text-red-400 mt-4 text-sm">{error}</p>}
                    <button onClick={handleCalculate} className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-lg text-lg shadow-lg hover:shadow-cyan-500/40 transform hover:scale-105 transition-all duration-300">
                        Calculate Future Value
                    </button>
                </div>
                
                {/* Results Display Section */}
                <div className="bg-gray-900 bg-opacity-50 p-6 rounded-lg border border-gray-700 text-center flex flex-col justify-center min-h-[300px]">
                    <h3 className="text-2xl font-semibold mb-4 text-gray-300">Projected Value</h3>
                    {result ? (
                        <div className="space-y-5">
                            <div>
                                <p className="text-lg text-cyan-400">Total Future Value</p>
                                <p className="text-5xl md:text-6xl font-bold text-white tracking-tight" style={{textShadow: '0 0 15px rgba(255,255,255,0.4)'}}>{formatCurrency(result.futureValue)}</p>
                            </div>
                            <div className="pt-4 border-t border-gray-700">
                                <p className="text-md text-gray-400">Total Principal Invested</p>
                                <p className="text-2xl font-semibold text-gray-200">{formatCurrency(result.principal)}</p>
                            </div>
                            <div>
                                <p className="text-md text-gray-400">Total Interest Earned</p>
                                <p className="text-2xl font-semibold text-green-400">{formatCurrency(result.totalInterest)}</p>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full">
                            <p className="text-gray-400">Your results will be displayed here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InvestmentCalculatorTool;