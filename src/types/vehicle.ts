export interface Vehicle {
  id: string;
  vehicleNumber: string;
  vehicleType: 'construction' | 'dumper';
  category: string;
  rtoNumber: string;
  description: string;
  status: 'available' | 'in-use' | 'maintenance';
  createdAt: string;
  lastUpdated: string;
}

export interface VehicleUsageLog {
  id: string;
  vehicleId: string;
  vehicleNumber: string;
  usageDate: string;
  location: string;
  purpose: string;
  operatorName: string;
  hoursUsed: number;
  fuelConsumed: number;
  notes: string;
  createdAt: string;
}