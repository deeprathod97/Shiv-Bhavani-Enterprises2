import React, { useState, useEffect } from 'react';
import { Truck, Settings, Plus, Search, Filter, Edit2, Trash2, Eye } from 'lucide-react';
import { Vehicle, VehicleUsageLog } from '../types/vehicle';
import { loadVehiclesFromStorage, saveVehicle, deleteVehicle } from '../utils/vehicleStorage';
import VehicleForm from './VehicleForm';
import VehicleUsageForm from './VehicleUsageForm';

const VehicleManagement: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showUsageForm, setShowUsageForm] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  useEffect(() => {
    const loadedVehicles = loadVehiclesFromStorage();
    setVehicles(loadedVehicles);
  }, []);

  const handleSaveVehicle = (vehicle: Vehicle) => {
    saveVehicle(vehicle);
    const updatedVehicles = loadVehiclesFromStorage();
    setVehicles(updatedVehicles);
    setShowAddForm(false);
    setEditingVehicle(null);
  };

  const handleEditVehicle = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setShowAddForm(true);
  };

  const handleDeleteVehicle = (vehicleId: string) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      deleteVehicle(vehicleId);
      const updatedVehicles = loadVehiclesFromStorage();
      setVehicles(updatedVehicles);
    }
  };

  const handleStatusChange = (vehicleId: string, newStatus: Vehicle['status']) => {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (vehicle) {
      const updatedVehicle = {
        ...vehicle,
        status: newStatus,
        lastUpdated: new Date().toISOString(),
      };
      handleSaveVehicle(updatedVehicle);
    }
  };

  const filteredVehicles = vehicles
    .filter(vehicle => {
      const matchesSearch = vehicle.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           vehicle.rtoNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           vehicle.vehicleNumber.includes(searchTerm);
      const matchesType = typeFilter === 'all' || vehicle.vehicleType === typeFilter;
      const matchesStatus = statusFilter === 'all' || vehicle.status === statusFilter;
      return matchesSearch && matchesType && matchesStatus;
    })
    .sort((a, b) => {
      if (a.vehicleType !== b.vehicleType) {
        return a.vehicleType.localeCompare(b.vehicleType);
      }
      return parseInt(a.vehicleNumber) - parseInt(b.vehicleNumber);
    });

  const getStatusColor = (status: Vehicle['status']) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'in-use':
        return 'bg-blue-100 text-blue-800';
      case 'maintenance':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: Vehicle['vehicleType']) => {
    switch (type) {
      case 'construction':
        return 'bg-orange-100 text-orange-800';
      case 'dumper':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const constructionCount = vehicles.filter(v => v.vehicleType === 'construction').length;
  const dumperCount = vehicles.filter(v => v.vehicleType === 'dumper').length;
  const availableCount = vehicles.filter(v => v.status === 'available').length;
  const inUseCount = vehicles.filter(v => v.status === 'in-use').length;
  const maintenanceCount = vehicles.filter(v => v.status === 'maintenance').length;

  if (showAddForm) {
    return (
      <VehicleForm
        onSave={handleSaveVehicle}
        editingVehicle={editingVehicle}
        onCancel={() => {
          setShowAddForm(false);
          setEditingVehicle(null);
        }}
      />
    );
  }

  if (showUsageForm && selectedVehicle) {
    return (
      <VehicleUsageForm
        vehicle={selectedVehicle}
        onCancel={() => {
          setShowUsageForm(false);
          setSelectedVehicle(null);
        }}
      />
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Truck className="w-6 h-6 text-indigo-600" />
          <h2 className="text-xl font-bold text-gray-800">Vehicle Management</h2>
        </div>
        
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Vehicle
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
          <h3 className="text-sm font-medium text-indigo-800">Total Vehicles</h3>
          <p className="text-2xl font-bold text-indigo-900">{vehicles.length}</p>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <h3 className="text-sm font-medium text-orange-800">Construction</h3>
          <p className="text-2xl font-bold text-orange-900">{constructionCount}</p>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h3 className="text-sm font-medium text-purple-800">Dumpers</h3>
          <p className="text-2xl font-bold text-purple-900">{dumperCount}</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 className="text-sm font-medium text-green-800">Available</h3>
          <p className="text-2xl font-bold text-green-900">{availableCount}</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-sm font-medium text-blue-800">In Use</h3>
          <p className="text-2xl font-bold text-blue-900">{inUseCount}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by vehicle number, RTO number, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
        
        <div className="flex gap-2">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Types</option>
            <option value="construction">Construction</option>
            <option value="dumper">Dumper</option>
          </select>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Status</option>
            <option value="available">Available</option>
            <option value="in-use">In Use</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>
      </div>

      {/* Vehicles Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-indigo-50">
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Vehicle #</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Type</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Category</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">RTO Number</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Description</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
              <th className="border border-gray-300 px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredVehicles.length === 0 ? (
              <tr>
                <td colSpan={7} className="border border-gray-300 px-4 py-8 text-center text-gray-500">
                  No vehicles found matching your criteria.
                </td>
              </tr>
            ) : (
              filteredVehicles.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3 font-medium">{vehicle.vehicleNumber}</td>
                  <td className="border border-gray-300 px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(vehicle.vehicleType)}`}>
                      {vehicle.vehicleType === 'construction' ? 'Construction' : 'Dumper'}
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-3 text-sm">{vehicle.category}</td>
                  <td className="border border-gray-300 px-4 py-3 font-mono text-sm">{vehicle.rtoNumber}</td>
                  <td className="border border-gray-300 px-4 py-3 text-sm">{vehicle.description}</td>
                  <td className="border border-gray-300 px-4 py-3">
                    <select
                      value={vehicle.status}
                      onChange={(e) => handleStatusChange(vehicle.id, e.target.value as Vehicle['status'])}
                      className={`px-2 py-1 rounded-full text-xs font-medium border-0 ${getStatusColor(vehicle.status)}`}
                    >
                      <option value="available">Available</option>
                      <option value="in-use">In Use</option>
                      <option value="maintenance">Maintenance</option>
                    </select>
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleEditVehicle(vehicle)}
                        className="p-1 text-blue-600 hover:bg-blue-100 rounded"
                        title="Edit Vehicle"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          setSelectedVehicle(vehicle);
                          setShowUsageForm(true);
                        }}
                        className="p-1 text-green-600 hover:bg-green-100 rounded"
                        title="Log Usage"
                      >
                        <Settings className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteVehicle(vehicle.id)}
                        className="p-1 text-red-600 hover:bg-red-100 rounded"
                        title="Delete Vehicle"
                      >
                        <Trash2 className="w-4 h-4" />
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

export default VehicleManagement;