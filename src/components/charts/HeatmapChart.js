import React from 'react';

const HeatmapChart = ({ data }) => {
  // Simple heatmap implementation
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue;

  const getIntensity = (value) => {
    const normalized = (value - minValue) / range;
    return Math.max(0.1, normalized);
  };

  const getColor = (intensity) => {
    if (intensity < 0.3) return 'bg-green-100';
    if (intensity < 0.5) return 'bg-yellow-100';
    if (intensity < 0.7) return 'bg-orange-100';
    return 'bg-red-100';
  };

  const getBorderColor = (intensity) => {
    if (intensity < 0.3) return 'border-green-300';
    if (intensity < 0.5) return 'border-yellow-300';
    if (intensity < 0.7) return 'border-orange-300';
    return 'border-red-300';
  };

  return (
    <div className="space-y-4">
      {/* Legend */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600">Low Consumption</span>
        <div className="flex space-x-1">
          <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
          <div className="w-4 h-4 bg-yellow-100 border border-yellow-300 rounded"></div>
          <div className="w-4 h-4 bg-orange-100 border border-orange-300 rounded"></div>
          <div className="w-4 h-4 bg-red-100 border border-red-300 rounded"></div>
        </div>
        <span className="text-gray-600">High Consumption</span>
      </div>

      {/* Heatmap Grid */}
      <div className="grid grid-cols-7 gap-1">
        {data.map((item, index) => {
          const intensity = getIntensity(item.value);
          const colorClass = getColor(intensity);
          const borderClass = getBorderColor(intensity);
          const date = new Date(item.date);
          const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
          const dayNumber = date.getDate();

          return (
            <div
              key={index}
              className={`${colorClass} ${borderClass} border-2 rounded-lg p-2 text-center hover:shadow-md transition-all duration-200 cursor-pointer`}
              style={{ opacity: 0.5 + intensity * 0.5 }}
              title={`${dayName} ${dayNumber}: ${item.value} kWh`}
            >
              <div className="text-xs font-medium text-gray-700">
                {dayNumber}
              </div>
              <div className="text-xs text-gray-500">
                {item.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Week labels */}
      <div className="grid grid-cols-7 gap-1 text-xs text-gray-500 text-center">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
          <div key={index} className="py-1">
            {day}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeatmapChart;