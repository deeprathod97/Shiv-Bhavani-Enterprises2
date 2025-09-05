import React, { useState, useEffect } from 'react';
import { Plus, FileText, Home, Menu, X, Gem, Building2, Truck } from 'lucide-react';
import CompanyHeader from './components/CompanyHeader';
import BillForm from './components/BillForm';
import Dashboard from './components/Dashboard';
import PrintBill from './components/PrintBill';
import StoneSupplierForm from './components/StoneSupplierForm';
import StoneSupplierDashboard from './components/StoneSupplierDashboard';
import PrintStoneSupplierBill from './components/PrintStoneSupplierBill';
import VehicleManagement from './components/VehicleManagement';
import { Bill } from './types/bill';
import { StoneSupplierBill } from './types/stoneSupplier';
import { loadBillsFromStorage, saveBill } from './utils/storage';
import { loadStoneSupplierBillsFromStorage, saveStoneSupplierBill } from './utils/stoneStorage';
import { downloadBillAsPDF } from './utils/pdf';
import { downloadStoneSupplierBillAsPDF } from './utils/stonePdf';

type View = 'home' | 'create' | 'dashboard' | 'stone-create' | 'stone-dashboard' | 'vehicle-management';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [bills, setBills] = useState<Bill[]>([]);
  const [stoneSupplierBills, setStoneSupplierBills] = useState<StoneSupplierBill[]>([]);
  const [editingBill, setEditingBill] = useState<Bill | null>(null);
  const [editingStoneSupplierBill, setEditingStoneSupplierBill] = useState<StoneSupplierBill | null>(null);
  const [printingBill, setPrintingBill] = useState<{ bill: Bill; style: 'english' | 'stylish' } | null>(null);
  const [printingStoneSupplierBill, setPrintingStoneSupplierBill] = useState<{ bill: StoneSupplierBill; style: 'english' | 'stylish' | 'slip' } | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const loadedBills = loadBillsFromStorage();
    const loadedStoneSupplierBills = loadStoneSupplierBillsFromStorage();
    setBills(loadedBills);
    setStoneSupplierBills(loadedStoneSupplierBills);
  }, []);

  const handleSaveBill = (bill: Bill) => {
    saveBill(bill);
    const updatedBills = loadBillsFromStorage();
    setBills(updatedBills);
    setEditingBill(null);
    setCurrentView('dashboard');
  };

  const handleSaveStoneSupplierBill = (bill: StoneSupplierBill) => {
    saveStoneSupplierBill(bill);
    const updatedBills = loadStoneSupplierBillsFromStorage();
    setStoneSupplierBills(updatedBills);
    setEditingStoneSupplierBill(null);
    setCurrentView('stone-dashboard');
  };

  const handleEditBill = (bill: Bill) => {
    setEditingBill(bill);
    setCurrentView('create');
  };

  const handleEditStoneSupplierBill = (bill: StoneSupplierBill) => {
    setEditingStoneSupplierBill(bill);
    setCurrentView('stone-create');
  };

  const handlePrintBill = (bill: Bill, style: 'english' | 'stylish' = 'english') => {
    setPrintingBill({ bill, style });
    setTimeout(() => {
      window.print();
      setPrintingBill(null);
    }, 100);
  };

  const handlePrintStoneSupplierBill = (bill: StoneSupplierBill, style: 'english' | 'stylish' | 'slip' = 'english') => {
    setPrintingStoneSupplierBill({ bill, style });
    setTimeout(() => {
      window.print();
      setPrintingStoneSupplierBill(null);
    }, 100);
  };

  const handleCreateSlip = (bill: StoneSupplierBill) => {
    handlePrintStoneSupplierBill(bill, 'slip');
  };

  const handleDownloadPDF = (bill: Bill, style: 'english' | 'stylish' = 'english') => {
    downloadBillAsPDF(bill, style);
  };

  const handleDownloadStoneSupplierPDF = (bill: StoneSupplierBill, style: 'english' | 'stylish' = 'english') => {
    downloadStoneSupplierBillAsPDF(bill, style);
  };

  const navigation = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'create', label: 'Create Bill', icon: Plus },
    { id: 'dashboard', label: 'Dashboard', icon: FileText },
    { id: 'stone-create', label: 'Stone Supplier Bill', icon: Gem },
    { id: 'stone-dashboard', label: 'Stone Dashboard', icon: Building2 },
    { id: 'vehicle-management', label: 'Vehicle Management', icon: Truck },
  ];

  const renderContent = () => {
    if (printingBill) {
      return <PrintBill bill={printingBill.bill} style={printingBill.style} />;
    }

    if (printingStoneSupplierBill) {
      return <PrintStoneSupplierBill bill={printingStoneSupplierBill.bill} style={printingStoneSupplierBill.style} />;
    }

    switch (currentView) {
      case 'create':
        return (
          <BillForm
            onSave={handleSaveBill}
            editingBill={editingBill}
            onCancel={() => {
              setEditingBill(null);
              setCurrentView('dashboard');
            }}
          />
        );
      case 'stone-create':
        return (
          <StoneSupplierForm
            onSave={handleSaveStoneSupplierBill}
            editingBill={editingStoneSupplierBill}
            onCancel={() => {
              setEditingStoneSupplierBill(null);
              setCurrentView('stone-dashboard');
            }}
          />
        );
      case 'dashboard':
        return (
          <Dashboard
            bills={bills}
            onEdit={handleEditBill}
            onPrint={(bill) => handlePrintBill(bill, 'english')}
            onDownloadPDF={(bill) => handleDownloadPDF(bill, 'stylish')}
          />
        );
      case 'stone-dashboard':
        return (
          <StoneSupplierDashboard
            bills={stoneSupplierBills}
            onEdit={handleEditStoneSupplierBill}
            onPrint={handlePrintStoneSupplierBill}
            onDownloadPDF={handleDownloadStoneSupplierPDF}
            onCreateSlip={handleCreateSlip}
          />
        );
      case 'vehicle-management':
        return <VehicleManagement />;
      default:
        return (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                <FileText className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Welcome to Silica Sand Management System</h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Efficiently manage your silica sand and stone supplier business with our comprehensive management system.
                Create professional bills, track sales, manage customer and supplier information, and monitor your vehicle fleet all in one place.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
                  <Plus className="w-8 h-8 text-amber-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-amber-800 mb-2">Create New Bill</h3>
                  <p className="text-amber-700 text-sm mb-4">Generate professional bills for red sand and white sand sales with automatic calculations.</p>
                  <button
                    onClick={() => setCurrentView('create')}
                    className="w-full bg-amber-600 text-white py-2 px-4 rounded-md hover:bg-amber-700 transition-colors"
                  >
                    Start Creating
                  </button>
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <FileText className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-blue-800 mb-2">View Dashboard</h3>
                  <p className="text-blue-700 text-sm mb-4">Access all your bills, edit existing records, and download professional PDFs.</p>
                  <button
                    onClick={() => setCurrentView('dashboard')}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                  >
                    View Bills
                  </button>
                </div>
                
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                  <Gem className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-purple-800 mb-2">Stone Supplier Bill</h3>
                  <p className="text-purple-700 text-sm mb-4">Create bills for silica stone suppliers with red and white stone materials.</p>
                  <button
                    onClick={() => setCurrentView('stone-create')}
                    className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition-colors"
                  >
                    Create Stone Bill
                  </button>
                </div>
                
                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
                  <Building2 className="w-8 h-8 text-indigo-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-indigo-800 mb-2">Stone Dashboard</h3>
                  <p className="text-indigo-700 text-sm mb-4">Manage stone supplier bills, create slips, and download reports.</p>
                  <button
                    onClick={() => setCurrentView('stone-dashboard')}
                    className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors"
                  >
                    View Stone Bills
                  </button>
                </div>
                
                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
                  <Truck className="w-8 h-8 text-indigo-600 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-indigo-800 mb-2">Vehicle Management</h3>
                  <p className="text-indigo-700 text-sm mb-4">Manage construction equipment and dumper trucks with usage tracking.</p>
                  <button
                    onClick={() => setCurrentView('vehicle-management')}
                    className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors"
                  >
                    Manage Vehicles
                  </button>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg max-w-2xl mx-auto">
                <h4 className="font-semibold text-green-800 mb-2">Features Available:</h4>
                <div className="text-sm text-green-700 space-y-1">
                  <p>✅ Professional bill generation with company branding</p>
                  <p>✅ Material tracking for Red Sand, White Sand & Silica Stones</p>
                  <p>✅ Customer and vehicle information management</p>
                  <p>✅ Stone supplier bill management with party details</p>
                  <p>✅ Complete vehicle fleet management system</p>
                  <p>✅ Construction equipment and dumper truck tracking</p>
                  <p>✅ Automatic total calculations</p>
                  <p>✅ Print-ready formats (English & Stylish)</p>
                  <p>✅ Create supplier slips in English format</p>
                  <p>✅ PDF download capability</p>
                  <p>✅ Vehicle usage logging and monitoring</p>
                  <p>✅ Local data storage and search functionality</p>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-100 via-orange-50 via-purple-50 to-yellow-100">
      {/* Print styles */}
      <style jsx global>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background: white !important;
          }
          .print-bill {
            max-width: none !important;
            margin: 0 !important;
            padding: 20mm !important;
          }
        }
      `}</style>

      <div className={`no-print ${printingBill || printingStoneSupplierBill ? 'hidden' : ''}`}>
        <CompanyHeader />
        
        {/* Mobile Navigation */}
        <div className="lg:hidden bg-white border-b border-amber-200 p-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center gap-2 text-amber-700 font-medium"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            Menu
          </button>
          
          {mobileMenuOpen && (
            <div className="mt-4 space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id as View);
                      setMobileMenuOpen(false);
                      if (item.id !== 'create' && item.id !== 'stone-create' && item.id !== 'vehicle-management') {
                        setEditingBill(null);
                        setEditingStoneSupplierBill(null);
                      }
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      currentView === item.id
                        ? 'bg-amber-100 text-amber-800 font-medium'
                        : 'text-gray-700 hover:bg-amber-50 hover:text-amber-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex">
          {/* Desktop Navigation */}
          <nav className="hidden lg:block w-64 bg-white border-r border-amber-200 min-h-screen">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Navigation</h3>
              <div className="space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentView(item.id as View);
                        if (item.id !== 'create' && item.id !== 'stone-create' && item.id !== 'vehicle-management') {
                          setEditingBill(null);
                          setEditingStoneSupplierBill(null);
                        }
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                        currentView === item.id
                          ? 'bg-amber-100 text-amber-800 font-medium'
                          : 'text-gray-700 hover:bg-amber-50 hover:text-amber-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
              
              <div className="mt-8 p-4 bg-amber-50 rounded-lg">
                <h4 className="font-medium text-amber-800 mb-2">Quick Stats</h4>
                <div className="space-y-1 text-sm text-amber-700">
                  <p>Total Bills: {bills.length}</p>
                  <p>Total Amount: ₹{bills.reduce((sum, bill) => sum + bill.totalAmount, 0).toFixed(2)}</p>
                  <p>Red Sand Bills: {bills.filter(b => b.material === 'red-sand').length}</p>
                  <p>White Sand Bills: {bills.filter(b => b.material === 'white-sand').length}</p>
                  <div className="border-t border-amber-200 pt-2 mt-2">
                    <p className="font-medium text-purple-800">Stone Supplier:</p>
                    <p>Stone Bills: {stoneSupplierBills.length}</p>
                    <p>Stone Amount: ₹{stoneSupplierBills.reduce((sum, bill) => sum + bill.totalAmount, 0).toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          </nav>

          {/* Main Content */}
          <main className="flex-1 p-6">
            {renderContent()}
          </main>
        </div>
      </div>

      {/* Print Content */}
      {(printingBill || printingStoneSupplierBill) && renderContent()}
    </div>
  );
}

export default App;