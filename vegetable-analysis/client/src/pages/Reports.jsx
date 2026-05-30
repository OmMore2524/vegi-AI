import { useState, useEffect } from 'react';
import { getHistory } from '../services/api';
import { Calendar, Download, Image as ImageIcon, Search } from 'lucide-react';
import { motion } from 'framer-motion';

export const Reports = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await getHistory();
        setHistory(data.history || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const filteredHistory = history.filter(item => 
    item.vegetable_type.toLowerCase().includes(search.toLowerCase()) ||
    item.freshness.toLowerCase().includes(search.toLowerCase())
  );

  const handleExport = (id) => {
    // Dummy export function
    alert(`Exporting PDF for report #${id}`);
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Analysis Reports</h1>
        
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search by vegetable or freshness..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-green focus:border-transparent outline-none transition-all"
          />
          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {filteredHistory.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No reports found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-gray-600 text-sm">
                  <th className="p-4 font-semibold">Date</th>
                  <th className="p-4 font-semibold">Vegetable</th>
                  <th className="p-4 font-semibold">Quality</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredHistory.map((item, index) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    key={item.id} 
                    className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {new Date(item.created_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-green-50 p-2 rounded-lg">
                          <ImageIcon className="w-5 h-5 text-primary-green" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{item.vegetable_type}</p>
                          <p className="text-xs text-gray-500">{Math.round(item.confidence * 100)}% Match</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <span className={`inline-block px-2 py-1 rounded-md text-xs font-medium w-fit ${
                          item.quality_grade === 'A' ? 'bg-green-100 text-green-800' :
                          item.quality_grade === 'B' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          Grade {item.quality_grade}
                        </span>
                        <span className="text-sm text-gray-600">{item.freshness}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      {item.disease && item.disease !== 'Healthy' ? (
                        <span className="text-sm text-red-600 font-medium">{item.disease}</span>
                      ) : (
                        <span className="text-sm text-green-600 font-medium">Healthy</span>
                      )}
                    </td>
                    <td className="p-4">
                      <button 
                        onClick={() => handleExport(item.id)}
                        className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 font-medium"
                      >
                        <Download className="w-4 h-4" /> Export PDF
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
