import { useState } from 'react';
import Card from '../ui/Card';
import SearchInput from '../ui/SearchInput';
import { formatCurrency, formatDate, getStatusColor } from '../../utils/formatters';

const RecentOrders = ({ orders, statusOptions }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  
  const filteredOrders = orders
    .filter(order => {
      const matchesSearch = 
        order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'date') {
        comparison = new Date(b.date) - new Date(a.date);
      } else if (sortBy === 'amount') {
        comparison = b.amount - a.amount;
      } else if (sortBy === 'customer') {
        comparison = a.customer.localeCompare(b.customer);
      }
      return sortOrder === 'asc' ? -comparison : comparison;
    });
  
  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };
  
  return (
    <Card className="p-6 animate-slide-up" style={{ animationDelay: '700ms' }}>
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-1">Recent Orders</h3>
        <p className="text-sm text-gray-500">Latest customer transactions</p>
      </div>
      
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <SearchInput
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search orders, customers..."
          className="flex-1"
        />
        
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 bg-white border-2 border-gray-200 rounded-xl text-sm font-medium text-gray-700 focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all"
        >
          {statusOptions.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>
      
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th 
                className="text-left py-3 px-4 text-sm font-semibold text-gray-600 cursor-pointer hover:text-indigo-600 transition-colors"
                onClick={() => toggleSort('id')}
              >
                <div className="flex items-center gap-2">
                  Order ID
                  {sortBy === 'id' && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sortOrder === 'asc' ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} />
                    </svg>
                  )}
                </div>
              </th>
              <th 
                className="text-left py-3 px-4 text-sm font-semibold text-gray-600 cursor-pointer hover:text-indigo-600 transition-colors"
                onClick={() => toggleSort('customer')}
              >
                <div className="flex items-center gap-2">
                  Customer
                  {sortBy === 'customer' && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sortOrder === 'asc' ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} />
                    </svg>
                  )}
                </div>
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Product</th>
              <th 
                className="text-left py-3 px-4 text-sm font-semibold text-gray-600 cursor-pointer hover:text-indigo-600 transition-colors"
                onClick={() => toggleSort('amount')}
              >
                <div className="flex items-center gap-2">
                  Amount
                  {sortBy === 'amount' && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sortOrder === 'asc' ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} />
                    </svg>
                  )}
                </div>
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
              <th 
                className="text-left py-3 px-4 text-sm font-semibold text-gray-600 cursor-pointer hover:text-indigo-600 transition-colors"
                onClick={() => toggleSort('date')}
              >
                <div className="flex items-center gap-2">
                  Date
                  {sortBy === 'date' && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sortOrder === 'asc' ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} />
                    </svg>
                  )}
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr 
                key={order.id}
                className="border-b border-gray-100 hover:bg-indigo-50/50 transition-colors"
              >
                <td className="py-4 px-4">
                  <span className="font-mono text-sm font-semibold text-gray-900">
                    {order.id}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                      {order.customer.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="font-medium text-gray-900">{order.customer}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm text-gray-600">{order.product}</span>
                </td>
                <td className="py-4 px-4">
                  <span className="font-semibold text-gray-900">
                    {formatCurrency(order.amount)}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm text-gray-500">
                    {formatDate(order.date)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <p className="text-gray-500 font-medium">No orders found</p>
            <p className="text-sm text-gray-400 mt-1">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default RecentOrders;
