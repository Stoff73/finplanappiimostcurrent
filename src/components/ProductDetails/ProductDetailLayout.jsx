import React from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProductDetailLayout = ({
    children,
    productName,
    productType,
    provider,
    accountNumber,
    headerActions = null
}) => {
    const navigate = useNavigate();

    const handleBack = () => {
        navigate('/dashboard');
    };

    const getProductTypeColor = (type) => {
        if (!type) return 'bg-gray-50 text-gray-800 border-gray-200';

        const colors = {
            pension: 'bg-purple-50 text-purple-800 border-purple-200',
            investment: 'bg-blue-50 text-blue-800 border-blue-200',
            savings: 'bg-green-50 text-green-800 border-green-200',
            protection: 'bg-orange-50 text-orange-800 border-orange-200'
        };
        return colors[type] || 'bg-gray-50 text-gray-800 border-gray-200';
    };

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
            {/* Back Navigation */}
            <div className="mb-6">
                <button
                    onClick={handleBack}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Dashboard</span>
                </button>
            </div>

            {/* Product Header */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getProductTypeColor(productType)}`}>
                                {productType ? productType.charAt(0).toUpperCase() + productType.slice(1) : 'Product'}
                            </span>
                            <div className="flex items-center space-x-2 text-gray-500">
                                <span className="text-sm">•</span>
                                <span className="text-sm font-medium">{provider || 'Provider'}</span>
                            </div>
                        </div>

                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            {productName || 'Product Details'}
                        </h1>

                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>Account: {accountNumber || 'N/A'}</span>
                            <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 transition-colors">
                                <span>View on provider website</span>
                                <ExternalLink className="w-3 h-3" />
                            </button>
                        </div>
                    </div>

                    {/* Header Actions */}
                    {headerActions && (
                        <div className="mt-4 md:mt-0 md:ml-6">
                            {headerActions}
                        </div>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="space-y-8">
                {children}
            </div>
        </div>
    );
};

export default ProductDetailLayout;