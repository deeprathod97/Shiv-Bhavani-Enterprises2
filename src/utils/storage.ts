import { Bill } from '../types/bill';

const STORAGE_KEY = 'silica-sand-bills';

export const saveBillsToStorage = (bills: Bill[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bills));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const loadBillsFromStorage = (): Bill[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return [];
  }
};

export const saveBill = (bill: Bill): void => {
  const bills = loadBillsFromStorage();
  const existingIndex = bills.findIndex(b => b.id === bill.id);
  
  if (existingIndex >= 0) {
    bills[existingIndex] = bill;
  } else {
    bills.push(bill);
  }
  
  saveBillsToStorage(bills);
};

export const deleteBill = (billId: string): void => {
  const bills = loadBillsFromStorage();
  const filteredBills = bills.filter(b => b.id !== billId);
  saveBillsToStorage(filteredBills);
};