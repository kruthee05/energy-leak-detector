import React from 'react';
import { motion } from 'framer-motion';

const AlertsPanel = ({ alerts }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'border-red-500 bg-red-50';
      case 'medium':
        return 'border-orange-500 bg-orange-50';
      case 'low':
        return 'border-yellow-500 bg-yellow-50';
      default:
        return 'border-gray-500 bg-gray-50';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high':
        return '🔴';
      case 'medium':
        return '🟡';
      case 'low':
        return '🟢';
      default:
        return '⚪';
    }
  };

  const getSeverityText = (severity) => {
    switch (severity) {
      case 'high':
        return 'Critical';
      case 'medium':
        return 'Warning';
      case 'low':
        return 'Notice';
      default:
        return 'Info';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-800">
          🚨 Energy Leak Alerts
        </h3>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-alert-red rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-600">
            {alerts.length} active alerts
          </span>
        </div>
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {alerts.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-2">✅</div>
            <p>No energy leaks detected!</p>
            <p className="text-sm">All appliances are operating within normal parameters.</p>
          </div>
        ) : (
          alerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              className={`border-2 rounded-lg p-4 ${getSeverityColor(alert.severity)} ${
                alert.severity === 'high' ? 'alert-glow' : ''
              } transition-all duration-300 hover:shadow-md`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-2xl">
                      {getSeverityIcon(alert.severity)}
                    </span>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        {alert.appliance}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {alert.location}
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Overconsumption:</span>
                      <span className="ml-2 font-semibold text-alert-red">
                        +{alert.overconsumption}%
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Current:</span>
                      <span className="ml-2 font-semibold">
                        {alert.current} kWh
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Baseline:</span>
                      <span className="ml-2 font-semibold">
                        {alert.baseline} kWh
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Severity:</span>
                      <span className={`ml-2 font-semibold ${
                        alert.severity === 'high' ? 'text-red-600' :
                        alert.severity === 'medium' ? 'text-orange-600' :
                        'text-yellow-600'
                      }`}>
                        {getSeverityText(alert.severity)}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right text-xs text-gray-500">
                  <div>
                    {new Date(alert.timestamp).toLocaleDateString()}
                  </div>
                  <div>
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
              
              {/* Progress bar showing overconsumption */}
              <div className="mt-3">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Baseline: {alert.baseline} kWh</span>
                  <span>Current: {alert.current} kWh</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-alert-red h-2 rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (alert.current / alert.baseline) * 100)}%`
                    }}
                  ></div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default AlertsPanel;