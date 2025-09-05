import React, { useState } from 'react';
import { Save, Calculator, Gem } from 'lucide-react';
import { StoneSupplierBill } from '../types/stoneSupplier';

interface StoneSupplierFormProps {
  onSave: (bill: StoneSupplierBill) => void;
  editingBill?: StoneSupplierBill | null;
  onCancel: () => void;
}

const StoneSupplierForm: React.FC<StoneSupplierFormProps> = ({ onSave, editingBill, onCancel }) => {
  const [formData, setFormData] = useState<Omit<StoneSupplierBill, 'id' | 'createdAt'>>({
    billNumber: editingBill?.billNumber || '',
    partyName: editingBill?.partyName || '',
    mobileNumber: editingBill?.mobileNumber || '',
    material: editingBill?.material || 'red-silica-stone',
    weightInTons: editingBill?.weightInTons || 0,
    pricePerTon: editingBill?.pricePerTon || 0,
    totalAmount: editingBill?.totalAmount || 0,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      
      // Auto-calculate total when weight or price changes
      if (name === 'weightInTons' || name === 'pricePerTon') {
        const weight = name === 'weightInTons' ? parseFloat(value) || 0 : prev.weightInTons;
        const price = name === 'pricePerTon' ? parseFloat(value) || 0 : prev.pricePerTon;
        updated.totalAmount = weight * price;
      }
      
      return updated;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const bill: StoneSupplierBill = {
      id: editingBill?.id || Date.now().toString(),
      ...formData,
      weightInTons: parseFloat(formData.weightInTons.toString()),
      pricePerTon: parseFloat(formData.pricePerTon.toString()),
      totalAmount: parseFloat(formData.totalAmount.toString()),
      createdAt: editingBill?.createdAt || new Date().toISOString(),
    };
    
    onSave(bill);
    
    // Reset form if not editing
    if (!editingBill) {
      setFormData({
        billNumber: '',
        partyName: '',
        mobileNumber: '',
        material: 'red-silica-stone',
        weightInTons: 0,
        pricePerTon: 0,
        totalAmount: 0,
      });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <Gem className="w-6 h-6 text-purple-600" />
        <h2 className="text-xl font-bold text-gray-800">
          {editingBill ? 'Edit Stone Supplier Bill' : 'Create Stone Supplier Bill'}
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
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Party Name
            </label>
            <input
              type="text"
              name="partyName"
              value={formData.partyName}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mobile Number
            </label>
            <input
              type="tel"
              name="mobileNumber"
              value={formData.mobileNumber}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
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
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            >
              <option value="red-silica-stone">Red Silica Stone</option>
              <option value="white-silica-stone">White Silica Stone</option>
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
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price per Ton (₹)
            </label>
            <input
              type="number"
              name="pricePerTon"
              value={formData.pricePerTon}
              onChange={handleInputChange}
              min="0"
              step="0.01"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>
          
          <div className="md:col-span-2">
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
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              readOnly
            />
          </div>
        </div>
        
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex items-center gap-2 bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 transition-colors"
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

export default StoneSupplierForm;