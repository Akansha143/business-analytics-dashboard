import { useState } from 'react';
import Card from '../ui/Card';
import { formatCurrency, formatPercentage } from '../../utils/formatters';

const TopProducts = ({ products, categories }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('revenue');
  
  const filteredProducts = products
    .filter(product => selectedCategory === 'All' || product.category === selectedCategory)
    .sort((a, b) => {
      if (sortBy === 'revenue') return b.revenue - a.revenue;
      if (sortBy === 'sales') return b.sales - a.sales;
      if (sortBy === 'growth') return b.growth - a.growth;
      return 0;
    });
  
  return (
    <Card className="p-6 animate-slide-up" style={{ animationDelay: '600ms' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">Top Products</h3>
          <p className="text-sm text-gray-500">Best performing items</p>
        </div>
        
        <div className="flex gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-white border-2 border-gray-200 rounded-xl text-sm font-medium text-gray-700 focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all"
          >
            <option value="revenue">Revenue</option>
            <option value="sales">Sales</option>
            <option value="growth">Growth</option>
          </select>
        </div>
      </div>
      
      {/* Category Filter */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`
              px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all
              ${selectedCategory === category
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }
            `}
          >
            {category}
          </button>
        ))}
      </div>
      
      {/* Products List */}
      <div className="space-y-3">
        {filteredProducts.map((product, index) => (
          <div
            key={product.id}
            className="group p-4 bg-gradient-to-r from-gray-50 to-white border border-gray-200/60 rounded-xl hover:shadow-lg hover:border-indigo-200/60 transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/30">
                  {index + 1}
                </div>
                
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                    {product.name}
                  </h4>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-sm text-gray-500">
                      {product.sales.toLocaleString()} sales
                    </span>
                    <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-xs font-medium rounded-full">
                      {product.category}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">
                    {formatCurrency(product.revenue)}
                  </p>
                  <p className={`text-sm font-medium ${product.growth >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                    {formatPercentage(product.growth)}
                  </p>
                </div>
                
                <svg
                  className={`w-6 h-6 ${product.growth >= 0 ? 'text-emerald-600' : 'text-red-600'}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {product.growth >= 0 ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                  )}
                </svg>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-500"
                style={{ width: `${(product.revenue / Math.max(...products.map(p => p.revenue))) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default TopProducts;