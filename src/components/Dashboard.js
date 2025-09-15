import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import SummaryCards from './SummaryCards';
import ChartsSection from './ChartsSection';
import AlertsPanel from './AlertsPanel';
import SavingsWidget from './SavingsWidget';
import AlertNotification from './AlertNotification';

const Dashboard = () => {
  const navigate = useNavigate();
  const [showAlert, setShowAlert] = useState(false);

  // Mock data - in a real app, this would come from an API
  const [dashboardData] = useState({
    totalEnergyConsumed: 2450.5,
    expectedConsumption: 2200.0,
    actualConsumption: 2450.5,
    leaksDetected: 3,
    alerts: [
      {
        id: 1,
        appliance: 'AC Unit 2',
        location: 'Living Room',
        overconsumption: 20,
        baseline: 800,
        current: 960,
        severity: 'high',
        timestamp: new Date().toISOString()
      },
      {
        id: 2,
        appliance: 'Refrigerator',
        location: 'Kitchen',
        overconsumption: 15,
        baseline: 120,
        current: 138,
        severity: 'medium',
        timestamp: new Date(Date.now() - 3600000).toISOString()
      },
      {
        id: 3,
        appliance: 'Water Heater',
        location: 'Basement',
        overconsumption: 8,
        baseline: 200,
        current: 216,
        severity: 'low',
        timestamp: new Date(Date.now() - 7200000).toISOString()
      }
    ],
    savingsPotential: {
      energy: 450.5,
      cost: 67.58,
      percentage: 18.4
    }
  });

  // Simulate energy leak detection
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly trigger alerts for demonstration
      if (Math.random() < 0.1) { // 10% chance every 5 seconds
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 5000);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-soft-gray">
      {/* Header */}
      <motion.header
        className="bg-gradient-teal-green shadow-lg"
        variants={itemVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <motion.div
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.02 }}
            >
              <span className="text-3xl">🌱</span>
              <h1 className="text-2xl font-bold text-white">Energy Leak Detector</h1>
            </motion.div>
            <motion.button
              className="text-white hover:text-green-200 transition-colors duration-200"
              onClick={() => navigate('/')}
              whileHover={{ scale: 1.05 }}
            >
              ← Back to Home
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <motion.main
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Summary Cards */}
        <motion.div variants={itemVariants}>
          <SummaryCards data={dashboardData} />
        </motion.div>

        {/* Charts Section */}
        <motion.div className="mt-8" variants={itemVariants}>
          <ChartsSection data={dashboardData} />
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={itemVariants}
        >
          {/* Alerts Panel */}
          <div className="lg:col-span-2">
            <AlertsPanel alerts={dashboardData.alerts} />
          </div>

          {/* Savings Widget */}
          <div>
            <SavingsWidget savings={dashboardData.savingsPotential} />
          </div>
        </motion.div>
      </motion.main>

      {/* Alert Notification */}
      <AnimatePresence>
        {showAlert && (
          <AlertNotification
            onClose={() => setShowAlert(false)}
            alert={{
              appliance: 'AC Unit 2',
              overconsumption: 20,
              location: 'Living Room'
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;