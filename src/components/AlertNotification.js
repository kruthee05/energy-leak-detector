import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AlertNotification = ({ alert, onClose }) => {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed top-4 right-4 z-50 max-w-sm"
        initial={{ opacity: 0, x: 300, scale: 0.8 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: 300, scale: 0.8 }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
      >
        <div className="bg-white rounded-xl shadow-2xl border-2 border-alert-red overflow-hidden">
          {/* Header */}
          <div className="bg-alert-red text-white p-4 flex items-center space-x-3">
            <motion.div
              className="text-2xl"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
            >
              ⚠️
            </motion.div>
            <div>
              <h4 className="font-bold text-lg">Energy Leak Detected!</h4>
              <p className="text-sm opacity-90">Immediate attention required</p>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-800">
                  {alert.appliance}
                </span>
                <span className="text-alert-red font-bold">
                  +{alert.overconsumption}%
                </span>
              </div>
              
              <div className="text-sm text-gray-600">
                Location: {alert.location}
              </div>
              
              <div className="text-sm text-gray-600">
                Consumption above baseline threshold
              </div>
            </div>
            
            {/* Progress bar */}
            <div className="mt-3">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  className="bg-alert-red h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${alert.overconsumption}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
          
          {/* Footer */}
          <div className="bg-gray-50 px-4 py-3 flex justify-between items-center">
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-sm font-medium"
            >
              Dismiss
            </button>
            <button
              className="bg-alert-red text-white px-4 py-1 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
            >
              View Details
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AlertNotification;