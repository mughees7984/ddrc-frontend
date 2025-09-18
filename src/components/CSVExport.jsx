import React from "react";
import { Download } from "lucide-react";

const CSVExport = ({ 
  data = [], 
  filename = "export", 
  buttonText = "Export CSV",
  className = "",
  disabled = false,
  onExportStart = null,
  onExportComplete = null,
  onExportError = null 
}) => {
  
  const exportToCSV = () => {
    // Call onExportStart callback if provided
    if (onExportStart) {
      onExportStart();
    }

    try {
      if (!data || data.length === 0) {
        const errorMsg = "No data available to export";
        if (onExportError) {
          onExportError(errorMsg);
        } else {
          alert(errorMsg);
        }
        return;
      }

      // Prepare CSV headers
      const headers = [
        "Pool Name",
        "Beneficiary Address", 
        "Total Allocated (DDRC)",
        "Claimable (DDRC)",
        "Claimed (DDRC)",
        "Remaining (DDRC)",
        "Progress (%)",
        "Status",
        "Export Date",
        "Export Time"
      ];

      // Prepare CSV data
      const csvData = data.map(pool => {
        const total = parseFloat(pool.total) || 0;
        const claimable = parseFloat(pool.claimable) || 0;
        const claimed = parseFloat(pool.claimed) || 0;
        const remaining = total - claimed;
        const progress = pool.progress || 0;
        
        // Determine status based on pool data
        let status = "Active";
        if (progress >= 100) {
          status = "Completed";
        } else if (claimable > 0) {
          status = "Claimable";
        } else if (claimed > 0) {
          status = "In Progress";
        }

        const now = new Date();
        const exportDate = now.toLocaleDateString();
        const exportTime = now.toLocaleTimeString();

        return [
          `"${pool.pool || 'N/A'}"`,
          `"${pool.wallet || 'N/A'}"`,
          total.toFixed(2),
          claimable.toFixed(2),
          claimed.toFixed(2),
          remaining.toFixed(2),
          progress.toFixed(1),
          `"${status}"`,
          `"${exportDate}"`,
          `"${exportTime}"`
        ];
      });

      // Create CSV content
      const csvContent = [
        headers.join(','),
        ...csvData.map(row => row.join(','))
      ].join('\n');

      // Create and download file
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      
      if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        const finalFilename = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
        
        link.setAttribute('href', url);
        link.setAttribute('download', finalFilename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        // Call onExportComplete callback if provided
        if (onExportComplete) {
          onExportComplete(finalFilename);
        }
      }
    } catch (error) {
      console.error('CSV Export Error:', error);
      const errorMsg = "Failed to export CSV file";
      if (onExportError) {
        onExportError(errorMsg);
      } else {
        alert(errorMsg);
      }
    }
  };

  const defaultClassName = "bg-gradient-to-r from-green-600 to-green-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:from-green-500 hover:to-green-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center space-x-2 shadow-lg";

  return (
    <button
      onClick={exportToCSV}
      disabled={disabled || !data || data.length === 0}
    //   className={className || defaultClassName}
     className="flex gap-1 bg-yellow-500 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
    >
      <Download className="w-4 h-4 mt-1" />
      <span>{buttonText}</span>
    </button>
  );
};

export default CSVExport;