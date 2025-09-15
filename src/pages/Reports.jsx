import React, { useState } from 'react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import UploadModal from '../components/Contracts/UploadModal';
import { FileBarChart, Download, Calendar, Filter } from 'lucide-react';

const Reports = () => {
  const [showUploadModal, setShowUploadModal] = useState(false);

  return (
    <DashboardLayout onUploadClick={() => setShowUploadModal(true)}>
      <div className="space-y-8">
        {/* Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Reports</h1>
          <p className="text-gray-600">
            Generate comprehensive reports for your contract portfolio.
          </p>
        </div>

        {/* Report Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <FileBarChart className="h-8 w-8 text-blue-600" />
              <h3 className="ml-3 text-lg font-semibold text-gray-900">Risk Assessment</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Detailed risk analysis across your contract portfolio.
            </p>
            <button className="w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
              <Download className="mr-2 h-4 w-4" />
              Coming Soon
            </button>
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

export default Reports;