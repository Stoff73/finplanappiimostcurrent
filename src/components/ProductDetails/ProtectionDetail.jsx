import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductDetailLayout from './ProductDetailLayout';
import {
    Shield,
    Users,
    Calendar,
    DollarSign,
    Settings,
    BarChart3,
    Activity,
    Download,
    AlertTriangle,
    CheckCircle,
    Info,
    Phone,
    FileText
} from 'lucide-react';

const ProtectionDetail = () => {
    const { provider, account } = useParams();
    const [selectedTab, setSelectedTab] = useState('overview');

    // Mock data - in real implementation, this would come from API/context
    const protectionData = {
        productName: 'Life & Critical Illness Cover',
        provider: provider?.charAt(0).toUpperCase() + provider?.slice(1) || 'Aviva',
        accountNumber: account || 'LIC-567890',
        lifeInsuranceCover: 250000,
        criticalIllnessCover: 250000,
        monthlyPremium: 45.50,
        policyStart: '2023-03-15',
        policyExpiry: '2055-03-15',
        premiumType: 'Level',
        smokingStatus: 'Non-smoker',
        lastUpdate: '2025-05-29',
        policyStatus: 'Active',
        beneficiaries: [
            {
                name: 'Sarah Johnson',
                relationship: 'Spouse',
                percentage: 60,
                address: 'Same as policyholder',
                contact: '+44 7700 900123'
            },
            {
                name: 'Emma Johnson',
                relationship: 'Child',
                percentage: 20,
                address: 'Same as policyholder',
                contact: 'Minor - no contact'
            },
            {
                name: 'James Johnson',
                relationship: 'Child',
                percentage: 20,
                address: 'Same as policyholder',
                contact: 'Minor - no contact'
            }
        ],
        coverDetails: {
            lifeInsurance: {
                amount: 250000,
                type: 'Level term',
                conditions: 'Pays out on death from any cause',
                exclusions: ['Suicide within first 12 months', 'Death due to dangerous activities not disclosed']
            },
            criticalIllness: {
                amount: 250000,
                type: 'Comprehensive cover',
                conditions: 'Covers 37 critical illness conditions',
                partialPayments: 'Available for certain conditions',
                exclusions: ['Pre-existing conditions', 'Self-inflicted injuries']
            }
        },
        premiumHistory: [
            { month: 'May 2025', amount: 45.50, status: 'Paid', dueDate: '2025-05-15' },
            { month: 'Apr 2025', amount: 45.50, status: 'Paid', dueDate: '2025-04-15' },
            { month: 'Mar 2025', amount: 45.50, status: 'Paid', dueDate: '2025-03-15' },
            { month: 'Feb 2025', amount: 45.50, status: 'Paid', dueDate: '2025-02-15' },
            { month: 'Jan 2025', amount: 45.50, status: 'Paid', dueDate: '2025-01-15' }
        ],
        claimProcess: {
            lifeInsurance: [
                'Notify insurer within 30 days',
                'Complete claim form',
                'Provide death certificate',
                'Medical records if required',
                'Beneficiary identification'
            ],
            criticalIllness: [
                'Notify insurer immediately upon diagnosis',
                'Complete claim form',
                'Provide medical evidence',
                'Consultant specialist confirmation',
                'Survival period requirements met'
            ]
        }
    };

    const tabs = [
        { id: 'overview', label: 'Overview', icon: Shield },
        { id: 'beneficiaries', label: 'Beneficiaries', icon: Users },
        { id: 'cover-details', label: 'Cover Details', icon: FileText },
        { id: 'premiums', label: 'Premium History', icon: DollarSign },
        { id: 'claims', label: 'Claims Process', icon: Activity },
        { id: 'documents', label: 'Documents', icon: Download }
    ];

    const headerActions = (
        <div className="flex space-x-3">
            <button className="btn-secondary text-sm px-4 py-2">
                <Phone className="w-4 h-4 mr-2" />
                Make a Claim
            </button>
            <button className="btn-primary text-sm px-4 py-2">
                <Settings className="w-4 h-4 mr-2" />
                Update Policy
            </button>
        </div>
    );

    const OverviewTab = () => (
        <div className="grid lg:grid-cols-3 gap-8">
            {/* Key Metrics */}
            <div className="lg:col-span-2 space-y-6">
                {/* Cover Cards */}
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Life Insurance</h3>
                            <Shield className="w-5 h-5 text-blue-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            £{protectionData.lifeInsuranceCover.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-600">Level term assurance</p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Critical Illness</h3>
                            <Shield className="w-5 h-5 text-orange-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                            £{protectionData.criticalIllnessCover.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-600">37 conditions covered</p>
                    </div>
                </div>

                {/* Policy Details */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Policy Information</h3>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Policy Number</span>
                                <span className="font-medium text-gray-900">{protectionData.accountNumber}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Monthly Premium</span>
                                <span className="font-medium text-gray-900">£{protectionData.monthlyPremium}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Premium Type</span>
                                <span className="font-medium text-gray-900">{protectionData.premiumType}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Smoking Status</span>
                                <span className="font-medium text-gray-900">{protectionData.smokingStatus}</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Policy Start</span>
                                <span className="font-medium text-gray-900">{protectionData.policyStart}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Policy End</span>
                                <span className="font-medium text-gray-900">{protectionData.policyExpiry}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Years Remaining</span>
                                <span className="font-medium text-gray-900">30 years</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Status</span>
                                <span className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-600 mr-1" />
                                    <span className="font-medium text-green-600">{protectionData.policyStatus}</span>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Premium Timeline */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Premium Payments</h3>
                    <div className="h-48 bg-gray-50 rounded-xl flex items-center justify-center">
                        <div className="text-center">
                            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-600">Premium payment timeline will be implemented in Phase 3</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
                {/* Policy Status */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Policy Status</h3>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Current Status</span>
                            <span className="flex items-center text-green-600 font-medium">
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Active
                            </span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Next Premium Due</span>
                            <span className="font-medium text-gray-900">15 Jun 2025</span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Payment Method</span>
                            <span className="font-medium text-gray-900">Direct Debit</span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Annual Premium</span>
                            <span className="font-medium text-gray-900">£{(protectionData.monthlyPremium * 12).toFixed(0)}</span>
                        </div>
                    </div>
                </div>

                {/* Beneficiaries Summary */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Beneficiaries</h3>

                    <div className="space-y-3">
                        {protectionData.beneficiaries.map((beneficiary, index) => (
                            <div key={index} className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-gray-900">{beneficiary.name}</p>
                                    <p className="text-sm text-gray-600">{beneficiary.relationship}</p>
                                </div>
                                <span className="text-sm font-medium text-gray-900">{beneficiary.percentage}%</span>
                            </div>
                        ))}
                    </div>

                    <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
                        Update Beneficiaries →
                    </button>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>

                    <div className="space-y-3">
                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-red-300 hover:bg-red-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <Phone className="w-5 h-5 text-gray-600 group-hover:text-red-600" />
                                <span className="font-medium text-gray-900 group-hover:text-red-800">Make a Claim</span>
                            </div>
                        </button>

                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <Users className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
                                <span className="font-medium text-gray-900 group-hover:text-blue-800">Update Beneficiaries</span>
                            </div>
                        </button>

                        <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-colors group">
                            <div className="flex items-center space-x-3">
                                <Settings className="w-5 h-5 text-gray-600 group-hover:text-green-600" />
                                <span className="font-medium text-gray-900 group-hover:text-green-800">Policy Options</span>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Important Notice */}
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                    <div className="flex items-start space-x-3">
                        <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
                        <div>
                            <h4 className="font-semibold text-amber-900 mb-2">Policy Review Due</h4>
                            <p className="text-sm text-amber-800 mb-3">
                                Your policy is due for review. Consider if your cover amount still meets your needs.
                            </p>
                            <button className="text-sm font-medium text-amber-900 hover:text-amber-800 underline">
                                Schedule Review
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const BeneficiariesTab = () => (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Policy Beneficiaries</h3>
                <button className="btn-primary text-sm px-4 py-2">
                    <Users className="w-4 h-4 mr-2" />
                    Add Beneficiary
                </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {protectionData.beneficiaries.map((beneficiary, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="font-semibold text-gray-900">{beneficiary.name}</h4>
                            <span className="text-2xl font-bold text-blue-600">{beneficiary.percentage}%</span>
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Relationship</span>
                                <span className="font-medium text-gray-900">{beneficiary.relationship}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Address</span>
                                <span className="font-medium text-gray-900">{beneficiary.address}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Contact</span>
                                <span className="font-medium text-gray-900">{beneficiary.contact}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Benefit Amount</span>
                                <span className="font-medium text-green-600">
                                    £{((protectionData.lifeInsuranceCover * beneficiary.percentage) / 100).toLocaleString()}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-gray-100">
                            <button className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium">
                                Edit Beneficiary Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
                <div className="flex items-start space-x-3">
                    <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                        <h4 className="font-semibold text-blue-900 mb-2">Important Information</h4>
                        <ul className="text-sm text-blue-800 space-y-1">
                            <li>• Beneficiaries must be updated within 30 days of any changes</li>
                            <li>• Percentages must total 100% across all beneficiaries</li>
                            <li>• Legal guardians required for beneficiaries under 18</li>
                            <li>• Proof of identity required for all beneficiary updates</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );

    const CoverDetailsTab = () => (
        <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
                {/* Life Insurance Details */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center space-x-3 mb-6">
                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                            <Shield className="w-5 h-5 text-blue-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">Life Insurance</h3>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Cover Amount</span>
                            <span className="font-bold text-gray-900">£{protectionData.coverDetails.lifeInsurance.amount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Cover Type</span>
                            <span className="font-medium text-gray-900">{protectionData.coverDetails.lifeInsurance.type}</span>
                        </div>
                        <div>
                            <span className="text-gray-600 block mb-2">Conditions</span>
                            <p className="text-sm text-gray-900">{protectionData.coverDetails.lifeInsurance.conditions}</p>
                        </div>
                        <div>
                            <span className="text-gray-600 block mb-2">Exclusions</span>
                            <ul className="text-sm text-gray-900 space-y-1">
                                {protectionData.coverDetails.lifeInsurance.exclusions.map((exclusion, index) => (
                                    <li key={index}>• {exclusion}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Critical Illness Details */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center space-x-3 mb-6">
                        <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center">
                            <Shield className="w-5 h-5 text-orange-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">Critical Illness</h3>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Cover Amount</span>
                            <span className="font-bold text-gray-900">£{protectionData.coverDetails.criticalIllness.amount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Cover Type</span>
                            <span className="font-medium text-gray-900">{protectionData.coverDetails.criticalIllness.type}</span>
                        </div>
                        <div>
                            <span className="text-gray-600 block mb-2">Conditions</span>
                            <p className="text-sm text-gray-900">{protectionData.coverDetails.criticalIllness.conditions}</p>
                        </div>
                        <div>
                            <span className="text-gray-600 block mb-2">Partial Payments</span>
                            <p className="text-sm text-gray-900">{protectionData.coverDetails.criticalIllness.partialPayments}</p>
                        </div>
                        <div>
                            <span className="text-gray-600 block mb-2">Exclusions</span>
                            <ul className="text-sm text-gray-900 space-y-1">
                                {protectionData.coverDetails.criticalIllness.exclusions.map((exclusion, index) => (
                                    <li key={index}>• {exclusion}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Covered Conditions */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Critical Illness Conditions Covered</h3>

                <div className="grid md:grid-cols-3 gap-4">
                    {[
                        'Heart Attack', 'Stroke', 'Cancer', 'Multiple Sclerosis', 'Kidney Failure',
                        'Major Organ Transplant', 'Motor Neurone Disease', 'Parkinson\'s Disease',
                        'Alzheimer\'s Disease', 'Blindness', 'Deafness', 'Loss of Speech',
                        'Paralysis', 'Coma', 'Severe Burns', 'Liver Disease', 'Lung Disease',
                        'Brain Tumour', 'Spinal Cord Injury', 'HIV/AIDS', 'Muscular Dystrophy'
                    ].map((condition, index) => (
                        <div key={index} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm text-gray-900">{condition}</span>
                        </div>
                    ))}
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                    <p className="text-sm text-blue-800">
                        This is a simplified list. Full definitions and conditions are available in your policy documents.
                        Some conditions may have waiting periods or specific criteria.
                    </p>
                </div>
            </div>
        </div>
    );

    const PremiumsTab = () => (
        <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Premium Payment History</h3>

                <div className="space-y-4">
                    {protectionData.premiumHistory.map((payment, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                                    <CheckCircle className="w-5 h-5 text-green-600" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900">{payment.month} Premium</h4>
                                    <p className="text-sm text-gray-600">Due: {payment.dueDate}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-semibold text-gray-900">£{payment.amount}</p>
                                <p className="text-sm text-green-600">{payment.status}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-6 grid md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-xl">
                        <p className="text-sm text-gray-600 mb-1">Annual Premium</p>
                        <p className="text-xl font-bold text-gray-900">£{(protectionData.monthlyPremium * 12).toFixed(0)}</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-xl">
                        <p className="text-sm text-gray-600 mb-1">Total Paid to Date</p>
                        <p className="text-xl font-bold text-green-600">£{(protectionData.monthlyPremium * 26).toFixed(0)}</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-xl">
                        <p className="text-sm text-gray-600 mb-1">Next Payment</p>
                        <p className="text-xl font-bold text-blue-600">15 Jun 2025</p>
                    </div>
                </div>
            </div>
        </div>
    );

    const ClaimsTab = () => (
        <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
                {/* Life Insurance Claims */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6">Life Insurance Claims Process</h3>

                    <div className="space-y-4">
                        {protectionData.claimProcess.lifeInsurance.map((step, index) => (
                            <div key={index} className="flex items-start space-x-3">
                                <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                                    {index + 1}
                                </div>
                                <p className="text-sm text-gray-900">{step}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                        <h4 className="font-semibold text-red-900 mb-2">Emergency Contact</h4>
                        <p className="text-sm text-red-800 mb-2">24/7 Claims Hotline: 0800 123 4567</p>
                        <p className="text-sm text-red-800">Claims must be notified within 30 days</p>
                    </div>
                </div>

                {/* Critical Illness Claims */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6">Critical Illness Claims Process</h3>

                    <div className="space-y-4">
                        {protectionData.claimProcess.criticalIllness.map((step, index) => (
                            <div key={index} className="flex items-start space-x-3">
                                <div className="w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                                    {index + 1}
                                </div>
                                <p className="text-sm text-gray-900">{step}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-xl">
                        <h4 className="font-semibold text-orange-900 mb-2">Important Notes</h4>
                        <ul className="text-sm text-orange-800 space-y-1">
                            <li>• Some conditions have survival periods</li>
                            <li>• Partial payments available for certain conditions</li>
                            <li>• Claims assessment typically takes 4-6 weeks</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Claims Support */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Claims Support Services</h3>

                <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center p-4 border border-gray-200 rounded-xl">
                        <Phone className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                        <h4 className="font-semibold text-gray-900 mb-2">24/7 Helpline</h4>
                        <p className="text-sm text-gray-600">0800 123 4567</p>
                    </div>

                    <div className="text-center p-4 border border-gray-200 rounded-xl">
                        <Users className="w-8 h-8 text-green-600 mx-auto mb-3" />
                        <h4 className="font-semibold text-gray-900 mb-2">Family Support</h4>
                        <p className="text-sm text-gray-600">Bereavement counselling included</p>
                    </div>

                    <div className="text-center p-4 border border-gray-200 rounded-xl">
                        <FileText className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                        <h4 className="font-semibold text-gray-900 mb-2">Claims Guidance</h4>
                        <p className="text-sm text-gray-600">Step-by-step support</p>
                    </div>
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
                        { name: 'Policy Schedule', type: 'PDF', size: '340 KB', date: '2023-03-15', important: true },
                        { name: 'Policy Terms & Conditions', type: 'PDF', size: '2.1 MB', date: '2023-03-15', important: true },
                        { name: 'Annual Statement 2024', type: 'PDF', size: '456 KB', date: '2024-12-31', important: false },
                        { name: 'Claims Form - Life Insurance', type: 'PDF', size: '125 KB', date: '2024-01-01', important: false },
                        { name: 'Claims Form - Critical Illness', type: 'PDF', size: '138 KB', date: '2024-01-01', important: false },
                        { name: 'Medical Evidence Form', type: 'PDF', size: '95 KB', date: '2024-01-01', important: false }
                    ].map((doc, index) => (
                        <div key={index} className={`flex items-center justify-between p-4 border rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-colors group cursor-pointer ${doc.important ? 'border-orange-300 bg-orange-50' : 'border-gray-200'
                            }`}>
                            <div className="flex items-center space-x-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${doc.important ? 'bg-orange-100' : 'bg-red-50'
                                    }`}>
                                    <Download className={`w-5 h-5 ${doc.important ? 'text-orange-600' : 'text-red-600'}`} />
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900 group-hover:text-blue-800">{doc.name}</h4>
                                    <p className="text-sm text-gray-600">{doc.type} • {doc.size} • {doc.date}</p>
                                </div>
                            </div>
                            {doc.important && (
                                <span className="text-xs bg-orange-200 text-orange-800 px-2 py-1 rounded-full font-medium">
                                    Important
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderTabContent = () => {
        switch (selectedTab) {
            case 'overview': return <OverviewTab />;
            case 'beneficiaries': return <BeneficiariesTab />;
            case 'cover-details': return <CoverDetailsTab />;
            case 'premiums': return <PremiumsTab />;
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