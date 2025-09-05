import React, { useState } from 'react';
import { Save, Calculator, Truck } from 'lucide-react';
import { Bill } from '../types/bill';

interface BillFormProps {
  onSave: (bill: Bill) => void;
  editingBill?: Bill | null;
  onCancel: () => void;
}

const BillForm: React.FC<BillFormProps> = ({ onSave, editingBill, onCancel }) => {
  const [formData, setFormData] = useState<Omit<Bill, 'id' | 'createdAt'>>({
    billNumber: editingBill?.billNumber || '',
    customerName: editingBill?.customerName || '',
    customerAddress: editingBill?.customerAddress || '',
    customerMobile: editingBill?.customerMobile || '',
    vehicleNumber: editingBill?.vehicleNumber || '',
    material: editingBill?.material || 'red-sand',
    weightInTons: editingBill?.weightInTons || 0,
    ratePerTon: editingBill?.ratePerTon || 0,
    totalAmount: editingBill?.totalAmount || 0,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      
      // Auto-calculate total when weight or rate changes
      if (name === 'weightInTons' || name === 'ratePerTon') {
        const weight = name === 'weightInTons' ? parseFloat(value) || 0 : prev.weightInTons;
        const rate = name === 'ratePerTon' ? parseFloat(value) || 0 : prev.ratePerTon;
        updated.totalAmount = weight * rate;
      }
      
      return updated;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const bill: Bill = {
      id: editingBill?.id || Date.now().toString(),
      ...formData,
      weightInTons: parseFloat(formData.weightInTons.toString()),
      ratePerTon: parseFloat(formData.ratePerTon.toString()),
      totalAmount: parseFloat(formData.totalAmount.toString()),
      createdAt: editingBill?.createdAt || new Date().toISOString(),
    };
    
    onSave(bill);
    
    // Reset form if not editing
    if (!editingBill) {
      setFormData({
        billNumber: '',
        customerName: '',
        customerAddress: '',
        customerMobile: '',
        vehicleNumber: '',
        material: 'red-sand',
        weightInTons: 0,
        ratePerTon: 0,
        totalAmount: 0,
      });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <Calculator className="w-6 h-6 text-amber-600" />
        <h2 className="text-xl font-bold text-gray-800">
          {editingBill ? 'Edit Bill' : 'Create New Bill'}
        </h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bill Number
            </label>
            <input
              type="text"
              name="billNumber"
              value={formData.billNumber}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Customer Name
            </label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Customer Address
            </label>
            <input
              type="text"
              name="customerAddress"
              value={formData.customerAddress}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mobile Number
            </label>
            <input
              type="tel"
              name="customerMobile"
              value={formData.customerMobile}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Truck className="inline w-4 h-4 mr-1" />
              Vehicle Number
            </label>
            <input
              type="text"
              name="vehicleNumber"
              value={formData.vehicleNumber}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Material Type
            </label>
            <select
              name="material"
              value={formData.material}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            >
              <option value="red-sand">Red Sand</option>
              <option value="white-sand">White Sand</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Weight (Tons)
            </label>
            <input
              type="number"
              name="weightInTons"
              value={formData.weightInTons}
              onChange={handleInputChange}
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rate per Ton (₹)
            </label>
            <input
              type="number"
              name="ratePerTon"
              value={formData.ratePerTon}
              onChange={handleInputChange}
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Total Amount (₹)
            </label>
            <input
              type="number"
              name="totalAmount"
              value={formData.totalAmount.toFixed(2)}
              onChange={handleInputChange}
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-amber-500"
              readOnly
            />
          </div>
        </div>
        
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex items-center gap-2 bg-amber-600 text-white px-6 py-2 rounded-md hover:bg-amber-700 transition-colors"
          >
            <Save className="w-4 h-4" />
            {editingBill ? 'Update Bill' : 'Save Bill'}
          </button>
          
          {editingBill && (
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default BillForm;