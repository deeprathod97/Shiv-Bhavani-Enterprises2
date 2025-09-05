export interface Bill {
  id: string;
  billNumber: string;
  customerName: string;
  customerAddress: string;
  customerMobile: string;
  vehicleNumber: string;
  material: 'red-sand' | 'white-sand';
  weightInTons: number;
  ratePerTon: number;
  totalAmount: number;
  createdAt: string;
}