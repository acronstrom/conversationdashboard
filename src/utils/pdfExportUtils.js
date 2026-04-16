import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import html2canvas from 'html2canvas';

// Helper function to format date
const formatDate = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
};

// Helper function to format month
const formatMonth = (month) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long'
  }).format(new Date(month + '-01'));
};

// Generate PDF report with monthly statistics
export const generateMonthlyPDFReport = async (data) => {
  const {
    monthlyData = [],
    selectedCustomers = [],
    pieChartData = [],
    totalConversations = 0,
    dateRange = { start: new Date(), end: new Date() },
    reportTitle = 'Monthly Conversation Analytics Report'
  } = data;

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let yPosition = 20;

  // Title
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text(reportTitle, pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 15;

  // Subtitle with date range
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  const subtitle = `Report Period: ${formatDate(dateRange.start)} - ${formatDate(dateRange.end)}`;
  doc.text(subtitle, pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 10;

  // Generation timestamp
  doc.setFontSize(10);
  doc.text(`Generated on: ${formatDate(new Date())}`, pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 20;

  // Customer filter information
  if (selectedCustomers.length > 0) {
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Filtered Customers:', 20, yPosition);
    yPosition += 8;
    
    doc.setFont('helvetica', 'normal');
    selectedCustomers.forEach((customer, index) => {
      doc.text(`• ${customer}`, 25, yPosition);
      yPosition += 6;
    });
    yPosition += 10;
  } else {
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Customer Filter: All Customers', 20, yPosition);
    yPosition += 15;
  }

  // Summary statistics
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Executive Summary', 20, yPosition);
  yPosition += 10;

  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  
  const summaryStats = [
    `Total Conversations: ${totalConversations.toLocaleString()}`,
    `Number of Months: ${monthlyData.length}`,
    `Number of Bots: ${pieChartData.length}`,
    `Customers Analyzed: ${selectedCustomers.length > 0 ? selectedCustomers.length : 'All'}`,
  ];

  summaryStats.forEach(stat => {
    doc.text(stat, 25, yPosition);
    yPosition += 7;
  });
  yPosition += 15;

  // Bot Conversation Breakdown
  if (pieChartData.length > 0) {
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Bot Conversation Breakdown', 20, yPosition);
    yPosition += 10;

    // Create table for bot breakdown
    const botTableData = pieChartData.map((bot, index) => [
      bot.botName,
      bot.numConversations.toLocaleString(),
      `${((bot.numConversations / totalConversations) * 100).toFixed(1)}%`
    ]);

    autoTable(doc, {
      head: [['Bot Name', 'Conversations', 'Percentage']],
      body: botTableData,
      startY: yPosition,
      theme: 'striped',
      headStyles: { fillColor: [0, 122, 255] },
      styles: { fontSize: 10 },
      columnStyles: {
        0: { cellWidth: 80 },
        1: { cellWidth: 50, halign: 'center' },
        2: { cellWidth: 40, halign: 'center' }
      }
    });

    yPosition = doc.lastAutoTable.finalY + 20;
  }

  // Monthly Data Table
  if (monthlyData.length > 0) {
    // Check if we need a new page
    if (yPosition > pageHeight - 60) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Monthly Statistics', 20, yPosition);
    yPosition += 10;

    // Process monthly data for the table
    const processMonthlyDataForPDF = () => {
      // Get all unique bots
      const allBotsSet = new Set();
      monthlyData.forEach(monthItem => {
        if (monthItem.rawData && monthItem.rawData.length > 0) {
          monthItem.rawData.forEach(item => {
            const customerName = item?.masterdata_solution?.name;
            const includeCustomer = selectedCustomers.length > 0 ? 
              selectedCustomers.includes(customerName) : true;
            
            if (includeCustomer && item?.botstudio?.results) {
              item.botstudio.results.forEach(result => {
                if (result.num_conversations > 0) {
                  allBotsSet.add(result.name);
                }
              });
            }
          });
        }
      });

      const allBots = Array.from(allBotsSet).sort();

      // Process each month
      const processedData = monthlyData.map(monthItem => {
        const { month, rawData } = monthItem;
        const monthData = { month: formatMonth(month) };
        
        // Initialize all bots with 0
        allBots.forEach(bot => {
          monthData[bot] = 0;
        });

        if (rawData && rawData.length > 0) {
          rawData.forEach(item => {
            const customerName = item?.masterdata_solution?.name;
            const includeCustomer = selectedCustomers.length > 0 ? 
              selectedCustomers.includes(customerName) : true;
            
            if (includeCustomer && item?.botstudio?.results) {
              item.botstudio.results.forEach(result => {
                if (result.num_conversations > 0) {
                  monthData[result.name] = (monthData[result.name] || 0) + result.num_conversations;
                }
              });
            }
          });
        }

        // Calculate total
        monthData.total = allBots.reduce((sum, bot) => sum + (monthData[bot] || 0), 0);

        return monthData;
      });

      return { processedData, allBots };
    };

    const { processedData, allBots } = processMonthlyDataForPDF();

    if (processedData.length > 0) {
      // Create table headers
      const headers = ['Month', ...allBots, 'Total'];
      
      // Create table data
      const tableData = processedData.map(monthData => {
        const row = [monthData.month];
        allBots.forEach(bot => {
          row.push(monthData[bot] > 0 ? monthData[bot].toLocaleString() : '-');
        });
        row.push(monthData.total.toLocaleString());
        return row;
      });

      // Add totals row
      const totalsRow = ['TOTAL'];
      allBots.forEach(bot => {
        const botTotal = processedData.reduce((sum, monthData) => sum + (monthData[bot] || 0), 0);
        totalsRow.push(botTotal > 0 ? botTotal.toLocaleString() : '-');
      });
      const grandTotal = processedData.reduce((sum, monthData) => sum + monthData.total, 0);
      totalsRow.push(grandTotal.toLocaleString());
      
      tableData.push(totalsRow);

      // Calculate column widths dynamically
      const availableWidth = pageWidth - 40; // 20px margins on each side
      const monthColWidth = 30;
      const totalColWidth = 25;
      const botColWidth = (availableWidth - monthColWidth - totalColWidth) / allBots.length;

      const columnStyles = {
        0: { cellWidth: monthColWidth, fontStyle: 'bold' }
      };
      
      allBots.forEach((bot, index) => {
        columnStyles[index + 1] = { 
          cellWidth: Math.max(botColWidth, 20), 
          halign: 'center',
          fontSize: Math.min(9, Math.max(7, 120 / bot.length)) // Dynamic font size based on bot name length
        };
      });
      
      columnStyles[allBots.length + 1] = { 
        cellWidth: totalColWidth, 
        halign: 'center',
        fontStyle: 'bold'
      };

      autoTable(doc, {
        head: [headers],
        body: tableData,
        startY: yPosition,
        theme: 'striped',
        headStyles: { 
          fillColor: [52, 199, 89], // Green color
          fontSize: 9,
          fontStyle: 'bold'
        },
        styles: { 
          fontSize: 8,
          cellPadding: 2
        },
        columnStyles: columnStyles,
        didParseCell: (data) => {
          // Style the totals row
          if (data.row.index === tableData.length - 1) {
            data.cell.styles.fontStyle = 'bold';
            data.cell.styles.fillColor = [242, 242, 247];
          }
        }
      });

      yPosition = doc.lastAutoTable.finalY + 20;
    }
  }

  // Footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(
      `Page ${i} of ${pageCount}`,
      pageWidth / 2,
      pageHeight - 10,
      { align: 'center' }
    );
    doc.text(
      'Generated by Conversation Dashboard',
      pageWidth - 20,
      pageHeight - 10,
      { align: 'right' }
    );
  }

  return doc;
};

// Generate and download PDF
export const downloadMonthlyPDFReport = async (data) => {
  try {
    const doc = await generateMonthlyPDFReport(data);
    
    // Generate filename
    const customerFilter = data.selectedCustomers?.length > 0 
      ? `_${data.selectedCustomers.join('_').replace(/[^a-zA-Z0-9]/g, '_')}`
      : '_AllCustomers';
    
    const dateStr = new Date().toISOString().split('T')[0];
    const filename = `Monthly_Report${customerFilter}_${dateStr}.pdf`;
    
    doc.save(filename);
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};

// Export chart as image and add to PDF (for future enhancement)
export const captureChartAsImage = async (chartElementId) => {
  try {
    const chartElement = document.getElementById(chartElementId);
    if (!chartElement) {
      throw new Error('Chart element not found');
    }

    const canvas = await html2canvas(chartElement, {
      backgroundColor: '#ffffff',
      scale: 2,
      logging: false
    });

    return canvas.toDataURL('image/png');
  } catch (error) {
    console.error('Error capturing chart:', error);
    throw error;
  }
};
