import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useContracts } from '../contexts/ContractsContext';
import DashboardLayout from '../components/Layout/DashboardLayout';
import Badge from '../components/UI/Badge';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import ErrorState from '../components/UI/ErrorState';
import UploadModal from '../components/Contracts/UploadModal';
import { 
  ArrowLeft, 
  Calendar, 
  Users, 
  TrendingUp, 
  FileText, 
  AlertTriangle, 
  Lightbulb,
  Eye,
  X
} from 'lucide-react';

const ContractDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchContractDetails, loading, error } = useContracts();
  
  const [contractData, setContractData] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showEvidenceDrawer, setShowEvidenceDrawer] = useState(false);
  const [selectedEvidence, setSelectedEvidence] = useState(null);

  useEffect(() => {
    const loadContractDetails = async () => {
      try {
        const data = await fetchContractDetails(id);
        setContractData(data);
      } catch (err) {
        console.error('Failed to load contract details:', err);
      }
    };

    loadContractDetails();
  }, [id, fetchContractDetails]);

  const getStatusVariant = (status) => {
    switch (status) {
      case 'Active': return 'active';
      case 'Expired': return 'expired';
      case 'Renewal Due': return 'renewal';
      default: return 'default';
    }
  };

  const getRiskVariant = (risk) => {
    switch (risk.toLowerCase()) {
      case 'low': return 'low';
      case 'medium': return 'medium';
      case 'high': return 'high';
      default: return 'default';
    }
  };

  const getInsightIcon = (risk) => {
    switch (risk) {
      case 'High': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'Medium': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'Low': return <Lightbulb className="w-5 h-5 text-green-500" />;
      default: return <Lightbulb className="w-5 h-5 text-gray-500" />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getRiskColor = (riskScore) => {
    if (riskScore <= 40) return 'text-green-600';
    if (riskScore <= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const openEvidenceDrawer = (evidence) => {
    setSelectedEvidence(evidence);
    setShowEvidenceDrawer(true);
  };

  if (loading && !contractData) {
    return (
      <DashboardLayout onUploadClick={() => setShowUploadModal(true)}>
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      </DashboardLayout>
    );
  }

  if (error && !contractData) {
    return (
      <DashboardLayout onUploadClick={() => setShowUploadModal(true)}>
        <ErrorState 
          title="Failed to load contract details"
          message={error}
          onRetry={() => window.location.reload()}
        />
      </DashboardLayout>
    );
  }

  if (!contractData) {
    return (
      <DashboardLayout onUploadClick={() => setShowUploadModal(true)}>
        <ErrorState 
          title="Contract not found"
          message="The requested contract could not be found."
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout onUploadClick={() => setShowUploadModal(true)}>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </button>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between">
            <div className="mb-4 lg:mb-0">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {contractData.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Users className="mr-2 h-4 w-4" />
                  {contractData.parties}
                </div>
                <div className="flex items-center">
                  <Calendar className="mr-2 h-4 w-4" />
                  {formatDate(contractData.start)} - {formatDate(contractData.expiry)}
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">Status:</span>
                <Badge variant={getStatusVariant(contractData.status)}>
                  {contractData.status}
                </Badge>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">Risk Score:</span>
                <span className={`text-sm font-medium ${getRiskColor(contractData.riskScore)}`}>
                  {contractData.riskScore}/100
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="xl:col-span-2 space-y-8">
          {/* Clauses Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Key Clauses</h2>
            <div className="grid gap-4">
              {contractData.clauses.map((clause) => (
                <div key={clause.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-gray-900">{clause.title}</h3>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-500">Confidence:</span>
                      <span className="text-sm font-medium text-green-600">
                        {Math.round(clause.confidence * 100)}%
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700">{clause.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Insights Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">AI Insights</h2>
            <div className="space-y-4">
              {contractData.insights.map((insight) => (
                <div key={insight.id} className="border-l-4 border-l-blue-500 bg-blue-50 p-4 rounded-r-lg">
                  <div className="flex items-start space-x-3">
                    {getInsightIcon(insight.risk)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant={getRiskVariant(insight.risk)} size="sm">
                          {insight.risk} Risk
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-900 mb-2">{insight.message}</p>
                      <p className="text-sm text-gray-600">{insight.recommendation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Evidence Panel */}
        <div className="xl:col-span-1">
          <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Supporting Evidence</h2>
            <div className="space-y-4">
              {contractData.evidence.map((evidence) => (
                <div 
                  key={evidence.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => openEvidenceDrawer(evidence)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-gray-900 text-sm">{evidence.source}</h3>
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4 text-gray-400" />
                      <span className="text-xs text-gray-500">
                        {Math.round(evidence.relevance * 100)}%
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 line-clamp-3">{evidence.snippet}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Evidence Drawer */}
      {showEvidenceDrawer && selectedEvidence && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-hidden z-50">
          <div className="absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Evidence Details</h2>
                <button
                  onClick={() => setShowEvidenceDrawer(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto h-full">
              <div className="mb-4">
                <h3 className="font-medium text-gray-900 mb-2">Source</h3>
                <p className="text-sm text-gray-700">{selectedEvidence.source}</p>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">Relevance Score</h3>
                  <span className="text-sm font-medium text-blue-600">
                    {Math.round(selectedEvidence.relevance * 100)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${selectedEvidence.relevance * 100}%` }}
                  />
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Extracted Text</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {selectedEvidence.snippet}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      <UploadModal 
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
      />
    </DashboardLayout>
  );
};

export default ContractDetail;