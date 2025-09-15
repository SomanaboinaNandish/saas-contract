import React, { useState } from 'react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import UploadModal from '../components/Contracts/UploadModal';
import { BarChart3, TrendingUp, AlertTriangle, PieChart } from 'lucide-react';

const Insights = () => {
  const [showUploadModal, setShowUploadModal] = useState(false);

  return (
    <DashboardLayout onUploadClick={() => setShowUploadModal(true)}>
      <div className="space-y-8">
        {/* Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">AI Insights</h1>
          <p className="text-gray-600">
            Advanced analytics and AI-powered insights for your contract portfolio.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Risk Analysis</p>
                <p className="text-2xl font-semibold text-gray-900">Coming Soon</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Trends</p>
                <p className="text-2xl font-semibold text-gray-900">Coming Soon</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Alerts</p>
                <p className="text-2xl font-semibold text-gray-900">Coming Soon</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center">
              <PieChart className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Reports</p>
                <p className="text-2xl font-semibold text-gray-900">Coming Soon</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <UploadModal 
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
      />
    </DashboardLayout>
  );
};

export default Insights;