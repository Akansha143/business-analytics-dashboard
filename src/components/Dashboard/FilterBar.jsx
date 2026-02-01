import Button from '../ui/Button';

const FilterBar = ({ dateRange, setDateRange }) => {
  const ranges = [
    { label: '7 Days', value: '7d' },
    { label: '30 Days', value: '30d' },
    { label: '3 Months', value: '3m' },
    { label: '1 Year', value: '1y' },
  ];
  
  return (
    <div className="mb-8 animate-slide-up" style={{ animationDelay: '300ms' }}>
      <div className="flex items-center justify-between bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-2xl p-2">
        <div className="flex gap-2">
          {ranges.map(range => (
            <button
              key={range.value}
              onClick={() => setDateRange(range.value)}
              className={`
                px-6 py-2.5 rounded-xl font-medium transition-all
                ${dateRange === range.value
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30'
                  : 'text-gray-600 hover:bg-gray-100'
                }
              `}
            >
              {range.label}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-3">
          <button className="p-2.5 text-gray-600 hover:bg-gray-100 rounded-xl transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>
          
          <div className="w-px h-6 bg-gray-300" />
          
          <button className="p-2.5 text-gray-600 hover:bg-gray-100 rounded-xl transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;