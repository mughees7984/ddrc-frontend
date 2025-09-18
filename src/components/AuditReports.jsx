import React, { useState, useEffect } from 'react';
import {
  FileText,
  Upload,
  Edit,
  Trash2,
  Download,
  Plus,
  X,
  Calendar,
  User,
  Eye,
  AlertCircle,
  CheckCircle,
  Loader2,
  Shield,
  Search,
  Filter
} from 'lucide-react';

const AuditReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingReport, setEditingReport] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAuditor, setFilterAuditor] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [reportToDelete, setReportToDelete] = useState(null);

  // Form data for new/edit report
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    auditDate: '',
    auditor: '',
    file: null
  });

  // LocalStorage key
  const STORAGE_KEY = 'ddrc_audit_reports';

  // Load reports from localStorage on component mount
  useEffect(() => {
    loadReportsFromStorage();
  }, []);

  const loadReportsFromStorage = () => {
    setLoading(true);
    try {
      const storedReports = localStorage.getItem(STORAGE_KEY);
      if (storedReports) {
        setReports(JSON.parse(storedReports));
      } else {
        // Initialize with sample data
        const sampleReports = [
          {
            id: '1',
            title: 'Smart Contract Security Audit',
            description: 'Comprehensive security review of DDRC smart contracts including vulnerability assessment and code analysis.',
            auditDate: '2024-01-15',
            auditor: 'CertiK',
            fileName: 'ddrc_security_audit.pdf',
            fileType: 'application/pdf',
            fileSize: 2048576,
            fileContent: null, // In real app, this would be base64 or blob
            createdAt: '2024-01-15T10:30:00Z',
            updatedAt: '2024-01-15T10:30:00Z'
          },
          {
            id: '2',
            title: 'Token Economics Review',
            description: 'Detailed analysis of tokenomics model, distribution mechanisms, and economic sustainability.',
            auditDate: '2024-02-20',
            auditor: 'Quantstamp',
            fileName: 'tokenomics_review.pdf',
            fileType: 'application/pdf',
            fileSize: 1524288,
            fileContent: null,
            createdAt: '2024-02-20T14:20:00Z',
            updatedAt: '2024-02-20T14:20:00Z'
          }
        ];
        setReports(sampleReports);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleReports));
      }
    } catch (err) {
      console.error('Error loading reports from storage:', err);
      setError('Failed to load reports from storage');
    } finally {
      setLoading(false);
    }
  };

  const saveReportsToStorage = (updatedReports) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReports));
    } catch (err) {
      console.error('Error saving reports to storage:', err);
      setError('Failed to save reports to storage');
    }
  };

  const generateId = () => {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    
    if (!file) return;
    
    // Validate file type
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    if (!allowedTypes.includes(file.type)) {
      setError('Only PDF and Word documents are allowed');
      e.target.value = '';
      return;
    }
    
    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      e.target.value = '';
      return;
    }
    
    // Convert file to base64 for storage (in real app, you'd upload to server)
    const reader = new FileReader();
    reader.onload = (e) => {
      setFormData({ 
        ...formData, 
        file: {
          name: file.name,
          type: file.type,
          size: file.size,
          content: e.target.result // base64 content
        }
      });
    };
    reader.readAsDataURL(file);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!formData.title || !formData.auditDate || !formData.auditor) {
      setError('Please fill in all required fields');
      return;
    }
    
    if (!editingReport && !formData.file) {
      setError('Please select a file to upload');
      return;
    }
    
    try {
      setUploading(true);
      
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const currentTime = new Date().toISOString();
      
      if (editingReport) {
        // Update existing report
        const updatedReports = reports.map(report => {
          if (report.id === editingReport.id) {
            return {
              ...report,
              title: formData.title,
              description: formData.description,
              auditDate: formData.auditDate,
              auditor: formData.auditor,
              ...(formData.file && {
                fileName: formData.file.name,
                fileType: formData.file.type,
                fileSize: formData.file.size,
                fileContent: formData.file.content
              }),
              updatedAt: currentTime
            };
          }
          return report;
        });
        
        setReports(updatedReports);
        saveReportsToStorage(updatedReports);
        setSuccess('Report updated successfully!');
      } else {
        // Add new report
        const newReport = {
          id: generateId(),
          title: formData.title,
          description: formData.description,
          auditDate: formData.auditDate,
          auditor: formData.auditor,
          fileName: formData.file.name,
          fileType: formData.file.type,
          fileSize: formData.file.size,
          fileContent: formData.file.content,
          createdAt: currentTime,
          updatedAt: currentTime
        };
        
        const updatedReports = [newReport, ...reports];
        setReports(updatedReports);
        saveReportsToStorage(updatedReports);
        setSuccess('Report uploaded successfully!');
      }
      
      handleCloseModal();
    } catch (err) {
      console.error('Error saving report:', err);
      setError('Failed to save report');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (reportId) => {
    try {
      const updatedReports = reports.filter(report => report.id !== reportId);
      setReports(updatedReports);
      saveReportsToStorage(updatedReports);
      setSuccess('Report deleted successfully');
      setShowDeleteModal(false);
      setReportToDelete(null);
    } catch (err) {
      console.error('Error deleting report:', err);
      setError('Failed to delete report');
      setShowDeleteModal(false);
      setReportToDelete(null);
    }
  };

  const handleDeleteClick = (report) => {
    setReportToDelete(report);
    setShowDeleteModal(true);
  };

  const handleDeleteCancel = () => {
    setShowDeleteModal(false);
    setReportToDelete(null);
  };

  const handleEdit = (report) => {
    setEditingReport(report);
    setFormData({
      title: report.title,
      description: report.description || '',
      auditDate: report.auditDate,
      auditor: report.auditor,
      file: null // Will only be updated if user selects a new file
    });
    setShowEditModal(true);
  };

  const handleDownload = (report) => {
    if (!report.fileContent) {
      setError('File content not available for download');
      return;
    }
    
    // Create download link
    const link = document.createElement('a');
    link.href = report.fileContent;
    link.download = report.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleView = (report) => {
    if (!report.fileContent) {
      setError('File content not available for viewing');
      return;
    }
    
    // Open file in new window
    const newWindow = window.open();
    newWindow.document.write(`
      <html>
        <head><title>${report.title}</title></head>
        <body style="margin:0;">
          <iframe src="${report.fileContent}" style="width:100%;height:100vh;border:none;"></iframe>
        </body>
      </html>
    `);
  };

  const handleCloseModal = () => {
    setShowUploadModal(false);
    setShowEditModal(false);
    setEditingReport(null);
    setFormData({
      title: '',
      description: '',
      auditDate: '',
      auditor: '',
      file: null
    });
    setError('');
    setSuccess('');
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileType) => {
    if (fileType?.includes('pdf')) return '📄';
    if (fileType?.includes('word') || fileType?.includes('document')) return '📝';
    return '📄';
  };

  // Filter reports based on search and auditor filter
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAuditor = !filterAuditor || report.auditor === filterAuditor;
    return matchesSearch && matchesAuditor;
  });

  // Get unique auditors for filter dropdown
  const uniqueAuditors = [...new Set(reports.map(r => r.auditor))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFC107' fill-opacity='0.1'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      {/* Subtle floating orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-yellow-500/3 rounded-full blur-3xl"></div>

      <div className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl flex items-center justify-center shadow-2xl">
                  <FileText className="w-8 h-8 text-slate-900" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Shield className="w-3 h-3 text-slate-900" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white mb-1">
                  Audit Reports
                </h1>
                <p className="text-slate-400">
                  Security audits and compliance documentation management
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowUploadModal(true)}
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-slate-900 px-6 py-3 rounded-xl font-bold transition-all duration-200 flex items-center gap-2 shadow-xl"
            >
              <Plus className="w-5 h-5" />
              Add Report
            </button>
          </div>

          {/* Success/Error Messages */}
          {error && (
            <div className="bg-red-900/30 border border-red-600/50 rounded-xl p-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
              <span className="text-red-300">{error}</span>
              <button onClick={() => setError('')} className="ml-auto text-red-400 hover:text-red-300">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {success && (
            <div className="bg-green-900/30 border border-green-600/50 rounded-xl p-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span className="text-green-300">{success}</span>
              <button onClick={() => setSuccess('')} className="ml-auto text-green-400 hover:text-green-300">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Search and Filter */}
          <div className="bg-gradient-to-br from-slate-800/90 via-slate-900/95 to-slate-800/90 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search audit reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-yellow-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="md:w-64">
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <select
                    value={filterAuditor}
                    onChange={(e) => setFilterAuditor(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white focus:border-yellow-500 focus:outline-none transition-colors appearance-none"
                  >
                    <option value="">All Auditors</option>
                    {uniqueAuditors.map(auditor => (
                      <option key={auditor} value={auditor}>{auditor}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Reports List */}
          <div className="bg-gradient-to-br from-slate-800/90 via-slate-900/95 to-slate-800/90 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <div className="text-center">
                  <Loader2 className="w-12 h-12 text-yellow-500 animate-spin mx-auto mb-4" />
                  <p className="text-white text-lg">Loading audit reports...</p>
                </div>
              </div>
            ) : filteredReports.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                  <FileText className="w-10 h-10 text-slate-900" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {reports.length === 0 ? 'No Audit Reports' : 'No Reports Match Your Search'}
                </h3>
                <p className="text-slate-400 mb-6">
                  {reports.length === 0 
                    ? 'Upload your first audit report to get started' 
                    : 'Try adjusting your search criteria'
                  }
                </p>
                {reports.length === 0 && (
                  <button
                    onClick={() => setShowUploadModal(true)}
                    className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-slate-900 px-6 py-3 rounded-xl font-bold"
                  >
                    Upload First Report
                  </button>
                )}
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold text-white">
                    Reports ({filteredReports.length})
                  </h2>
                  <div className="text-sm text-slate-400 bg-slate-800/50 px-4 py-2 rounded-lg border border-slate-700/50">
                    Stored Locally • {reports.length} Total Reports
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredReports.map((report, index) => (
                    <div
                      key={report.id}
                      className="relative overflow-hidden bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:border-yellow-500/30 transition-all duration-300 group"
                      style={{ 
                        opacity: 0,
                        animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`
                      }}
                    >
                      {/* Subtle hover effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 via-transparent to-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      <div className="relative">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
                              <span className="text-2xl">{getFileIcon(report.fileType)}</span>
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3 className="font-bold text-white truncate text-lg mb-1">{report.title}</h3>
                              <p className="text-xs text-slate-400 bg-slate-800/50 px-2 py-1 rounded inline-block">
                                {formatFileSize(report.fileSize)}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 ml-2">
                            <button
                              onClick={() => handleView(report)}
                              className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                              title="View Report"
                            >
                              <Eye className="w-4 h-4 text-slate-400 hover:text-yellow-500" />
                            </button>
                            <button
                              onClick={() => handleEdit(report)}
                              className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                              title="Edit Report"
                            >
                              <Edit className="w-4 h-4 text-slate-400 hover:text-yellow-500" />
                            </button>
                            <button
                              onClick={() => handleDeleteClick(report)}
                              className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                              title="Delete Report"
                            >
                              <Trash2 className="w-4 h-4 text-slate-400 hover:text-red-500" />
                            </button>
                          </div>
                        </div>

                        {report.description && (
                          <p className="text-sm text-slate-300 mb-4 line-clamp-2 leading-relaxed">
                            {report.description}
                          </p>
                        )}

                        <div className="space-y-3 mb-6">
                          <div className="flex items-center justify-between py-2 border-b border-slate-700/30">
                            <span className="text-slate-400 text-sm flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              Audit Date
                            </span>
                            <span className="text-white font-medium">
                              {new Date(report.auditDate).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center justify-between py-2">
                            <span className="text-slate-400 text-sm flex items-center gap-2">
                              <User className="w-4 h-4" />
                              Auditor
                            </span>
                            <span className="text-yellow-500 font-medium">{report.auditor}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleDownload(report)}
                          className="w-full bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/30 text-yellow-500 py-3 px-4 rounded-lg font-semibold hover:bg-yellow-500/20 transition-all duration-200 flex items-center justify-center gap-2"
                        >
                          <Download className="w-4 h-4" />
                          Download Report
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Upload/Edit Modal */}
          {(showUploadModal || showEditModal) && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-2xl border border-slate-700/50 p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-white">
                    {editingReport ? 'Edit Audit Report' : 'Upload New Audit Report'}
                  </h3>
                  <button
                    onClick={handleCloseModal}
                    className="w-8 h-8 bg-slate-700 hover:bg-slate-600 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5 text-slate-300" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Report Title *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:border-yellow-500 focus:outline-none transition-colors"
                      placeholder="e.g., Smart Contract Security Audit Q4 2024"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:border-yellow-500 focus:outline-none transition-colors h-24 resize-none"
                      placeholder="Brief description of the audit scope and findings..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        Audit Date *
                      </label>
                      <input
                        type="date"
                        value={formData.auditDate}
                        onChange={(e) => setFormData({ ...formData, auditDate: e.target.value })}
                        className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-yellow-500 focus:outline-none transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        Auditor/Firm *
                      </label>
                      <input
                        type="text"
                        value={formData.auditor}
                        onChange={(e) => setFormData({ ...formData, auditor: e.target.value })}
                        className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:border-yellow-500 focus:outline-none transition-colors"
                        placeholder="e.g., CertiK, Quantstamp, ConsenSys"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      {editingReport ? 'Replace File (Optional)' : 'Upload File *'}
                    </label>
                    <div className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center hover:border-yellow-500/50 transition-colors">
                      <Upload className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                      <p className="text-slate-300 mb-2 font-medium">Click to upload or drag and drop</p>
                      <p className="text-xs text-slate-500 mb-4">PDF or Word documents (max 10MB)</p>
                      <input
                        type="file"
                        onChange={handleFileSelect}
                        accept=".pdf,.doc,.docx"
                        className="w-full text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-yellow-500 file:text-slate-900 hover:file:bg-yellow-600 file:cursor-pointer"
                      />
                    </div>
                    {formData.file && (
                      <div className="mt-3 p-3 bg-slate-800/50 rounded-lg border border-slate-600">
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                          <FileText className="w-4 h-4 text-yellow-500" />
                          <span className="font-medium">{formData.file.name}</span>
                          <span className="text-slate-400">({formatFileSize(formData.file.size)})</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-end space-x-4 pt-6 border-t border-slate-700/50">
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={uploading}
                      className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-slate-900 rounded-lg font-bold transition-all duration-200 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {uploading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          {editingReport ? 'Updating...' : 'Uploading...'}
                        </>
                      ) : (
                        <>
                          {editingReport ? <Edit className="w-4 h-4" /> : <Upload className="w-4 h-4" />}
                          {editingReport ? 'Update Report' : 'Upload Report'}
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
          {/* Delete Confirmation Modal */}
          {showDeleteModal && reportToDelete && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-2xl border border-slate-700/50 p-8 max-w-md w-full">
                <div className="text-center">
                  {/* Warning Icon */}
                  <div className="relative inline-flex items-center justify-center mb-6">
                    <div className="absolute inset-0 bg-red-500/20 rounded-full blur-xl"></div>
                    <div className="relative w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-2xl">
                      <Trash2 className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Delete Audit Report
                  </h3>
                  
                  {/* Message */}
                  <p className="text-slate-300 mb-2 leading-relaxed">
                    Are you sure you want to delete
                  </p>
                  <p className="text-yellow-400 font-semibold mb-4 break-words">
                    "{reportToDelete.title}"?
                  </p>
                  
                  <p className="text-slate-400 text-sm mb-8">
                    This action cannot be undone. The report and all associated data will be permanently removed.
                  </p>

                  {/* Report Info */}
                  <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4 mb-8 text-left">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center">
                        <span className="text-lg">{getFileIcon(reportToDelete.fileType)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium truncate">{reportToDelete.title}</p>
                        <p className="text-slate-400 text-sm">{formatFileSize(reportToDelete.fileSize)}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-slate-400">Auditor</p>
                        <p className="text-white font-medium">{reportToDelete.auditor}</p>
                      </div>
                      <div>
                        <p className="text-slate-400">Date</p>
                        <p className="text-white font-medium">
                          {new Date(reportToDelete.auditDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-4">
                    <button
                      onClick={handleDeleteCancel}
                      className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-all duration-200"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleDelete(reportToDelete.id)}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-lg font-bold transition-all duration-200 flex items-center justify-center gap-2 shadow-xl"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default AuditReports;