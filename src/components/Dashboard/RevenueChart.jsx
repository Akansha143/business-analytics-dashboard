import { useState } from 'react';
import Card from '../ui/Card';

const RevenueChart = ({ data }) => {
  const [hoveredBar, setHoveredBar] = useState(null);
  
  if (!data || data.length === 0) return null;
  
  const width = 800;
  const height = 300;
  const padding = { top: 20, right: 30, bottom: 50, left: 60 };
  
  const maxValue = Math.max(...data.flatMap(d => [d.revenue, d.profit, d.expenses]));
  
  const barWidth = (width - padding.left - padding.right) / (data.length * 3.5);
  const yScale = (height - padding.top - padding.bottom) / maxValue;
  
  const getBarColor = (type, index) => {
    const colors = {
      revenue: hoveredBar === `revenue-${index}` ? '#5b52ed' : '#6366f1',
      profit: hoveredBar === `profit-${index}` ? '#059669' : '#10b981',
      expenses: hoveredBar === `expenses-${index}` ? '#d97706' : '#f59e0b',
    };
    return colors[type];
  };
  
  return (
    <Card className="p-6 animate-slide-up" style={{ animationDelay: '500ms' }}>
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-1">Revenue Breakdown</h3>
        <p className="text-sm text-gray-500">Monthly revenue, profit & expenses</p>
      </div>
      
      <div className="flex gap-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-indigo-500"></div>
          <span className="text-sm font-medium text-gray-600">Revenue</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-emerald-500"></div>
          <span className="text-sm font-medium text-gray-600">Profit</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-amber-500"></div>
          <span className="text-sm font-medium text-gray-600">Expenses</span>
        </div>
      </div>
      
      <div className="relative">
        <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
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
          
          {/* Bars */}
          {data.map((item, index) => {
            const groupX = padding.left + (index * (width - padding.left - padding.right) / data.length);
            const barSpacing = barWidth * 0.3;
            
            const bars = [
              { type: 'revenue', value: item.revenue, offset: 0 },
              { type: 'profit', value: item.profit, offset: 1 },
              { type: 'expenses', value: item.expenses, offset: 2 },
            ];
            
            return (
              <g key={index}>
                {bars.map(bar => {
                  const x = groupX + (bar.offset * (barWidth + barSpacing));
                  const barHeight = bar.value * yScale;
                  const y = height - padding.bottom - barHeight;
                  const barId = `${bar.type}-${index}`;
                  
                  return (
                    <rect
                      key={bar.type}
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barHeight}
                      fill={getBarColor(bar.type, index)}
                      rx="4"
                      className="cursor-pointer transition-all"
                      onMouseEnter={() => setHoveredBar(barId)}
                      onMouseLeave={() => setHoveredBar(null)}
                    />
                  );
                })}
                
                {/* Month label */}
                <text
                  x={groupX + (barWidth * 1.5) + barSpacing}
                  y={height - padding.bottom + 20}
                  textAnchor="middle"
                  className="text-xs fill-gray-500"
                >
                  {item.month}
                </text>
              </g>
            );
          })}
        </svg>
        
        {/* Tooltip */}
        {hoveredBar && (() => {
          const [type, indexStr] = hoveredBar.split('-');
          const index = parseInt(indexStr);
          const item = data[index];
          return (
            <div
              className="absolute bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-xl pointer-events-none z-10"
              style={{
                left: `${((index + 0.5) / data.length) * 100}%`,
                top: '10px',
                transform: 'translateX(-50%)',
              }}
            >
              <p className="font-semibold text-gray-900 mb-2">{item.month}</p>
              <p className="text-sm text-indigo-600">
                Revenue: ${(item.revenue / 1000).toFixed(0)}k
              </p>
              <p className="text-sm text-emerald-600">
                Profit: ${(item.profit / 1000).toFixed(0)}k
              </p>
              <p className="text-sm text-amber-600">
                Expenses: ${(item.expenses / 1000).toFixed(0)}k
              </p>
            </div>
          );
        })()}
      </div>
    </Card>
  );
};

export default RevenueChart;