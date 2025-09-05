import React, { useState } from 'react';
import { Save, Clock, Fuel, User, MapPin } from 'lucide-react';
import { Vehicle, VehicleUsageLog } from '../types/vehicle';
import { saveVehicleUsageLog } from '../utils/vehicleStorage';

interface VehicleUsageFormProps {
  vehicle: Vehicle;
  onCancel: () => void;
}

const VehicleUsageForm: React.FC<VehicleUsageFormProps> = ({ vehicle, onCancel }) => {
  const [formData, setFormData] = useState<Omit<VehicleUsageLog, 'id' | 'vehicleId' | 'vehicleNumber' | 'createdAt'>>({
    usageDate: new Date().toISOString().split('T')[0],
    location: '',
    purpose: '',
    operatorName: '',
    hoursUsed: 0,
    fuelConsumed: 0,
    notes: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const usageLog: VehicleUsageLog = {
      id: Date.now().toString(),
      vehicleId: vehicle.id,
      vehicleNumber: vehicle.vehicleNumber,
      ...formData,
      hoursUsed: parseFloat(formData.hoursUsed.toString()),
      fuelConsumed: parseFloat(formData.fuelConsumed.toString()),
      createdAt: new Date().toISOString(),
    };
    
    saveVehicleUsageLog(usageLog);
    alert('Vehicle usage logged successfully!');
    onCancel();
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <Clock className="w-6 h-6 text-indigo-600" />
        <h2 className="text-xl font-bold text-gray-800">Log Vehicle Usage</h2>
      </div>
      
      <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-6">
        <h3 className="font-semibold text-indigo-800 mb-2">Vehicle Details</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <p><span className="font-medium">Vehicle #:</span> {vehicle.vehicleNumber}</p>
          <p><span className="font-medium">Type:</span> {vehicle.vehicleType}</p>
          <p><span className="font-medium">Category:</span> {vehicle.category}</p>
          <p><span className="font-medium">RTO:</span> {vehicle.rtoNumber}</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Clock className="inline w-4 h-4 mr-1" />
              Usage Date
            </label>
            <input
              type="date"
              name="usageDate"
              value={formData.usageDate}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <MapPin className="inline w-4 h-4 mr-1" />
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="Work site location"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Purpose of Use
            </label>
            <input
              type="text"
              name="purpose"
              value={formData.purpose}
              onChange={handleInputChange}
              placeholder="e.g., Sand excavation, Material transport, Site preparation"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <User className="inline w-4 h-4 mr-1" />
              Operator Name
            </label>
            <input
              type="text"
              name="operatorName"
              value={formData.operatorName}
              onChange={handleInputChange}
              placeholder="Driver/Operator name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Hours Used
            </label>
            <input
              type="number"
              name="hoursUsed"
              value={formData.hoursUsed}
              onChange={handleInputChange}
              min="0"
              step="0.5"
              placeholder="8.5"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Fuel className="inline w-4 h-4 mr-1" />
              Fuel Consumed (Liters)
            </label>
            <input
              type="number"
              name="fuelConsumed"
              value={formData.fuelConsumed}
              onChange={handleInputChange}
              min="0"
              step="0.1"
              placeholder="45.5"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes (Optional)
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows={3}
              placeholder="Any additional notes about the usage..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
        
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors"
          >
            <Save className="w-4 h-4" />
            Log Usage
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

export default VehicleUsageForm;