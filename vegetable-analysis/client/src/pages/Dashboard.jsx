import { useState, useEffect, useContext } from 'react';
import { getDashboardStats, getHistory } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Activity, CheckCircle, AlertTriangle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, historyData] = await Promise.all([
          getDashboardStats(),
          getHistory()
        ]);
        setStats(statsData);
        setHistory(historyData.history?.slice(0, 5) || []); // recent 5
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-64 font-bold text-gray-500">Loading Dashboard...</div>;
  }

  const freshnessChartData = Object.keys(stats?.freshness_distribution || {}).map(key => ({
    name: key,
    value: stats.freshness_distribution[key]
  }));

  const gradeChartData = Object.keys(stats?.grade_distribution || {}).map(key => ({
    name: `Grade ${key}`,
    value: stats.grade_distribution[key]
  }));

  const COLORS = ['#22C55E', '#EAB308', '#EF4444', '#3B82F6', '#8B5CF6'];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.username} 👋
        </h1>
        {user?.role === 'admin' && (
          <span className="flex items-center gap-1 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold uppercase">
            <ShieldCheck className="w-4 h-4" /> Admin View
          </span>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="bg-blue-50 p-4 rounded-xl">
            <Activity className="w-8 h-8 text-blue-500" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Analyzed</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats?.total_analyses || 0}</h3>
          </div>
        </motion.div>
        
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.1}} className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="bg-green-50 p-4 rounded-xl">
            <CheckCircle className="w-8 h-8 text-primary-green" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Grade A Items</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats?.grade_distribution?.A || 0}</h3>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.2}} className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="bg-red-50 p-4 rounded-xl">
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Diseases Detected</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats?.disease_count || 0}</h3>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-96">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Freshness Distribution</h3>
          {freshnessChartData.some(d => d.value > 0) ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={freshnessChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {freshnessChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-400">No data available</div>
          )}
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-96">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Quality Grade Trends</h3>
          {gradeChartData.some(d => d.value > 0) ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gradeChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill:'#6B7280'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill:'#6B7280'}} allowDecimals={false} />
                <Tooltip cursor={{fill: '#F3F4F6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="value" fill="#3B82F6" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-400">No data available</div>
          )}
        </div>
      </div>

      {/* Recent History Table preview */}
      {history.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">Recent Analyses</h3>
          </div>
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="px-6 py-4 font-semibold">Vegetable</th>
                <th className="px-6 py-4 font-semibold">Quality</th>
                <th className="px-6 py-4 font-semibold">Disease</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h, i) => (
                <tr key={i} className="border-t border-gray-100 hover:bg-gray-50/50">
                  <td className="px-6 py-4 font-medium text-gray-900">{h.vegetable_type}</td>
                  <td className="px-6 py-4"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold">Grade {h.quality_grade}</span></td>
                  <td className="px-6 py-4">{h.disease}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
