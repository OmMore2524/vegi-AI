import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Shield, Calendar, Settings } from 'lucide-react';
import { getHistory } from '../services/api';

export const Profile = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ total: 0, healthy: 0 });

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await getHistory();
        const history = data.history || [];
        setStats({
          total: history.length,
          healthy: history.filter(h => h.disease === 'Healthy' || !h.disease).length
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchHistory();
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">User Profile</h1>
      
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex items-start gap-8">
        <div className="bg-green-100 p-6 rounded-full flex-shrink-0">
          <User className="w-16 h-16 text-primary-green" />
        </div>
        <div className="space-y-4 flex-1">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{user?.username}</h2>
            <div className="flex items-center gap-2 text-sm mt-1">
              <span className={`px-2 py-0.5 rounded-full font-bold uppercase text-[10px] ${user?.role === 'admin' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-600'}`}>
                {user?.role || 'Member'}
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="flex items-center gap-3 text-gray-600">
              <Mail className="w-5 h-5 text-gray-400" />
              <span>{user?.username}@example.com</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Shield className="w-5 h-5 text-gray-400" />
              <span>Password secured</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Calendar className="w-5 h-5 text-gray-400" />
              <span>Joined recently</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Activity Overview</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Total Scans</span>
              <span className="font-bold text-gray-900">{stats.total}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="text-green-800">Healthy Vegetables Found</span>
              <span className="font-bold text-green-700">{stats.healthy}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5" /> Preferences
          </h3>
          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="form-checkbox text-primary-green rounded focus:ring-primary-green w-4 h-4" defaultChecked />
              <span className="text-gray-700">Email notifications for reports</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="form-checkbox text-primary-green rounded focus:ring-primary-green w-4 h-4" defaultChecked />
              <span className="text-gray-700">Save images to history</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
