import React from 'react';
import { motion } from 'framer-motion';

const SummaryCards = ({ data }) => {
  const consumptionDifference = ((data.actualConsumption - data.expectedConsumption) / data.expectedConsumption) * 100;
  const isOverConsumption = consumptionDifference > 0;

  const cards = [
    {
      title: 'Total Energy Consumed',
      value: `${data.totalEnergyConsumed.toFixed(1)} kWh`,
      icon: '⚡',
      color: 'text-teal',
      bgColor: 'bg-teal-50',
      borderColor: 'border-teal-200'
    },
    {
      title: 'Expected vs Actual',
      value: `${consumptionDifference > 0 ? '+' : ''}${consumptionDifference.toFixed(1)}%`,
      subtitle: `${data.actualConsumption.toFixed(1)} / ${data.expectedConsumption.toFixed(1)} kWh`,
      icon: isOverConsumption ? '⚠️' : '✅',
      color: isOverConsumption ? 'text-alert-red' : 'text-green-600',
      bgColor: isOverConsumption ? 'bg-red-50' : 'bg-green-50',
      borderColor: isOverConsumption ? 'border-red-200' : 'border-green-200',
      isAlert: isOverConsumption
    },
    {
      title: 'Energy Leaks Detected',
      value: data.leaksDetected,
      icon: '🔍',
      color: data.leaksDetected > 0 ? 'text-alert-red' : 'text-gray-600',
      bgColor: data.leaksDetected > 0 ? 'bg-red-50' : 'bg-gray-50',
      borderColor: data.leaksDetected > 0 ? 'border-red-200' : 'border-gray-200',
      isAlert: data.leaksDetected > 0
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card, index) => (
        <motion.div
          key={index}
          className={`p-6 rounded-xl border-2 ${card.bgColor} ${card.borderColor} ${
            card.isAlert ? 'alert-glow' : ''
          } transition-all duration-300 hover:shadow-lg`}
          whileHover={{ scale: 1.02, y: -2 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`text-3xl ${card.color}`}>
              {card.icon}
            </div>
            {card.isAlert && (
              <motion.div
                className="w-3 h-3 bg-alert-red rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            )}
          </div>
          
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            {card.title}
          </h3>
          
          <div className={`text-3xl font-bold ${card.color} mb-1`}>
            {card.value}
          </div>
          
          {card.subtitle && (
            <p className="text-sm text-gray-500">
              {card.subtitle}
            </p>
          )}
        </motion.div>
      ))}
    </div>
  );
};

export default SummaryCards;