import React, { createContext, useContext, useState, useEffect } from 'react';

const ContractsContext = createContext();

export const useContracts = () => {
  const context = useContext(ContractsContext);
  if (!context) {
    throw new Error('useContracts must be used within a ContractsProvider');
  }
  return context;
};

export const ContractsProvider = ({ children }) => {
  const [contracts, setContracts] = useState([]);
  const [contractDetails, setContractDetails] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Filters and search
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [riskFilter, setRiskFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Fetch contracts list
  const fetchContracts = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const response = await fetch('/contracts.json');
      if (!response.ok) {
        throw new Error('Failed to fetch contracts');
      }
      
      const data = await response.json();
      setContracts(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching contracts:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch contract details
  const fetchContractDetails = async (contractId) => {
    // Return cached details if already loaded
    if (contractDetails[contractId]) {
      return contractDetails[contractId];
    }

    setLoading(true);
    setError(null);
    
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const response = await fetch('/contract-details.json');
      if (!response.ok) {
        throw new Error('Failed to fetch contract details');
      }
      
      const allDetails = await response.json();
      const details = allDetails[contractId];
      
      if (!details) {
        throw new Error('Contract not found');
      }
      
      setContractDetails(prev => ({
        ...prev,
        [contractId]: details
      }));
      
      return details;
    } catch (err) {
      setError(err.message);
      console.error('Error fetching contract details:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Filter contracts based on search and filters
  const filteredContracts = contracts.filter(contract => {
    const matchesSearch = searchTerm === '' || 
      contract.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.parties.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === '' || contract.status === statusFilter;
    const matchesRisk = riskFilter === '' || contract.risk === riskFilter;
    
    return matchesSearch && matchesStatus && matchesRisk;
  });

  // Paginate filtered contracts
  const totalPages = Math.ceil(filteredContracts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedContracts = filteredContracts.slice(startIndex, startIndex + itemsPerPage);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, riskFilter]);

  // Load contracts on mount
  useEffect(() => {
    fetchContracts();
  }, []);

  const value = {
    contracts,
    contractDetails,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    riskFilter,
    setRiskFilter,
    currentPage,
    setCurrentPage,
    totalPages,
    filteredContracts,
    paginatedContracts,
    fetchContracts,
    fetchContractDetails,
    itemsPerPage
  };

  return (
    <ContractsContext.Provider value={value}>
      {children}
    </ContractsContext.Provider>
  );
};