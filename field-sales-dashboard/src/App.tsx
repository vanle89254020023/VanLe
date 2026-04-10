import React from 'react';
import { MapPin, Users, DollarSign, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', revenue: 4000, visits: 24 },
  { name: 'Tue', revenue: 3000, visits: 13 },
  { name: 'Wed', revenue: 2000, visits: 98 },
  { name: 'Thu', revenue: 2780, visits: 39 },
  { name: 'Fri', revenue: 1890, visits: 48 },
];

function App() {
  return (
    <div className="min-h-screen p-8 text-gray-800">
      <h1 className="text-3xl font-bold mb-8">Manager Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Total Reps Active</p>
            <p className="text-2xl font-bold">45</p>
          </div>
          <Users className="text-blue-500" size={32} />
        </div>
        <div className="bg-white p-6 rounded-lg shadow flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Today Revenue</p>
            <p className="text-2xl font-bold">$12,400</p>
          </div>
          <DollarSign className="text-green-500" size={32} />
        </div>
        <div className="bg-white p-6 rounded-lg shadow flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Stores Visited</p>
            <p className="text-2xl font-bold">142</p>
          </div>
          <MapPin className="text-orange-500" size={32} />
        </div>
        <div className="bg-white p-6 rounded-lg shadow flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Fraud Alerts</p>
            <p className="text-2xl font-bold text-red-500">2</p>
          </div>
          <Activity className="text-red-500" size={32} />
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Weekly Performance</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#10B981" activeDot={{ r: 8 }} />
              <Line yAxisId="right" type="monotone" dataKey="visits" stroke="#3B82F6" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default App;
