// Utility functions for formatting data

export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatNumber = (value) => {
  return new Intl.NumberFormat('en-US').format(value);
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
};

export const formatPercentage = (value) => {
  return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
};

export const getStatusColor = (status) => {
  const colors = {
    Delivered: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
    Processing: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    Shipped: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    Cancelled: 'bg-red-500/10 text-red-600 border-red-500/20',
  };
  return colors[status] || 'bg-gray-500/10 text-gray-600 border-gray-500/20';
};
