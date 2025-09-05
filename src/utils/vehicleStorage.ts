import { Vehicle, VehicleUsageLog } from '../types/vehicle';

const VEHICLE_STORAGE_KEY = 'silica-sand-vehicles';
const VEHICLE_USAGE_STORAGE_KEY = 'silica-sand-vehicle-usage';

// Vehicle Storage Functions
export const saveVehiclesToStorage = (vehicles: Vehicle[]): void => {
  try {
    localStorage.setItem(VEHICLE_STORAGE_KEY, JSON.stringify(vehicles));
  } catch (error) {
    console.error('Error saving vehicles to localStorage:', error);
  }
};

export const loadVehiclesFromStorage = (): Vehicle[] => {
  try {
    const stored = localStorage.getItem(VEHICLE_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    } else {
      // Initialize with default vehicles if none exist
      const defaultVehicles = getDefaultVehicles();
      saveVehiclesToStorage(defaultVehicles);
      return defaultVehicles;
    }
  } catch (error) {
    console.error('Error loading vehicles from localStorage:', error);
    return getDefaultVehicles();
  }
};

export const saveVehicle = (vehicle: Vehicle): void => {
  const vehicles = loadVehiclesFromStorage();
  const existingIndex = vehicles.findIndex(v => v.id === vehicle.id);
  
  if (existingIndex >= 0) {
    vehicles[existingIndex] = vehicle;
  } else {
    vehicles.push(vehicle);
  }
  
  saveVehiclesToStorage(vehicles);
};

export const deleteVehicle = (vehicleId: string): void => {
  const vehicles = loadVehiclesFromStorage();
  const filteredVehicles = vehicles.filter(v => v.id !== vehicleId);
  saveVehiclesToStorage(filteredVehicles);
};

// Vehicle Usage Log Functions
export const saveVehicleUsageLogsToStorage = (logs: VehicleUsageLog[]): void => {
  try {
    localStorage.setItem(VEHICLE_USAGE_STORAGE_KEY, JSON.stringify(logs));
  } catch (error) {
    console.error('Error saving vehicle usage logs to localStorage:', error);
  }
};

export const loadVehicleUsageLogsFromStorage = (): VehicleUsageLog[] => {
  try {
    const stored = localStorage.getItem(VEHICLE_USAGE_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading vehicle usage logs from localStorage:', error);
    return [];
  }
};

export const saveVehicleUsageLog = (log: VehicleUsageLog): void => {
  const logs = loadVehicleUsageLogsFromStorage();
  const existingIndex = logs.findIndex(l => l.id === log.id);
  
  if (existingIndex >= 0) {
    logs[existingIndex] = log;
  } else {
    logs.push(log);
  }
  
  saveVehicleUsageLogsToStorage(logs);
};

// Default vehicles data
const getDefaultVehicles = (): Vehicle[] => {
  const now = new Date().toISOString();
  
  return [
    // Construction Equipment
    {
      id: 'jd-tractor-1',
      vehicleNumber: '01',
      vehicleType: 'construction',
      category: 'John Deere Tractor Loader 4x4',
      rtoNumber: 'MH16AA4854',
      description: 'John Deere Tractor Loader 4x4',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'jcb-1',
      vehicleNumber: '02',
      vehicleType: 'construction',
      category: 'JCB',
      rtoNumber: 'MH16AA4854',
      description: 'JCB 1',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'jcb-2',
      vehicleNumber: '03',
      vehicleType: 'construction',
      category: 'JCB',
      rtoNumber: 'MH45DC7862',
      description: 'JCB 2',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'tarex-cat',
      vehicleNumber: '04',
      vehicleType: 'construction',
      category: 'Tarex Cat Wheel Loader',
      rtoNumber: 'MH14XT3954',
      description: 'Tarex Cat Wheel Loader',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'volvo-ec300d',
      vehicleNumber: '05',
      vehicleType: 'construction',
      category: 'Volvo Excavator',
      rtoNumber: 'GJ13Z7862',
      description: 'Volvo Excavator EC300D',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'tata-hitachi-nx30',
      vehicleNumber: '06',
      vehicleType: 'construction',
      category: 'TATA Hitachi',
      rtoNumber: 'GJ07CR4585',
      description: 'TATA Hitachi NX30',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'tata-ex200',
      vehicleNumber: '07',
      vehicleType: 'construction',
      category: 'TATA Excavator',
      rtoNumber: 'MP25FJ8756',
      description: 'TATA EXCAVATOR EX 200 INFRA',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    // Dumper Trucks
    {
      id: 'dumper-01',
      vehicleNumber: '01',
      vehicleType: 'dumper',
      category: '6 Wheel Dumper',
      rtoNumber: 'GJ13TX9016',
      description: '6 Wheel Dumper - Vehicle 01',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'dumper-02',
      vehicleNumber: '02',
      vehicleType: 'dumper',
      category: '6 Wheel Dumper',
      rtoNumber: 'GJ13TX1690',
      description: '6 Wheel Dumper - Vehicle 02',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'dumper-03',
      vehicleNumber: '03',
      vehicleType: 'dumper',
      category: '10 Wheel Dumper',
      rtoNumber: 'MH26X1545',
      description: '10 Wheel Dumper - Vehicle 03',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'dumper-04',
      vehicleNumber: '04',
      vehicleType: 'dumper',
      category: '10 Wheel Dumper',
      rtoNumber: 'MH26X1841',
      description: '10 Wheel Dumper - Vehicle 04',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'dumper-05',
      vehicleNumber: '05',
      vehicleType: 'dumper',
      category: '10 Wheel Dumper',
      rtoNumber: 'MH26X4118',
      description: '10 Wheel Dumper - Vehicle 05',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'dumper-06',
      vehicleNumber: '06',
      vehicleType: 'dumper',
      category: '10 Wheel Dumper',
      rtoNumber: 'MH26X3333',
      description: '10 Wheel Dumper - Vehicle 06',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'dumper-07',
      vehicleNumber: '07',
      vehicleType: 'dumper',
      category: '12 Wheel Dumper',
      rtoNumber: 'MH26X1633',
      description: '12 Wheel Dumper - Vehicle 07',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'dumper-08',
      vehicleNumber: '08',
      vehicleType: 'dumper',
      category: '12 Wheel Dumper',
      rtoNumber: 'MH26X9737',
      description: '12 Wheel Dumper - Vehicle 08',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'dumper-09',
      vehicleNumber: '09',
      vehicleType: 'dumper',
      category: '12 Wheel Dumper',
      rtoNumber: 'MH26X7379',
      description: '12 Wheel Dumper - Vehicle 09',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'dumper-10',
      vehicleNumber: '10',
      vehicleType: 'dumper',
      category: '14 Wheel Dumper',
      rtoNumber: 'MH26X4688',
      description: '14 Wheel Dumper - Vehicle 10',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'dumper-11',
      vehicleNumber: '11',
      vehicleType: 'dumper',
      category: '14 Wheel Dumper',
      rtoNumber: 'MH26X4788',
      description: '14 Wheel Dumper - Vehicle 11',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'dumper-12',
      vehicleNumber: '12',
      vehicleType: 'dumper',
      category: '16 Wheel Dumper',
      rtoNumber: 'MH26X8128',
      description: '16 Wheel Dumper - Vehicle 12',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'dumper-13',
      vehicleNumber: '13',
      vehicleType: 'dumper',
      category: '16 Wheel Dumper',
      rtoNumber: 'MH26X4425',
      description: '16 Wheel Dumper - Vehicle 13',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'dumper-14',
      vehicleNumber: '14',
      vehicleType: 'dumper',
      category: '16 Wheel Dumper',
      rtoNumber: 'MH26X4825',
      description: '16 Wheel Dumper - Vehicle 14',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
    {
      id: 'dumper-15',
      vehicleNumber: '15',
      vehicleType: 'dumper',
      category: '16 Wheel Dumper',
      rtoNumber: 'MH26X6354',
      description: '16 Wheel Dumper - Vehicle 15',
      status: 'available',
      createdAt: now,
      lastUpdated: now,
    },
  ];
};