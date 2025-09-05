import { Bill } from '../types/bill';

export const downloadBillAsPDF = (bill: Bill, style: 'english' | 'stylish' = 'english'): void => {
  // Create a new window for printing
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow popups to download PDF');
    return;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const getMaterialName = (material: string) => {
    switch (material) {
      case 'red-sand':
        return 'Red Sand';
      case 'white-sand':
        return 'White Sand';
      default:
        return material;
    }
  };

  let htmlContent = '';

  if (style === 'english') {
    htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Bill ${bill.billNumber}</title>
        <style>
          body {
            font-family: serif;
            margin: 0;
            padding: 20px;
            background: white;
          }
          .header {
            text-align: center;
            border-bottom: 2px solid #333;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .company-name {
            font-size: 28px;
            font-weight: bold;
            margin-bottom: 10px;
            color: #333;
          }
          .company-details {
            font-size: 12px;
            color: #666;
            line-height: 1.4;
          }
          .bill-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 30px;
          }
          .bill-to {
            text-align: right;
          }
          .invoice-title {
            font-size: 20px;
            font-weight: bold;
            margin-bottom: 10px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            border: 2px solid #333;
            margin-bottom: 30px;
          }
          th, td {
            border: 1px solid #333;
            padding: 12px;
            text-align: left;
          }
          th {
            background-color: #f0f0f0;
            font-weight: bold;
          }
          .amount-cell {
            text-align: right;
            font-weight: bold;
          }
          .total-row {
            font-weight: bold;
            font-size: 16px;
          }
          .footer {
            display: flex;
            justify-content: space-between;
            align-items: end;
            margin-top: 40px;
          }
          .signature {
            text-align: center;
            border-top: 1px solid #666;
            padding-top: 10px;
            width: 200px;
          }
          @media print {
            body { margin: 0; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="company-name">SHIV BHAVANI ENTERPRISES</div>
          <div class="company-details">
            Chotila 363520 | Phone: 9737468847 | Email: deeprathod9797@gmail.com<br>
            GST: 24ILGBR9953D9Z5 | Survey: 23, Block: 8<br>
            Lease Holder: QL1754495113163885 | SSP: 02CHH2762603
          </div>
        </div>

        <div class="bill-info">
          <div>
            <div class="invoice-title">INVOICE</div>
            <p><strong>Bill No:</strong> ${bill.billNumber}</p>
            <p><strong>Date:</strong> ${formatDate(bill.createdAt)}</p>
          </div>
          <div class="bill-to">
            <div style="font-size: 18px; font-weight: bold; margin-bottom: 10px;">Bill To:</div>
            <p style="font-weight: bold; margin: 5px 0;">${bill.customerName}</p>
            <p style="margin: 5px 0;">${bill.customerAddress}</p>
            <p style="margin: 5px 0;">Mobile: ${bill.customerMobile}</p>
            <p style="margin: 5px 0;">Vehicle: ${bill.vehicleNumber}</p>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th style="text-align: center;">Quantity</th>
              <th style="text-align: center;">Rate</th>
              <th style="text-align: right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${getMaterialName(bill.material)}</td>
              <td style="text-align: center;">${bill.weightInTons} Tons</td>
              <td style="text-align: center;">₹${bill.ratePerTon.toFixed(2)}</td>
              <td class="amount-cell">₹${bill.totalAmount.toFixed(2)}</td>
            </tr>
            <tr class="total-row">
              <td colspan="3" style="text-align: right;">TOTAL:</td>
              <td class="amount-cell" style="font-size: 18px;">₹${bill.totalAmount.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>

        <div class="footer">
          <div>
            <p>Thank you for your business!</p>
            <p style="font-size: 10px; color: #666; margin-top: 10px;">This is a computer generated invoice.</p>
          </div>
          <div class="signature">
            <p style="font-size: 14px; margin: 0;">Authorized Signature</p>
          </div>
        </div>
      </body>
      </html>
    `;
  } else {
    htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Bill ${bill.billNumber}</title>
        <style>
          body {
            font-family: Georgia, serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #fef7e0 0%, #fed7aa 100%);
            min-height: 100vh;
          }
          .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          }
          .header {
            text-align: center;
            background: linear-gradient(135deg, #f59e0b, #ea580c);
            color: white;
            padding: 40px 20px;
            position: relative;
          }
          .header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="20" cy="20" r="2" fill="rgba(255,255,255,0.1)"/><circle cx="80" cy="40" r="2" fill="rgba(255,255,255,0.1)"/><circle cx="40" cy="80" r="2" fill="rgba(255,255,255,0.1)"/></svg>');
          }
          .header-content {
            position: relative;
            z-index: 1;
          }
          .company-name {
            font-size: 32px;
            font-weight: bold;
            margin-bottom: 15px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
          }
          .divider {
            width: 80px;
            height: 3px;
            background: white;
            margin: 15px auto;
            border-radius: 2px;
          }
          .company-details {
            font-size: 14px;
            opacity: 0.95;
            line-height: 1.6;
          }
          .content {
            padding: 30px;
          }
          .bill-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 40px;
            gap: 30px;
          }
          .bill-card, .customer-card {
            background: linear-gradient(135deg, #fef3c7, #fde68a);
            border-radius: 12px;
            padding: 25px;
            flex: 1;
          }
          .customer-card {
            background: linear-gradient(135deg, #fed7aa, #fdba74);
          }
          .card-title {
            font-size: 20px;
            font-weight: bold;
            margin-bottom: 15px;
            color: #92400e;
          }
          .bill-number {
            background: rgba(255,255,255,0.7);
            padding: 8px 12px;
            border-radius: 6px;
            font-family: monospace;
            font-weight: bold;
            display: inline-block;
          }
          table {
            width: 100%;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            margin-bottom: 30px;
          }
          th {
            background: linear-gradient(135deg, #f59e0b, #ea580c);
            color: white;
            padding: 20px;
            text-align: left;
            font-weight: bold;
            font-size: 16px;
          }
          td {
            padding: 20px;
            border-bottom: 1px solid #fde68a;
            background: white;
          }
          .total-row {
            background: linear-gradient(135deg, #fef3c7, #fde68a) !important;
            font-weight: bold;
            font-size: 18px;
            color: #92400e;
          }
          .total-amount {
            font-size: 24px;
            color: #ea580c;
          }
          .footer {
            display: flex;
            justify-content: space-between;
            align-items: end;
            margin-top: 40px;
          }
          .thank-you {
            background: white;
            border-radius: 12px;
            padding: 20px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            color: #92400e;
          }
          .signature {
            text-align: center;
            padding-top: 30px;
            border-top: 3px solid #f59e0b;
            width: 200px;
            color: #92400e;
          }
          @media print {
            body { margin: 0; background: white; }
            .container { box-shadow: none; }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="header-content">
              <div class="company-name">🕉️ SHIV BHAVANI ENTERPRISES 🕉️</div>
              <div class="divider"></div>
              <div style="font-size: 16px; margin-bottom: 10px;">Premium Quality Sand Supplier</div>
              <div class="company-details">
                Chotila 363520 | ☎️ 9737468847 | 📧 deeprathod9797@gmail.com<br>
                GST: 24ILGBR9953D9Z5 | Survey: 23, Block: 8<br>
                Lease Holder: QL1754495113163885 | SSP: 02CHH2762603
              </div>
            </div>
          </div>

          <div class="content">
            <div class="bill-info">
              <div class="bill-card">
                <div class="card-title">📋 INVOICE</div>
                <p style="margin: 10px 0;"><strong>Bill No:</strong> <span class="bill-number">${bill.billNumber}</span></p>
                <p style="margin: 10px 0;"><strong>Date:</strong> ${formatDate(bill.createdAt)}</p>
              </div>
              
              <div class="customer-card">
                <div class="card-title">👤 Bill To:</div>
                <p style="font-weight: bold; margin: 8px 0; color: #9a3412;">${bill.customerName}</p>
                <p style="margin: 8px 0;">📍 ${bill.customerAddress}</p>
                <p style="margin: 8px 0;">📱 ${bill.customerMobile}</p>
                <p style="margin: 8px 0;">🚛 ${bill.vehicleNumber}</p>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>🏗️ Description</th>
                  <th style="text-align: center;">⚖️ Quantity</th>
                  <th style="text-align: center;">💰 Rate</th>
                  <th style="text-align: right;">💵 Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="font-weight: 500;">${getMaterialName(bill.material)}</td>
                  <td style="text-align: center;">${bill.weightInTons} Tons</td>
                  <td style="text-align: center;">₹${bill.ratePerTon.toFixed(2)}</td>
                  <td style="text-align: right; font-weight: bold; color: #92400e;">₹${bill.totalAmount.toFixed(2)}</td>
                </tr>
                <tr class="total-row">
                  <td colspan="3" style="text-align: right; font-size: 20px;">TOTAL AMOUNT:</td>
                  <td style="text-align: right;" class="total-amount">₹${bill.totalAmount.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>

            <div class="footer">
              <div class="thank-you">
                <p style="font-weight: bold; margin-bottom: 5px;">🙏 धन्यवाद! Thank you for your business!</p>
                <p style="font-size: 12px; margin: 5px 0;">This is a computer generated invoice.</p>
                <p style="font-size: 12px; margin: 5px 0;">🌟 Quality Sand • Timely Delivery • Fair Prices 🌟</p>
              </div>
              
              <div class="signature">
                <p style="font-weight: bold; margin: 0;">✍️ Authorized Signature</p>
                <p style="font-size: 12px; margin: 5px 0;">Shiv Bhavani Enterprises</p>
              </div>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  printWindow.document.write(htmlContent);
  printWindow.document.close();

  printWindow.onload = () => {
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);
  };
};