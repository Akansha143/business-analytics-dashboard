import Card from '../ui/Card';

const StatCard = ({ stat, index }) => {
  const isPositive = stat.trend === 'up';
  
  return (
    <Card hover className="p-6 animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/30">
          {stat.icon}
        </div>
        <span
          className={`
            px-3 py-1 rounded-full text-sm font-semibold
            ${isPositive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}
          `}
        >
          {stat.change}
        </span>
      </div>
      
      <div>
        <p className="text-gray-500 text-sm font-medium mb-1">{stat.title}</p>
        <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
      </div>
      
      <div className="mt-4 flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${isPositive ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-gradient-to-r from-red-500 to-orange-500'}`}
            style={{ width: `${Math.abs(parseFloat(stat.change))}%` }}
          />
        </div>
        <svg
          className={`w-5 h-5 ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isPositive ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
          )}
        </svg>
      </div>
    </Card>
  );
};

export default StatCard;