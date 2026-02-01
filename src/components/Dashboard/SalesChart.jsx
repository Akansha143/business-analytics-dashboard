import { useState } from 'react';
import Card from '../ui/Card';

const SalesChart = ({ data }) => {
  const [hoveredPoint, setHoveredPoint] = useState(null);
  
  if (!data || data.length === 0) return null;
  
  const width = 800;
  const height = 300;
  const padding = { top: 20, right: 30, bottom: 50, left: 60 };
  
  const maxSales = Math.max(...data.map(d => d.sales));
  const maxRevenue = Math.max(...data.map(d => d.revenue));
  const maxValue = Math.max(maxSales, maxRevenue);
  
  const xStep = (width - padding.left - padding.right) / (data.length - 1);
  const yScale = (height - padding.top - padding.bottom) / maxValue;
  
  const createPath = (dataKey) => {
    return data.map((point, i) => {
      const x = padding.left + (i * xStep);
      const y = height - padding.bottom - (point[dataKey] * yScale);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };
  
  const createAreaPath = (dataKey) => {
    const linePath = createPath(dataKey);
    const firstX = padding.left;
    const lastX = padding.left + ((data.length - 1) * xStep);
    const bottomY = height - padding.bottom;
    return `${linePath} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;
  };
  
  return (
    <Card className="p-6 animate-slide-up" style={{ animationDelay: '400ms' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">Sales Overview</h3>
          <p className="text-sm text-gray-500">Last 30 days performance</p>
        </div>
        
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
            <span className="text-sm font-medium text-gray-600">Sales</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            <span className="text-sm font-medium text-gray-600">Revenue</span>
          </div>
        </div>
      </div>
      
      <div className="relative">
        <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
          <defs>
            <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          
          {/* Grid lines */}
          {[0, 1, 2, 3, 4].map(i => {
            const y = padding.top + (i * (height - padding.top - padding.bottom) / 4);
            return (
              <g key={i}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={width - padding.right}
                  y2={y}
                  stroke="#e5e7eb"
                  strokeDasharray="3,3"
                />
                <text
                  x={padding.left - 10}
                  y={y + 5}
                  textAnchor="end"
                  className="text-xs fill-gray-500"
                >
                  ${((maxValue - (i * maxValue / 4)) / 1000).toFixed(0)}k
                </text>
              </g>
            );
          })}
          
          {/* Area fills */}
          <path
            d={createAreaPath('sales')}
            fill="url(#salesGradient)"
          />
          <path
            d={createAreaPath('revenue')}
            fill="url(#revenueGradient)"
          />
          
          {/* Lines */}
          <path
            d={createPath('sales')}
            fill="none"
            stroke="#6366f1"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={createPath('revenue')}
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* Data points */}
          {data.map((point, i) => {
            const x = padding.left + (i * xStep);
            const ySales = height - padding.bottom - (point.sales * yScale);
            const yRevenue = height - padding.bottom - (point.revenue * yScale);
            
            return (
              <g key={i}>
                <circle
                  cx={x}
                  cy={ySales}
                  r={hoveredPoint === i ? "6" : "4"}
                  fill="#6366f1"
                  className="cursor-pointer transition-all"
                  onMouseEnter={() => setHoveredPoint(i)}
                  onMouseLeave={() => setHoveredPoint(null)}
                />
                <circle
                  cx={x}
                  cy={yRevenue}
                  r={hoveredPoint === i ? "6" : "4"}
                  fill="#8b5cf6"
                  className="cursor-pointer transition-all"
                  onMouseEnter={() => setHoveredPoint(i)}
                  onMouseLeave={() => setHoveredPoint(null)}
                />
              </g>
            );
          })}
          
          {/* X-axis labels */}
          {data.map((point, i) => {
            if (i % 5 !== 0) return null;
            const x = padding.left + (i * xStep);
            const date = new Date(point.date);
            return (
              <text
                key={i}
                x={x}
                y={height - padding.bottom + 20}
                textAnchor="middle"
                className="text-xs fill-gray-500"
              >
                {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </text>
            );
          })}
        </svg>
        
        {/* Tooltip */}
        {hoveredPoint !== null && (
          <div
            className="absolute bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-xl pointer-events-none z-10"
            style={{
              left: `${((hoveredPoint * xStep) / width) * 100}%`,
              top: '10px',
              transform: 'translateX(-50%)',
            }}
          >
            <p className="font-semibold text-gray-900 mb-2">
              {new Date(data[hoveredPoint].date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
            <p className="text-sm text-indigo-600">
              Sales: ${data[hoveredPoint].sales.toLocaleString()}
            </p>
            <p className="text-sm text-purple-600">
              Revenue: ${data[hoveredPoint].revenue.toLocaleString()}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default SalesChart;