import React, { useState } from 'react';
import { useContracts } from '../contexts/ContractsContext';
import DashboardLayout from '../components/Layout/DashboardLayout';
import ContractsFilters from '../components/Contracts/ContractsFilters';
import ContractsTable from '../components/Contracts/ContractsTable';
import ContractsPagination from '../components/Contracts/ContractsPagination';
import UploadModal from '../components/Contracts/UploadModal';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import ErrorState from '../components/UI/ErrorState';
import EmptyState from '../components/UI/EmptyState';
import { FileText, TrendingUp, Users, Calendar } from 'lucide-react';

const Dashboard = () => {
  const { 
    loading, 
    error, 
    paginatedContracts, 
    contracts, 
    fetchContracts 
  } = useContracts();
  
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Stats calculation
  const stats = {
    total: contracts.length,
    active: contracts.filter(c => c.status === 'Active').length,
    renewalDue: contracts.filter(c => c.status === 'Renewal Due').length,
    expired: contracts.filter(c => c.status === 'Expired').length,
    avgRiskScore: contracts.length > 0 
      ? Math.round(contracts.reduce((sum, c) => sum + c.riskScore, 0) / contracts.length)
      : 0
  };

  if (loading && contracts.length === 0) {
    return (
      <DashboardLayout onUploadClick={() => setShowUploadModal(true)}>
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      </DashboardLayout>
    );
  }

  if (error && contracts.length === 0) {
    return (
      <DashboardLayout onUploadClick={() => setShowUploadModal(true)}>
        <ErrorState 
          title="Failed to load contracts"
          message={error}
          onRetry={fetchContracts}
        />
      </DashboardLayout>
    );
  }

  if (!loading && contracts.length === 0) {
    return (
      <DashboardLayout onUploadClick={() => setShowUploadModal(true)}>
        <EmptyState
          icon={FileText}
          title="No contracts yet"
          description="Start by uploading your first contract to begin managing your agreements with AI-powered insights."
          action={() => setShowUploadModal(true)}
          actionLabel="Upload Contract"
        />
        <UploadModal 
          isOpen={showUploadModal}
          onClose={() => setShowUploadModal(false)}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout onUploadClick={() => setShowUploadModal(true)}>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Contracts</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.active}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Calendar className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Renewal Due</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.renewalDue}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <TrendingUp className="h-8 w-8 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Avg Risk Score</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.avgRiskScore}/100</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <ContractsFilters />

      {/* Contracts Table */}
      {loading ? (
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <>
          <ContractsTable contracts={paginatedContracts} />
          <ContractsPagination />
        </>
      )}

      {/* Upload Modal */}
      <UploadModal 
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
      />
    </DashboardLayout>
  );
};

export default Dashboard;