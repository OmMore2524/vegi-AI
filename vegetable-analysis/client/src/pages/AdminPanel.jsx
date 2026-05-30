import { useState, useEffect } from 'react';
import { getDashboardStats } from '../services/api';
import { Users, Activity, Target } from 'lucide-react';

export const AdminPanel = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        if (!data.is_admin) {
          setError('Access Denied. You do not have admin privileges.');
        } else {
          setStats(data);
        }
      } catch (err) {
        setError('Failed to load admin statistics.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="flex justify-center h-64 items-center">Loading Admin Panel...</div>;
  
  if (error) return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-red-50 text-red-700 rounded-2xl border border-red-100 text-center font-bold">
      {error}
    </div>
  );

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">System Administration</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-blue-50 p-4 rounded-xl">
            <Users className="w-8 h-8 text-blue-500" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Platform Users</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.total_users}</h3>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-green-50 p-4 rounded-xl">
            <Activity className="w-8 h-8 text-primary-green" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Platform Analyses</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.total_analyses}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-purple-50 p-4 rounded-xl">
            <Target className="w-8 h-8 text-purple-500" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Diseases Flagged</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.disease_count}</h3>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-6">System Status</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
            <div>
              <p className="font-bold text-gray-900">AI Inference Service</p>
              <p className="text-sm text-gray-500">TensorFlow & OpenCV models</p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-bold">Operational</span>
          </div>
          <div className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
            <div>
              <p className="font-bold text-gray-900">Database Connection</p>
              <p className="text-sm text-gray-500">SQLite (Primary)</p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-bold">Operational</span>
          </div>
        </div>
      </div>
    </div>
  );
};
