import React from 'react';
import { motion } from 'framer-motion';

const SavingsWidget = ({ savings }) => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <div className="text-center">
        <div className="text-4xl mb-4">💰</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Savings Potential
        </h3>
        
        <div className="space-y-4">
          <div className="bg-gradient-teal-green rounded-lg p-4 text-white">
            <div className="text-3xl font-bold mb-1">
              ${savings.cost.toFixed(2)}
            </div>
            <div className="text-sm opacity-90">
              Monthly Savings
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-green-50 rounded-lg p-3">
              <div className="text-green-600 font-semibold">
                {savings.energy.toFixed(1)} kWh
              </div>
              <div className="text-gray-600">
                Energy Saved
              </div>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-blue-600 font-semibold">
                {savings.percentage.toFixed(1)}%
              </div>
              <div className="text-gray-600">
                Reduction
              </div>
            </div>
          </div>
          
          <div className="text-xs text-gray-500">
            Based on current leak patterns
          </div>
        </div>
        
        <motion.button
          className="w-full mt-6 bg-gradient-teal-green text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all duration-300"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          View Detailed Analysis
        </motion.button>
      </div>
    </motion.div>
  );
};

export default SavingsWidget;