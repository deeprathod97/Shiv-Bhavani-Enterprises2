import React from 'react';
import { StoneSupplierBill } from '../types/stoneSupplier';

interface PrintStoneSupplierBillProps {
  bill: StoneSupplierBill;
  style: 'english' | 'stylish' | 'slip';
}

const PrintStoneSupplierBill: React.FC<PrintStoneSupplierBillProps> = ({ bill, style }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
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

  if (style === 'slip') {
    return (
      <div className="print-bill bg-white p-6 max-w-md mx-auto" style={{ fontFamily: 'monospace' }}>
        <div className="text-center border-b border-gray-400 pb-3 mb-4">
          <h1 className="text-lg font-bold">SHIV BHAVANI ENTERPRISES</h1>
          <p className="text-xs">Silica Stone Supplier</p>
          <p className="text-xs">Chotila 363520 | 9737468847</p>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Bill No:</span>
            <span className="font-bold">{bill.billNumber}</span>
          </div>
          <div className="flex justify-between">
            <span>Date:</span>
            <span>{formatDate(bill.createdAt)}</span>
          </div>
          <div className="border-t border-gray-300 pt-2">
            <p className="font-bold">Party: {bill.partyName}</p>
            <p>Mobile: {bill.mobileNumber}</p>
          </div>
          <div className="border-t border-gray-300 pt-2">
            <p>Material: {getMaterialName(bill.material)}</p>
            <p>Weight: {bill.weightInTons} Tons</p>
            <p>Rate: ₹{bill.pricePerTon}/Ton</p>
          </div>
          <div className="border-t border-gray-400 pt-2 font-bold">
            <div className="flex justify-between text-lg">
              <span>TOTAL:</span>
              <span>₹{bill.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="text-center mt-4 pt-3 border-t border-gray-300">
          <p className="text-xs">Thank you!</p>
        </div>
      </div>
    );
  }

  if (style === 'english') {
    return (
      <div className="print-bill bg-white p-8 max-w-4xl mx-auto" style={{ fontFamily: 'serif' }}>
        {/* Header */}
        <div className="text-center border-b-2 border-gray-800 pb-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">SHIV BHAVANI ENTERPRISES</h1>
          <p className="text-sm text-gray-600">Silica Stone Supplier</p>
          <p className="text-sm text-gray-600">Chotila 363520 | Phone: 9737468847 | Email: deeprathod9797@gmail.com</p>
          <p className="text-xs text-gray-600">GST: 24ILGBR9953D9Z5 | Survey: 23, Block: 8</p>
          <p className="text-xs text-gray-600">Lease Holder: QL1754495113163885 | SSP: 02CHH2762603</p>
        </div>

        {/* Bill Details */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">SUPPLIER BILL</h2>
            <p className="text-sm"><span className="font-medium">Bill No:</span> {bill.billNumber}</p>
            <p className="text-sm"><span className="font-medium">Date:</span> {formatDate(bill.createdAt)}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-gray-800">Supplier Details:</p>
            <p className="font-medium">{bill.partyName}</p>
            <p className="text-sm text-gray-600">Mobile: {bill.mobileNumber}</p>
          </div>
        </div>

        {/* Items Table */}
        <table className="w-full border-collapse border-2 border-gray-800 mb-6">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-800 px-4 py-2 text-left">Description</th>
              <th className="border border-gray-800 px-4 py-2 text-center">Quantity</th>
              <th className="border border-gray-800 px-4 py-2 text-center">Price</th>
              <th className="border border-gray-800 px-4 py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-800 px-4 py-3">{getMaterialName(bill.material)}</td>
              <td className="border border-gray-800 px-4 py-3 text-center">{bill.weightInTons} Tons</td>
              <td className="border border-gray-800 px-4 py-3 text-center">₹{bill.pricePerTon.toFixed(2)}</td>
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
            <p className="text-sm text-gray-600">Thank you for supplying quality materials!</p>
            <p className="text-xs text-gray-500 mt-2">This is a computer generated supplier bill.</p>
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
    <div className="print-bill bg-gradient-to-br from-purple-50 to-pink-50 p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-200 to-pink-200 rounded-lg opacity-20"></div>
        <div className="relative p-6">
          <h1 className="text-4xl font-bold text-purple-900 mb-3" style={{ fontFamily: 'Georgia, serif' }}>
            🕉️ SHIV BHAVANI ENTERPRISES 🕉️
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-3"></div>
          <p className="text-purple-800 font-medium">💎 Premium Silica Stone Supplier 💎</p>
          <p className="text-sm text-purple-700">Chotila 363520 | ☎️ 9737468847 | 📧 deeprathod9797@gmail.com</p>
          <p className="text-xs text-purple-600">GST: 24ILGBR9953D9Z5 | Survey: 23, Block: 8</p>
        </div>
      </div>

      {/* Bill Info Card */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex justify-between items-start">
          <div className="bg-purple-100 rounded-lg p-4">
            <h2 className="text-2xl font-bold text-purple-900 mb-3">📋 SUPPLIER BILL</h2>
            <div className="space-y-1">
              <p className="text-sm"><span className="font-semibold text-purple-800">Bill No:</span> <span className="font-mono bg-purple-50 px-2 py-1 rounded">{bill.billNumber}</span></p>
              <p className="text-sm"><span className="font-semibold text-purple-800">Date:</span> {formatDate(bill.createdAt)}</p>
            </div>
          </div>
          
          <div className="bg-pink-100 rounded-lg p-4 text-right">
            <p className="text-lg font-bold text-pink-900 mb-2">🏢 Supplier:</p>
            <div className="space-y-1">
              <p className="font-bold text-pink-800">{bill.partyName}</p>
              <p className="text-sm text-pink-700">📱 {bill.mobileNumber}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
            <tr>
              <th className="px-6 py-4 text-left font-bold">💎 Description</th>
              <th className="px-6 py-4 text-center font-bold">⚖️ Quantity</th>
              <th className="px-6 py-4 text-center font-bold">💰 Price</th>
              <th className="px-6 py-4 text-right font-bold">💵 Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-purple-200">
              <td className="px-6 py-4 font-medium text-gray-800">{getMaterialName(bill.material)}</td>
              <td className="px-6 py-4 text-center text-gray-700">{bill.weightInTons} Tons</td>
              <td className="px-6 py-4 text-center text-gray-700">₹{bill.pricePerTon.toFixed(2)}</td>
              <td className="px-6 py-4 text-right font-bold text-purple-900">₹{bill.totalAmount.toFixed(2)}</td>
            </tr>
            <tr className="bg-gradient-to-r from-purple-100 to-pink-100">
              <td colSpan={3} className="px-6 py-4 text-right font-bold text-xl text-purple-900">TOTAL AMOUNT:</td>
              <td className="px-6 py-4 text-right font-bold text-2xl text-purple-900">₹{bill.totalAmount.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-end">
        <div className="bg-white rounded-lg p-4 shadow">
          <p className="text-purple-800 font-medium mb-1">🙏 धन्यवाद! Thank you for quality supply!</p>
          <p className="text-xs text-purple-600">This is a computer generated supplier bill.</p>
          <p className="text-xs text-purple-600 mt-1">💎 Quality Stone • Reliable Supply • Fair Prices 💎</p>
        </div>
        
        <div className="text-center">
          <div className="w-48 pt-8">
            <div className="border-t-2 border-purple-500 pt-2">
              <p className="text-purple-800 font-bold">✍️ Authorized Signature</p>
              <p className="text-xs text-purple-600 mt-1">Shiv Bhavani Enterprises</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrintStoneSupplierBill;