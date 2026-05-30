import { useState, useRef } from 'react';
import { analyzeVegetableType, analyzeFreshness, analyzeDisease } from '../services/api';
import { UploadCloud, Image as ImageIcon, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Analyzer = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0); // For multi-step
  const [statusText, setStatusText] = useState('');
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => { e.preventDefault(); };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type.startsWith('image/')) {
      setFile(droppedFile);
      setPreview(URL.createObjectURL(droppedFile));
      setResults(null);
      setProgress(0);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResults(null);
      setProgress(0);
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    setProgress(10);
    setStatusText('Identifying vegetable type...');
    
    try {
      // Step 1: Detect Type
      const vegData = await analyzeVegetableType(file);
      setProgress(40);
      setStatusText('Analyzing freshness...');
      
      // Step 2: Freshness
      const freshnessData = await analyzeFreshness(vegData.filename, vegData.type);
      setProgress(75);
      setStatusText('Detecting diseases & grading quality...');
      
      // Step 3: Disease & Quality
      const finalData = await analyzeDisease(
        vegData.filename, 
        vegData.type, 
        freshnessData.score, 
        vegData.confidence, 
        freshnessData.status
      );
      setProgress(100);
      
      setResults({
        type: vegData.type,
        confidence: vegData.confidence,
        bbox: vegData.bbox,
        error: vegData.error,
        visualMetrics: vegData.visual_features,
        freshness: freshnessData,
        diseaseAndQuality: finalData.disease_and_quality,
        nutrition: finalData.nutrition
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to analyze image');
    } finally {
      setLoading(false);
      setTimeout(() => setProgress(0), 1000);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Vegetable Analyzer</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="space-y-4">
          <div 
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all ${preview ? 'border-primary-green bg-green-50/30' : 'border-gray-300 hover:border-primary-green hover:bg-gray-50'}`}
          >
            {preview ? (
              <div className="relative group">
                <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded-lg object-contain" />
                <button 
                  onClick={() => { setFile(null); setPreview(null); setResults(null); }}
                  className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white font-medium rounded-lg transition-opacity"
                >
                  Change Image
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center space-y-4 py-8">
                <div className="bg-primary-green/10 p-4 rounded-full">
                  <UploadCloud className="w-10 h-10 text-primary-green" />
                </div>
                <div>
                  <p className="text-lg font-medium text-gray-700">Drag & Drop your image here</p>
                  <p className="text-sm text-gray-500">or click to browse from your computer</p>
                </div>
                <button 
                  onClick={() => fileInputRef.current.click()}
                  className="bg-white border border-gray-200 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors mt-2"
                >
                  Select File
                </button>
              </div>
            )}
            <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFileChange} />
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              {error}
            </div>
          )}

          {progress > 0 && progress < 100 && (
            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
              <div className="bg-primary-green h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
              <p className="text-sm text-gray-500 mt-2 text-center">{statusText}</p>
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={!file || loading}
            className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
              !file || loading ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-primary-green text-white hover:bg-dark-green shadow-lg hover:shadow-xl'
            }`}
          >
            {loading ? <><Loader2 className="w-6 h-6 animate-spin" /> Analyzing...</> : <><ImageIcon className="w-6 h-6" /> Analyze Vegetable</>}
          </button>
        </div>

        {/* Results Section */}
        <AnimatePresence>
          {results && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                <CheckCircle2 className="w-8 h-8 text-primary-green" />
                <h2 className="text-2xl font-bold text-gray-900">Analysis Complete</h2>
              </div>

              {results.error && (
                <div className="bg-amber-50 border border-yellow-200 p-4 rounded-xl flex items-start gap-3 mb-6">
                  <AlertCircle className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-amber-800">Quality Warning</p>
                    <p className="text-amber-700 text-sm mt-1">{results.error}</p>
                  </div>
                </div>
              )}

              <div className="space-y-6">
                {results.visualMetrics && (
                  <div className="bg-surface-container-high/40 rounded-xl p-4 border border-outline-variant/10">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-3">Genuine AI Visual Metrics</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div>
                        <p className="text-[10px] text-on-surface-variant/60">Greenness</p>
                        <p className="text-sm font-mono font-bold text-primary">{(results.visualMetrics.greenness * 100).toFixed(1)}%</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-on-surface-variant/60">Brownness (Rot)</p>
                        <p className="text-sm font-mono font-bold text-error">{(results.visualMetrics.brownness * 100).toFixed(1)}%</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-on-surface-variant/60">Brightness</p>
                        <p className="text-sm font-mono font-bold">{(results.visualMetrics.brightness).toFixed(0)}/255</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-on-surface-variant/60">Clarity</p>
                        <p className="text-sm font-mono font-bold">{(results.visualMetrics.variance).toFixed(0)}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-sm text-gray-500 mb-1">Detected Type</p>
                    <p className="text-xl font-bold text-gray-900">{results.type}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-sm text-gray-500 mb-1">Confidence</p>
                    <p className="text-xl font-bold text-primary-green">{Math.round(results.confidence * 100)}%</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-sm text-gray-500 mb-1">Freshness</p>
                    <p className="text-xl font-bold text-gray-900">{results.freshness.status}</p>
                    <p className="text-xs text-gray-500 mt-1">Score: {Math.round(results.freshness.score * 100)}%</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl">
                    <p className="text-sm text-gray-500 mb-1">Quality Grade</p>
                    <p className="text-xl font-bold text-blue-600">Grade {results.diseaseAndQuality.quality_grade}</p>
                  </div>
                </div>
                
                <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl">
                    <p className="font-bold text-blue-800">Shelf Life</p>
                    <p className="text-blue-600 mt-1">{results.freshness.shelf_life_estimation} - {results.freshness.recommendation}</p>
                </div>

                {results.diseaseAndQuality.disease.name !== 'Healthy' && (
                  <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-red-800">Disease: {results.diseaseAndQuality.disease.name}</p>
                      <p className="text-red-600 text-sm mt-1">Severity: {Math.round(results.diseaseAndQuality.disease.severity * 100)}%</p>
                      <p className="text-red-600 text-sm mt-1">Action: {results.diseaseAndQuality.disease.treatment}</p>
                    </div>
                  </div>
                )}

                {results.nutrition && Object.keys(results.nutrition).length > 0 && (
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Nutritional Value</h3>
                    <div className="grid grid-cols-3 gap-2">
                      {Object.entries(results.nutrition).map(([key, value]) => (
                        <div key={key} className="bg-green-50/50 p-3 rounded-lg border border-green-100">
                          <p className="text-xs text-gray-500 capitalize">{key}</p>
                          <p className="font-medium text-gray-900">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
