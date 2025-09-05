import React from 'react';
import { Building2, Phone, Mail, MapPin, FileText, Users, Gem } from 'lucide-react';

const CompanyHeader: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-200 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-6">
          {/* Company Logo */}
          <div className="flex-shrink-0">
            <img 
              src="https://media-pnq1-1.cdn.whatsapp.net/v/t61.24694-24/537688939_1294982939036592_3808271449511582067_n.jpg?ccb=11-4&oh=01_Q5Aa2QEc43tHwZnnlyJivmGZjvwGN_xqpuWjxDrPf-fojiJBLA&oe=68C6A0F8&_nc_sid=5e03e0&_nc_cat=100"
              alt="Shiv Bhavani Enterprises"
              className="w-20 h-20 lg:w-24 lg:h-24 rounded-full border-4 border-amber-200 shadow-lg object-cover"
            />
          </div>
          
          {/* Company Details */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-2xl lg:text-3xl font-bold text-amber-900 mb-2">
              Shiv Bhavani Enterprises
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm text-amber-800">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-600" />
                <span className="font-medium">Owners:</span>
              </div>
              <div className="md:col-span-2 text-sm">
                Deepbhai Rathod (Bhadiya wall), Dhruvbhai Mar
              </div>
              
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-600" />
                <span>Chotila 363520</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-600" />
                <span>9737468847</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-600" />
                <span>deeprathod9797@gmail.com</span>
              </div>
              
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-600" />
                <span>GST: 24ILGBR9953D9Z5</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-amber-600" />
                <span>Survey: 23, Block: 8</span>
              </div>
              
              <div className="text-xs">
                Lease: QL1754495113163885 Deep Bhai VinuBhai Rathod | SSP: 02CHH2762603
              </div>
            </div>
            
            <div className="mt-3 flex flex-wrap gap-2 justify-center lg:justify-start">
              <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">
                Red Sand
              </span>
              <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-medium">
                White Sand
              </span>
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">
                <Gem className="w-3 h-3 inline mr-1" />
                Silica Stone
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyHeader;