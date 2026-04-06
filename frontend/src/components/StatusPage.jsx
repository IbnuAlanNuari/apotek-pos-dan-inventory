import React, { useEffect, useState } from 'react';
import { getHealth, getStatus } from '../services/api';
import { CheckCircle, XCircle, Loader2, Database, Globe } from 'lucide-react';

const StatusPage = () => {
  const [health, setHealth] = useState(null);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkConnection = async () => {
      setLoading(true);
      const healthData = await getHealth();
      const statusData = await getStatus();
      setHealth(healthData);
      setStatus(statusData);
      setLoading(false);
    };

    checkConnection();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
        <h2 className="text-xl font-semibold text-gray-700">Checking connection...</h2>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-8">System Connectivity</h1>
        
        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center gap-3">
              <Globe className="text-blue-500" />
              <span className="font-medium text-gray-700">Backend API</span>
            </div>
            {status?.status === 'online' ? (
              <span className="flex items-center gap-1 text-green-600 font-bold">
                <CheckCircle size={18} /> Online
              </span>
            ) : (
              <span className="flex items-center gap-1 text-red-600 font-bold">
                <XCircle size={18} /> Offline
              </span>
            )}
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center gap-3">
              <Database className="text-purple-500" />
              <span className="font-medium text-gray-700">MySQL Database</span>
            </div>
            {health?.database === 'connected' ? (
              <span className="flex items-center gap-1 text-green-600 font-bold">
                <CheckCircle size={18} /> Connected
              </span>
            ) : (
              <span className="flex items-center gap-1 text-red-600 font-bold">
                <XCircle size={18} /> Disconnected
              </span>
            )}
          </div>
        </div>

        <button 
          onClick={() => window.location.reload()}
          className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          Refresh Status
        </button>

        <p className="mt-4 text-center text-sm text-gray-500">
          Last Check: {new Date().toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
};

export default StatusPage;
