import React, { useState } from 'react';
import { FileText, Edit2, Printer, Download, Eye, Search, Filter } from 'lucide-react';
import { Bill } from '../types/bill';

interface DashboardProps {
  bills: Bill[];
  onEdit: (bill: Bill) => void;
  onPrint: (bill: Bill) => void;
  onDownloadPDF: (bill: Bill) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ bills, onEdit, onPrint, onDownloadPDF }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [materialFilter, setMaterialFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const filteredBills = bills
    .filter(bill => {
      const matchesSearch = bill.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           bill.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           bill.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesMaterial = materialFilter === 'all' || bill.material === materialFilter;
      return matchesSearch && matchesMaterial;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'amount':
          return b.totalAmount - a.totalAmount;
        case 'customer':
          return a.customerName.localeCompare(b.customerName);
        default:
          return 0;
      }
    });

  const totalAmount = filteredBills.reduce((sum, bill) => sum + bill.totalAmount, 0);
  const totalTons = filteredBills.reduce((sum, bill) => sum + bill.weightInTons, 0);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMaterialColor = (material: string) => {
    switch (material) {
      case 'red-sand':
        return 'bg-red-100 text-red-800';
      case 'white-sand':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getMaterialName = (material: string) => {
    switch (material) {
      case 'red-sand':
        return 'Red Sand';
      case 'white-sand':
        return 'White Sand';
      default:
        return material;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <FileText className="w-6 h-6 text-amber-600" />
          <h2 className="text-xl font-bold text-gray-800">Bills Dashboard</h2>
        </div>
        
        <div className="text-right">
          <p className="text-sm text-gray-600">Total Bills: {filteredBills.length}</p>
          <p className="text-sm text-gray-600">Total Weight: {totalTons.toFixed(2)} tons</p>
          <p className="font-semibold text-amber-700">Total Amount: ₹{totalAmount.toFixed(2)}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by customer, bill number, or vehicle..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>
        
        <div className="flex gap-2">
          <select
            value={materialFilter}
            onChange={(e) => setMaterialFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="all">All Materials</option>
            <option value="red-sand">Red Sand</option>
            <option value="white-sand">White Sand</option>
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="date">Sort by Date</option>
            <option value="amount">Sort by Amount</option>
            <option value="customer">Sort by Customer</option>
          </select>
        </div>
      </div>

      {/* Bills Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-amber-50">
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Bill No.</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Date</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Customer</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Vehicle</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Material</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Weight</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Rate</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Amount</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBills.length === 0 ? (
              <tr>
                <td colSpan={9} className="border border-gray-300 px-4 py-8 text-center text-gray-500">
                  No bills found. Create your first bill to get started.
                </td>
              </tr>
            ) : (
              filteredBills.map((bill) => (
                <tr key={bill.id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3 font-medium">{bill.billNumber}</td>
                  <td className="border border-gray-300 px-4 py-3 text-sm">{formatDate(bill.createdAt)}</td>
                  <td className="border border-gray-300 px-4 py-3">
                    <div>
                      <div className="font-medium">{bill.customerName}</div>
                      <div className="text-xs text-gray-500">{bill.customerMobile}</div>
                    </div>
                  </td>
                  <td className="border border-gray-300 px-4 py-3 font-mono text-sm">{bill.vehicleNumber}</td>
                  <td className="border border-gray-300 px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMaterialColor(bill.material)}`}>
                      {getMaterialName(bill.material)}
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-3">{bill.weightInTons} tons</td>
                  <td className="border border-gray-300 px-4 py-3">₹{bill.ratePerTon}</td>
                  <td className="border border-gray-300 px-4 py-3 font-semibold">₹{bill.totalAmount.toFixed(2)}</td>
                  <td className="border border-gray-300 px-4 py-3">
                    <div className="flex gap-1">
                      <button
                        onClick={() => onEdit(bill)}
                        className="p-1 text-blue-600 hover:bg-blue-100 rounded"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onPrint(bill)}
                        className="p-1 text-green-600 hover:bg-green-100 rounded"
                        title="Print"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDownloadPDF(bill)}
                        className="p-1 text-purple-600 hover:bg-purple-100 rounded"
                        title="Download PDF"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;