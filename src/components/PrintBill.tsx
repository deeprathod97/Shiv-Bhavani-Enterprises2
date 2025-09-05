import React from 'react';
import { Bill } from '../types/bill';

interface PrintBillProps {
  bill: Bill;
  style: 'english' | 'stylish';
}

const PrintBill: React.FC<PrintBillProps> = ({ bill, style }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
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

  if (style === 'english') {
    return (
      <div className="print-bill bg-white p-8 max-w-4xl mx-auto" style={{ fontFamily: 'serif' }}>
        {/* Header */}
        <div className="text-center border-b-2 border-gray-800 pb-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">SHIV BHAVANI ENTERPRISES</h1>
          <p className="text-sm text-gray-600">Chotila 363520 | Phone: 9737468847 | Email: deeprathod9797@gmail.com</p>
          <p className="text-xs text-gray-600">GST: 24ILGBR9953D9Z5 | Survey: 23, Block: 8</p>
          <p className="text-xs text-gray-600">Lease Holder: QL1754495113163885 | SSP: 02CHH2762603</p>
        </div>

        {/* Bill Details */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">INVOICE</h2>
            <p className="text-sm"><span className="font-medium">Bill No:</span> {bill.billNumber}</p>
            <p className="text-sm"><span className="font-medium">Date:</span> {formatDate(bill.createdAt)}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-gray-800">Bill To:</p>
            <p className="font-medium">{bill.customerName}</p>
            <p className="text-sm text-gray-600">{bill.customerAddress}</p>
            <p className="text-sm text-gray-600">Mobile: {bill.customerMobile}</p>
            <p className="text-sm text-gray-600">Vehicle: {bill.vehicleNumber}</p>
          </div>
        </div>

        {/* Items Table */}
        <table className="w-full border-collapse border-2 border-gray-800 mb-6">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-800 px-4 py-2 text-left">Description</th>
              <th className="border border-gray-800 px-4 py-2 text-center">Quantity</th>
              <th className="border border-gray-800 px-4 py-2 text-center">Rate</th>
              <th className="border border-gray-800 px-4 py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-800 px-4 py-3">{getMaterialName(bill.material)}</td>
              <td className="border border-gray-800 px-4 py-3 text-center">{bill.weightInTons} Tons</td>
              <td className="border border-gray-800 px-4 py-3 text-center">₹{bill.ratePerTon.toFixed(2)}</td>
              <td className="border border-gray-800 px-4 py-3 text-right font-medium">₹{bill.totalAmount.toFixed(2)}</td>
            </tr>
            <tr>
              <td colSpan={3} className="border border-gray-800 px-4 py-3 text-right font-bold">TOTAL:</td>
              <td className="border border-gray-800 px-4 py-3 text-right font-bold text-lg">₹{bill.totalAmount.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>

        {/* Footer */}
        <div className="flex justify-between items-end">
          <div>
            <p className="text-sm text-gray-600">Thank you for your business!</p>
            <p className="text-xs text-gray-500 mt-2">This is a computer generated invoice.</p>
          </div>
          <div className="text-center">
            <div className="border-t border-gray-400 w-48 mt-8 pt-2">
              <p className="text-sm font-medium">Authorized Signature</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Stylish format
  return (
    <div className="print-bill bg-gradient-to-br from-amber-50 to-orange-50 p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-200 to-orange-200 rounded-lg opacity-20"></div>
        <div className="relative p-6">
          <h1 className="text-4xl font-bold text-amber-900 mb-3" style={{ fontFamily: 'Georgia, serif' }}>
            🕉️ SHIV BHAVANI ENTERPRISES 🕉️
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto mb-3"></div>
          <p className="text-amber-800 font-medium">Premium Quality Sand Supplier</p>
          <p className="text-sm text-amber-700">Chotila 363520 | ☎️ 9737468847 | 📧 deeprathod9797@gmail.com</p>
          <p className="text-xs text-amber-600">GST: 24ILGBR9953D9Z5 | Survey: 23, Block: 8</p>
        </div>
      </div>

      {/* Bill Info Card */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex justify-between items-start">
          <div className="bg-amber-100 rounded-lg p-4">
            <h2 className="text-2xl font-bold text-amber-900 mb-3">📋 INVOICE</h2>
            <div className="space-y-1">
              <p className="text-sm"><span className="font-semibold text-amber-800">Bill No:</span> <span className="font-mono bg-amber-50 px-2 py-1 rounded">{bill.billNumber}</span></p>
              <p className="text-sm"><span className="font-semibold text-amber-800">Date:</span> {formatDate(bill.createdAt)}</p>
            </div>
          </div>
          
          <div className="bg-orange-100 rounded-lg p-4 text-right">
            <p className="text-lg font-bold text-orange-900 mb-2">👤 Bill To:</p>
            <div className="space-y-1">
              <p className="font-bold text-orange-800">{bill.customerName}</p>
              <p className="text-sm text-orange-700">📍 {bill.customerAddress}</p>
              <p className="text-sm text-orange-700">📱 {bill.customerMobile}</p>
              <p className="text-sm text-orange-700">🚛 {bill.vehicleNumber}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
            <tr>
              <th className="px-6 py-4 text-left font-bold">🏗️ Description</th>
              <th className="px-6 py-4 text-center font-bold">⚖️ Quantity</th>
              <th className="px-6 py-4 text-center font-bold">💰 Rate</th>
              <th className="px-6 py-4 text-right font-bold">💵 Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-amber-200">
              <td className="px-6 py-4 font-medium text-gray-800">{getMaterialName(bill.material)}</td>
              <td className="px-6 py-4 text-center text-gray-700">{bill.weightInTons} Tons</td>
              <td className="px-6 py-4 text-center text-gray-700">₹{bill.ratePerTon.toFixed(2)}</td>
              <td className="px-6 py-4 text-right font-bold text-amber-900">₹{bill.totalAmount.toFixed(2)}</td>
            </tr>
            <tr className="bg-gradient-to-r from-amber-100 to-orange-100">
              <td colSpan={3} className="px-6 py-4 text-right font-bold text-xl text-amber-900">TOTAL AMOUNT:</td>
              <td className="px-6 py-4 text-right font-bold text-2xl text-amber-900">₹{bill.totalAmount.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-end">
        <div className="bg-white rounded-lg p-4 shadow">
          <p className="text-amber-800 font-medium mb-1">🙏 धन्यवाद! Thank you for your business!</p>
          <p className="text-xs text-amber-600">This is a computer generated invoice.</p>
          <p className="text-xs text-amber-600 mt-1">🌟 Quality Sand • Timely Delivery • Fair Prices 🌟</p>
        </div>
        
        <div className="text-center">
          <div className="w-48 pt-8">
            <div className="border-t-2 border-amber-500 pt-2">
              <p className="text-amber-800 font-bold">✍️ Authorized Signature</p>
              <p className="text-xs text-amber-600 mt-1">Shiv Bhavani Enterprises</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrintBill;