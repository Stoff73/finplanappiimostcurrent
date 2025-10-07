import React, { useState, useEffect } from 'react';
import { Download, Upload, RotateCcw, Info, AlertTriangle, CheckCircle } from 'lucide-react';
import apiClient from '../../services/apiClient';

const BackupRestore = () => {
  const [backupInfo, setBackupInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [showImportDialog, setShowImportDialog] = useState(false);

  useEffect(() => {
    loadBackupInfo();
  }, []);

  const loadBackupInfo = async () => {
    try {
      const info = await apiClient.request('/backup/info');
      setBackupInfo(info);
    } catch (error) {
      console.error('Failed to load backup info:', error);
    }
  };

  const handleExport = async () => {
    setIsLoading(true);
    try {
      await apiClient.request('/backup/export', 'POST');
      setMessage({ type: 'success', text: 'Data exported successfully!' });
      loadBackupInfo();
    } catch (error) {
      setMessage({ type: 'error', text: `Export failed: ${error.message}` });
    } finally {
      setIsLoading(false);
    }
  };

  const handleImport = async (file) => {
    setIsLoading(true);
    try {
      const result = await apiClient.request('/backup/import', 'POST', { file });
      setMessage({ 
        type: 'success', 
        text: `Data imported successfully from ${new Date(result.importedAt).toLocaleDateString()}` 
      });
      setShowImportDialog(false);
      loadBackupInfo();
      // Refresh the page to reflect imported data
      setTimeout(() => window.location.reload(), 2000);
    } catch (error) {
      setMessage({ type: 'error', text: `Import failed: ${error.message}` });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRestore = async () => {
    if (!window.confirm('This will restore your data to the state before the last import. Continue?')) {
      return;
    }

    setIsLoading(true);
    try {
      await apiClient.request('/backup/restore', 'POST');
      setMessage({ type: 'success', text: 'Pre-import backup restored successfully!' });
      loadBackupInfo();
      // Refresh the page to reflect restored data
      setTimeout(() => window.location.reload(), 2000);
    } catch (error) {
      setMessage({ type: 'error', text: `Restore failed: ${error.message}` });
    } finally {
      setIsLoading(false);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Download className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">Data Backup & Restore</h3>
      </div>

      {message && (
        <div className={`mb-4 p-3 rounded-md flex items-center gap-2 ${
          message.type === 'success' 
            ? 'bg-green-50 text-green-800 border border-green-200' 
            : 'bg-red-50 text-red-800 border border-red-200'
        }`}>
          {message.type === 'success' ? (
            <CheckCircle className="w-4 h-4" />
          ) : (
            <AlertTriangle className="w-4 h-4" />
          )}
          {message.text}
        </div>
      )}

      {backupInfo && (
        <div className="mb-6 p-4 bg-gray-50 rounded-md">
          <div className="flex items-center gap-2 mb-2">
            <Info className="w-4 h-4 text-gray-600" />
            <span className="font-medium text-gray-900">Backup Information</span>
          </div>
          <div className="text-sm text-gray-600 space-y-1">
            <div>Last backup: {formatDate(backupInfo.lastBackupTime)}</div>
            <div>Data size: {formatFileSize(backupInfo.dataSize)}</div>
            {backupInfo.hasPreImportBackup && (
              <div className="text-amber-600">Pre-import backup available</div>
            )}
          </div>
        </div>
      )}

      <div className="space-y-3">
        <button
          onClick={handleExport}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Download className="w-4 h-4" />
          {isLoading ? 'Exporting...' : 'Export Data'}
        </button>

        <button
          onClick={() => setShowImportDialog(true)}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Upload className="w-4 h-4" />
          Import Data
        </button>

        {backupInfo?.hasPreImportBackup && (
          <button
            onClick={handleRestore}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Restore Pre-Import Backup
          </button>
        )}
      </div>

      {/* Import Dialog */}
      {showImportDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h4 className="text-lg font-semibold mb-4">Import Backup File</h4>
            <div className="mb-4">
              <input
                type="file"
                accept=".json"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    handleImport(file);
                  }
                }}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowImportDialog(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 p-3 bg-blue-50 rounded-md">
        <p className="text-sm text-blue-800">
          <strong>Static Mode:</strong> Your data is stored locally in your browser. 
          Use backup/restore to transfer data between devices or browsers.
        </p>
      </div>
    </div>
  );
};

export default BackupRestore;