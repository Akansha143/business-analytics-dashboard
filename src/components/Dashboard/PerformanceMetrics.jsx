import { useState } from 'react';
import Card from '../ui/Card';

const PerformanceMetrics = () => {
  const [selectedMetric, setSelectedMetric] = useState('response');

  const metrics = [
    {
      id: 'response',
      label: 'Response Time',
      value: '245ms',
      target: '< 300ms',
      percentage: 82,
      status: 'good',
      trend: 'up',
      change: '-12%',
    },
    {
      id: 'uptime',
      label: 'Uptime',
      value: '99.8%',
      target: '> 99.5%',
      percentage: 99.8,
      status: 'excellent',
      trend: 'up',
      change: '+0.2%',
    },
    {
      id: 'errors',
      label: 'Error Rate',
      value: '0.12%',
      target: '< 0.5%',
      percentage: 24,
      status: 'excellent',
      trend: 'down',
      change: '-0.05%',
    },
    {
      id: 'load',
      label: 'Server Load',
      value: '67%',
      target: '< 80%',
      percentage: 67,
      status: 'good',
      trend: 'up',
      change: '+5%',
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent':
        return 'from-emerald-500 to-teal-500';
      case 'good':
        return 'from-blue-500 to-cyan-500';
      case 'warning':
        return 'from-amber-500 to-orange-500';
      case 'critical':
        return 'from-red-500 to-pink-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const selected = metrics.find(m => m.id === selectedMetric);

  return (
    <Card className="p-6 animate-slide-up" style={{ animationDelay: '900ms' }}>
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Performance</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">System health metrics</p>
      </div>

      {/* Metric Selector */}
      <div className="grid grid-cols-2 gap-2 mb-6">
        {metrics.map((metric) => (
          <button
            key={metric.id}
            onClick={() => setSelectedMetric(metric.id)}
            className={`
              p-3 rounded-xl text-left transition-all
              ${selectedMetric === metric.id
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }
            `}
          >
            <div className="text-xs font-medium opacity-90">{metric.label}</div>
            <div className="text-lg font-bold mt-1">{metric.value}</div>
          </button>
        ))}
      </div>

      {/* Selected Metric Details */}
      {selected && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Target</div>
              <div className="text-lg font-semibold text-gray-900 dark:text-white">{selected.target}</div>
            </div>
            <div className={`
              px-3 py-1 rounded-full text-sm font-semibold
              ${selected.trend === 'up' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'}
            `}>
              {selected.change}
            </div>
          </div>

          {/* Progress Bar */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Performance</span>
              <span className="text-sm font-bold text-gray-900 dark:text-white">{selected.percentage}%</span>
            </div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${getStatusColor(selected.status)} transition-all duration-500 rounded-full`}
                style={{ width: `${selected.percentage}%` }}
              />
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center justify-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${getStatusColor(selected.status)} animate-pulse`} />
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 capitalize">
              {selected.status} Status
            </span>
          </div>

          {/* Mini Chart */}
          <div className="h-16 flex items-end gap-1">
            {Array.from({ length: 24 }).map((_, i) => {
              const height = Math.random() * 100;
              return (
                <div
                  key={i}
                  className="flex-1 bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t opacity-70 hover:opacity-100 transition-opacity"
                  style={{ height: `${height}%` }}
                />
              );
            })}
          </div>
        </div>
      )}
    </Card>
  );
};

export default PerformanceMetrics;