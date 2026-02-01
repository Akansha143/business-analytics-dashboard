import { useState, useEffect } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { NotificationProvider, NotificationContainer } from './contexts/NotificationContext';
import EnhancedHeader from './components/Dashboard/EnhancedHeader';
import StatCard from './components/Dashboard/StatCard';
import SalesChart from './components/Dashboard/SalesChart';
import RevenueChart from './components/Dashboard/RevenueChart';
import TopProducts from './components/Dashboard/TopProducts';
import RecentOrders from './components/Dashboard/RecentOrders';
import FilterBar from './components/Dashboard/FilterBar';
import ActivityTimeline from './components/Dashboard/ActivityTimeline';
import PerformanceMetrics from './components/Dashboard/PerformanceMetrics';
import {
  generateDailySalesData,
  generateRevenueData,
  topProducts,
  recentOrders,
  stats,
  categories,
  statusOptions,
  recentActivities,
} from './data/enhancedMockData';
import './App.css';

function DashboardContent() {
  const [dateRange, setDateRange] = useState('30d');
  const [salesData, setSalesData] = useState([]);
  const [revenueData, setRevenueData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    // Simulate data loading with real-time updates
    setIsLoading(true);
    const timeout = setTimeout(() => {
      setSalesData(generateDailySalesData());
      setRevenueData(generateRevenueData());
      setIsLoading(false);
    }, 500);
    
    return () => clearTimeout(timeout);
  }, [dateRange]);
  
  // Simulate real-time data updates every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setSalesData(prev => {
        const newData = [...prev];
        if (newData.length > 0) {
          // Update last data point
          newData[newData.length - 1] = {
            ...newData[newData.length - 1],
            sales: Math.floor(Math.random() * 5000) + 3000,
            revenue: Math.floor(Math.random() * 15000) + 8000,
          };
        }
        return newData;
      });
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const handleExport = (config) => {
    console.log('Exporting data:', config);
    // Implement actual export logic here
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="max-w-[1600px] mx-auto p-8">
        <EnhancedHeader onExport={handleExport} />
        
        <FilterBar dateRange={dateRange} setDateRange={setDateRange} />
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatCard key={stat.id} stat={stat} index={index} />
          ))}
        </div>
        
        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <SalesChart data={salesData} isLoading={isLoading} />
          <RevenueChart data={revenueData} isLoading={isLoading} />
        </div>
        
        {/* Products and Orders Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <TopProducts products={topProducts} categories={categories} />
          <RecentOrders orders={recentOrders} statusOptions={statusOptions} />
        </div>

        {/* Activity and Performance Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <ActivityTimeline activities={recentActivities} />
          </div>
          <PerformanceMetrics />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <DashboardContent />
        <NotificationContainer />
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;