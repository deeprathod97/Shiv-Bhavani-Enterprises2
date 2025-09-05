export interface StoneSupplierBill {
  id: string;
  billNumber: string;
  partyName: string;
  mobileNumber: string;
  material: 'red-silica-stone' | 'white-silica-stone';
  weightInTons: number;
  pricePerTon: number;
  totalAmount: number;
  createdAt: string;
}