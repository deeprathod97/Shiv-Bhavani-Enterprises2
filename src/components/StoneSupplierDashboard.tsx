import React, { useState } from 'react';
import { Gem, Edit2, Printer, Download, Search, Receipt } from 'lucide-react';
import { StoneSupplierBill } from '../types/stoneSupplier';

interface StoneSupplierDashboardProps {
  bills: StoneSupplierBill[];
  onEdit: (bill: StoneSupplierBill) => void;
  onPrint: (bill: StoneSupplierBill, style: 'english' | 'stylish') => void;
  onDownloadPDF: (bill: StoneSupplierBill, style: 'english' | 'stylish') => void;
  onCreateSlip: (bill: StoneSupplierBill) => void;
}

const StoneSupplierDashboard: React.FC<StoneSupplierDashboardProps> = ({ 
  bills, 
  onEdit, 
  onPrint, 
  onDownloadPDF,
  onCreateSlip 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [materialFilter, setMaterialFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const filteredBills = bills
    .filter(bill => {
      const matchesSearch = bill.partyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           bill.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           bill.mobileNumber.includes(searchTerm);
      const matchesMaterial = materialFilter === 'all' || bill.material === materialFilter;
      return matchesSearch && matchesMaterial;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'amount':
          return b.totalAmount - a.totalAmount;
        case 'party':
          return a.partyName.localeCompare(b.partyName);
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
      case 'red-silica-stone':
        return 'bg-red-100 text-red-800';
      case 'white-silica-stone':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-purple-100 text-purple-800';
    }
  };

  const getMaterialName = (material: string) => {
    switch (material) {
      case 'red-silica-stone':
        return 'Red Silica Stone';
      case 'white-silica-stone':
        return 'White Silica Stone';
      default:
        return material;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Gem className="w-6 h-6 text-purple-600" />
          <h2 className="text-xl font-bold text-gray-800">Stone Supplier Dashboard</h2>
        </div>
        
        <div className="text-right">
          <p className="text-sm text-gray-600">Total Bills: {filteredBills.length}</p>
          <p className="text-sm text-gray-600">Total Weight: {totalTons.toFixed(2)} tons</p>
          <p className="font-semibold text-purple-700">Total Amount: ₹{totalAmount.toFixed(2)}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by party name, bill number, or mobile..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>
        
        <div className="flex gap-2">
          <select
            value={materialFilter}
            onChange={(e) => setMaterialFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">All Materials</option>
            <option value="red-silica-stone">Red Silica Stone</option>
            <option value="white-silica-stone">White Silica Stone</option>
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="date">Sort by Date</option>
            <option value="amount">Sort by Amount</option>
            <option value="party">Sort by Party</option>
          </select>
        </div>
      </div>

      {/* Bills Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-purple-50">
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Bill No.</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Date</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Party Name</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Mobile</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Material</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Weight</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Price</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Amount</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBills.length === 0 ? (
              <tr>
                <td colSpan={9} className="border border-gray-300 px-4 py-8 text-center text-gray-500">
                  No stone supplier bills found. Create your first bill to get started.
                </td>
              </tr>
            ) : (
              filteredBills.map((bill) => (
                <tr key={bill.id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3 font-medium">{bill.billNumber}</td>
                  <td className="border border-gray-300 px-4 py-3 text-sm">{formatDate(bill.createdAt)}</td>
                  <td className="border border-gray-300 px-4 py-3">
                    <div className="font-medium">{bill.partyName}</div>
                  </td>
                  <td className="border border-gray-300 px-4 py-3 text-sm">{bill.mobileNumber}</td>
                  <td className="border border-gray-300 px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMaterialColor(bill.material)}`}>
                      {getMaterialName(bill.material)}
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-3">{bill.weightInTons} tons</td>
                  <td className="border border-gray-300 px-4 py-3">₹{bill.pricePerTon}</td>
                  <td className="border border-gray-300 px-4 py-3 font-semibold">₹{bill.totalAmount.toFixed(2)}</td>
                  <td className="border border-gray-300 px-4 py-3">
                    <div className="flex gap-1 flex-wrap">
                      <button
                        onClick={() => onEdit(bill)}
                        className="p-1 text-blue-600 hover:bg-blue-100 rounded"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onPrint(bill, 'english')}
                        className="p-1 text-green-600 hover:bg-green-100 rounded"
                        title="Print English"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onPrint(bill, 'stylish')}
                        className="p-1 text-orange-600 hover:bg-orange-100 rounded"
                        title="Print Stylish"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDownloadPDF(bill, 'english')}
                        className="p-1 text-purple-600 hover:bg-purple-100 rounded"
                        title="Download PDF English"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDownloadPDF(bill, 'stylish')}
                        className="p-1 text-pink-600 hover:bg-pink-100 rounded"
                        title="Download PDF Stylish"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onCreateSlip(bill)}
                        className="p-1 text-indigo-600 hover:bg-indigo-100 rounded"
                        title="Create Slip"
                      >
                        <Receipt className="w-4 h-4" />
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

export default StoneSupplierDashboard;