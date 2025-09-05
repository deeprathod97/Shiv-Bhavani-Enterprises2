import React, { useState } from 'react';
import { Save, Truck } from 'lucide-react';
import { Vehicle } from '../types/vehicle';

interface VehicleFormProps {
  onSave: (vehicle: Vehicle) => void;
  editingVehicle?: Vehicle | null;
  onCancel: () => void;
}

const VehicleForm: React.FC<VehicleFormProps> = ({ onSave, editingVehicle, onCancel }) => {
  const [formData, setFormData] = useState<Omit<Vehicle, 'id' | 'createdAt' | 'lastUpdated'>>({
    vehicleNumber: editingVehicle?.vehicleNumber || '',
    vehicleType: editingVehicle?.vehicleType || 'construction',
    category: editingVehicle?.category || '',
    rtoNumber: editingVehicle?.rtoNumber || '',
    description: editingVehicle?.description || '',
    status: editingVehicle?.status || 'available',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const vehicle: Vehicle = {
      id: editingVehicle?.id || Date.now().toString(),
      ...formData,
      createdAt: editingVehicle?.createdAt || new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
    };
    
    onSave(vehicle);
  };

  const constructionCategories = [
    'John Deere Tractor Loader 4x4',
    'JCB',
    'Tarex Cat Wheel Loader',
    'Volvo Excavator',
    'TATA Hitachi',
    'TATA Excavator',
  ];

  const dumperCategories = [
    '6 Wheel Dumper',
    '10 Wheel Dumper',
    '12 Wheel Dumper',
    '14 Wheel Dumper',
    '16 Wheel Dumper',
  ];

  const availableCategories = formData.vehicleType === 'construction' ? constructionCategories : dumperCategories;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <Truck className="w-6 h-6 text-indigo-600" />
        <h2 className="text-xl font-bold text-gray-800">
          {editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}
        </h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vehicle Number
            </label>
            <input
              type="text"
              name="vehicleNumber"
              value={formData.vehicleNumber}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vehicle Type
            </label>
            <select
              name="vehicleType"
              value={formData.vehicleType}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="construction">Construction Equipment</option>
              <option value="dumper">Dumper Truck</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="">Select Category</option>
              {availableCategories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              RTO Number
            </label>
            <input
              type="text"
              name="rtoNumber"
              value={formData.rtoNumber}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="available">Available</option>
              <option value="in-use">In Use</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>
        </div>
        
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors"
          >
            <Save className="w-4 h-4" />
            {editingVehicle ? 'Update Vehicle' : 'Save Vehicle'}
          </button>
          
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default VehicleForm;