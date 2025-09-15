import React from 'react';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const LineChart = ({ data }) => {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="day" 
            stroke="#666"
            fontSize={12}
          />
          <YAxis 
            stroke="#666"
            fontSize={12}
            tickFormatter={(value) => `${value} kWh`}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}
            formatter={(value, name) => [
              `${value} kWh`,
              name === 'baseline' ? 'Expected' : 'Actual'
            ]}
            labelFormatter={(label) => `Day: ${label}`}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="baseline"
            stroke="#11998E"
            strokeWidth={3}
            dot={{ fill: '#11998E', strokeWidth: 2, r: 4 }}
            name="Expected Consumption"
          />
          <Line
            type="monotone"
            dataKey="actual"
            stroke="#E63946"
            strokeWidth={3}
            dot={{ fill: '#E63946', strokeWidth: 2, r: 4 }}
            name="Actual Consumption"
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChart;