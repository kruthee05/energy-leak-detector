import React from 'react';
import { motion } from 'framer-motion';
import LineChart from './charts/LineChart';
import BarChart from './charts/BarChart';
import HeatmapChart from './charts/HeatmapChart';

const ChartsSection = ({ data }) => {
  // Mock data for charts
  const lineChartData = [
    { day: 'Mon', baseline: 2200, actual: 2100 },
    { day: 'Tue', baseline: 2200, actual: 2300 },
    { day: 'Wed', baseline: 2200, actual: 2400 },
    { day: 'Thu', baseline: 2200, actual: 2500 },
    { day: 'Fri', baseline: 2200, actual: 2600 },
    { day: 'Sat', baseline: 2200, actual: 2400 },
    { day: 'Sun', baseline: 2200, actual: 2450 }
  ];

  const barChartData = [
    { name: 'AC Unit 1', consumption: 800, baseline: 750, status: 'normal' },
    { name: 'AC Unit 2', consumption: 960, baseline: 800, status: 'alert' },
    { name: 'Refrigerator', consumption: 138, baseline: 120, status: 'alert' },
    { name: 'Water Heater', consumption: 216, baseline: 200, status: 'alert' },
    { name: 'Lighting', consumption: 150, baseline: 150, status: 'normal' },
    { name: 'Electronics', consumption: 200, baseline: 180, status: 'normal' }
  ];

  const heatmapData = [
    { date: '2024-01-01', value: 2200 },
    { date: '2024-01-02', value: 2300 },
    { date: '2024-01-03', value: 2400 },
    { date: '2024-01-04', value: 2500 },
    { date: '2024-01-05', value: 2600 },
    { date: '2024-01-06', value: 2400 },
    { date: '2024-01-07', value: 2450 },
    { date: '2024-01-08', value: 2350 },
    { date: '2024-01-09', value: 2550 },
    { date: '2024-01-10', value: 2700 },
    { date: '2024-01-11', value: 2400 },
    { date: '2024-01-12', value: 2300 },
    { date: '2024-01-13', value: 2500 },
    { date: '2024-01-14', value: 2600 }
  ];

  return (
    <div className="space-y-8">
      {/* Line Chart - Baseline vs Actual */}
      <motion.div
        className="bg-white rounded-xl shadow-lg p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          📈 Weekly Consumption Trend
        </h3>
        <LineChart data={lineChartData} />
      </motion.div>

      {/* Bar Chart - Per Appliance Usage */}
      <motion.div
        className="bg-white rounded-xl shadow-lg p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          📊 Per-Appliance Energy Usage
        </h3>
        <BarChart data={barChartData} />
      </motion.div>

      {/* Heatmap - Daily Consumption */}
      <motion.div
        className="bg-white rounded-xl shadow-lg p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          🔥 Daily Consumption Heatmap
        </h3>
        <HeatmapChart data={heatmapData} />
      </motion.div>
    </div>
  );
};

export default ChartsSection;