import React from 'react';
import { useParams } from 'react-router-dom';

// Import the specific product detail components
import {
    PensionDetail,
    InvestmentDetail,
    SavingsDetail,
    ProtectionDetail
} from '../components/ProductDetails';

const ProductDetail = () => {
    const { type, provider, account } = useParams();

    // Create a product ID from provider-account for data lookup
    const productId = `${provider}-${account}`;

    // Mock product data - in real implementation, this would come from API/context
    const mockProducts = {
        'aviva-workplace-123456': {
            type: 'pension',
            provider: 'Aviva',
            productName: 'Workplace Pension Scheme',
            accountNumber: 'WP-123456',
            value: 45750,
            monthlyContribution: 400,
            employerContribution: 200,
            employeeContribution: 200,
            lastUpdated: '2025-05-29'
        },
        'vanguard-sipp-789012': {
            type: 'pension',
            provider: 'Vanguard',
            productName: 'Self-Invested Personal Pension',
            accountNumber: 'SIPP-789012',
            value: 25000,
            monthlyContribution: 300,
            lastUpdated: '2025-05-29'
        },
        'vanguard-isa-789012': {
            type: 'investment',
            provider: 'Vanguard',
            productName: 'Stocks & Shares ISA',
            accountNumber: 'ISA-789012',
            value: 12750,
            monthlyContribution: 250,
            lastUpdated: '2025-05-29'
        },
        'hargreaves-isa-345678': {
            type: 'investment',
            provider: 'Hargreaves Lansdown',
            productName: 'Stocks & Shares ISA',
            accountNumber: 'ISA-345678',
            value: 12500,
            monthlyContribution: 250,
            lastUpdated: '2025-05-29'
        },
        'nationwide-instant-345678': {
            type: 'savings',
            provider: 'Nationwide',
            productName: 'Instant Access Savings',
            accountNumber: 'SA-345678',
            value: 23500,
            interestRate: 4.2,
            lastUpdated: '2025-05-29'
        },
        'marcus-saver-333444': {
            type: 'savings',
            provider: 'Marcus by Goldman Sachs',
            productName: 'Online Saver',
            accountNumber: 'SA-333444',
            value: 15000,
            interestRate: 4.65,
            lastUpdated: '2025-05-29'
        },
        'aviva-life-567890': {
            type: 'protection',
            provider: 'Aviva',
            productName: 'Life & Critical Illness Cover',
            accountNumber: 'LIC-567890',
            coverAmount: 250000,
            monthlyPremium: 45.50,
            lastUpdated: '2025-05-29'
        }
    };

    const product = mockProducts[productId];

    // Validate route parameters and product existence
    if (!product || product.type !== type) {
        return (
            <div className="max-w-4xl mx-auto px-4 md:px-6 py-6">
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
                    <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
                    <p className="text-gray-600 mb-6">
                        The product you're looking for doesn't exist or the URL parameters are incorrect.
                    </p>
                    <p className="text-sm text-gray-500 mb-6">
                        Looking for: {type} / {provider} / {account}
                    </p>
                    <a
                        href="/dashboard"
                        className="btn-primary inline-block"
                    >
                        Return to Dashboard
                    </a>
                </div>
            </div>
        );
    }

    // Render appropriate product detail component based on type
    const renderProductDetail = () => {
        switch (type) {
            case 'pension':
                return <PensionDetail />;
            case 'investment':
                return <InvestmentDetail />;
            case 'savings':
                return <SavingsDetail />;
            case 'protection':
                return <ProtectionDetail />;
            default:
                return (
                    <div className="max-w-4xl mx-auto px-4 md:px-6 py-6">
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                Unsupported Product Type
                            </h3>
                            <p className="text-gray-600">
                                Product type "{type}" is not yet supported.
                            </p>
                        </div>
                    </div>
                );
        }
    };

    return renderProductDetail();
};

export default ProductDetail;