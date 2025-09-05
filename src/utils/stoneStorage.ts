import { StoneSupplierBill } from '../types/stoneSupplier';

const STONE_STORAGE_KEY = 'silica-stone-supplier-bills';

export const saveStoneSupplierBillsToStorage = (bills: StoneSupplierBill[]): void => {
  try {
    localStorage.setItem(STONE_STORAGE_KEY, JSON.stringify(bills));
  } catch (error) {
    console.error('Error saving stone supplier bills to localStorage:', error);
  }
};

export const loadStoneSupplierBillsFromStorage = (): StoneSupplierBill[] => {
  try {
    const stored = localStorage.getItem(STONE_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading stone supplier bills from localStorage:', error);
    return [];
  }
};

export const saveStoneSupplierBill = (bill: StoneSupplierBill): void => {
  const bills = loadStoneSupplierBillsFromStorage();
  const existingIndex = bills.findIndex(b => b.id === bill.id);
  
  if (existingIndex >= 0) {
    bills[existingIndex] = bill;
  } else {
    bills.push(bill);
  }
  
  saveStoneSupplierBillsToStorage(bills);
};

export const deleteStoneSupplierBill = (billId: string): void => {
  const bills = loadStoneSupplierBillsFromStorage();
  const filteredBills = bills.filter(b => b.id !== billId);
  saveStoneSupplierBillsToStorage(filteredBills);
};