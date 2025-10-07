// Static API Client for environments without backend server
// This provides mock functionality for demo/static hosting

class StaticApiService {
  constructor() {
    this.baseURL = process.env.REACT_APP_API_URL || '/finplan/api';
    this.token = this.getToken();
    this.isStaticMode = true;

    // Initialize mock data in localStorage if not exists
    this.initializeMockData();
  }

  initializeMockData() {
    // Initialize with versioning for data migration
    const currentVersion = '1.0.0';
    const storedVersion = localStorage.getItem('finplanDataVersion');
    
    if (!storedVersion || storedVersion !== currentVersion) {
      this.migrateData(storedVersion, currentVersion);
      localStorage.setItem('finplanDataVersion', currentVersion);
    }

    if (!localStorage.getItem('mockUsers')) {
      localStorage.setItem('mockUsers', JSON.stringify([
        {
          id: '1',
          email: 'demo@example.com',
          name: 'Demo User',
          password: 'demo123' // In real app, this would be hashed
        }
      ]));
    }

    if (!localStorage.getItem('mockFinancialData')) {
      localStorage.setItem('mockFinancialData', JSON.stringify({}));
    }

    if (!localStorage.getItem('mockGoals')) {
      localStorage.setItem('mockGoals', JSON.stringify([]));
    }

    if (!localStorage.getItem('mockMessages')) {
      localStorage.setItem('mockMessages', JSON.stringify([]));
    }

    // Initialize backup timestamp
    if (!localStorage.getItem('lastBackupTime')) {
      localStorage.setItem('lastBackupTime', new Date().toISOString());
    }
  }

  migrateData(fromVersion, toVersion) {
    console.log(`Migrating data from ${fromVersion || 'unknown'} to ${toVersion}`);
    // Add migration logic here if needed in future versions
  }

  // Token Management
  setToken(token) {
    this.token = token;
    localStorage.setItem('authToken', token);
  }

  getToken() {
    const token = localStorage.getItem('authToken');
    return token || null;
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('authToken');
  }

  // Mock delay to simulate network request
  async mockDelay(ms = 300) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Authentication Methods
  async register(email, name, password) {
    await this.mockDelay();

    const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');

    // Check if user exists
    if (users.find(u => u.email === email)) {
      throw new Error('User already exists');
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      email,
      name,
      password // In real app, this would be hashed
    };

    users.push(newUser);
    localStorage.setItem('mockUsers', JSON.stringify(users));

    // Generate mock token
    const token = btoa(JSON.stringify({ userId: newUser.id, email }));
    this.setToken(token);

    return {
      user: { id: newUser.id, email, name },
      token
    };
  }

  async login(email, password) {
    await this.mockDelay();

    const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Generate mock token
    const token = btoa(JSON.stringify({ userId: user.id, email }));
    this.setToken(token);

    return {
      user: { id: user.id, email: user.email, name: user.name },
      token
    };
  }

  async createGuestUser() {
    await this.mockDelay();

    const guestUser = {
      id: 'guest-' + Date.now(),
      email: 'guest@example.com',
      name: 'Guest User'
    };

    const token = btoa(JSON.stringify({ userId: guestUser.id, email: guestUser.email }));
    this.setToken(token);

    return {
      user: guestUser,
      token
    };
  }

  async getCurrentUser() {
    await this.mockDelay();

    if (!this.token) {
      throw new Error('Not authenticated');
    }

    try {
      const tokenData = JSON.parse(atob(this.token));
      const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');
      const user = users.find(u => u.id === tokenData.userId);

      if (!user) {
        throw new Error('User not found');
      }

      return {
        id: user.id,
        email: user.email,
        name: user.name
      };
    } catch (error) {
      throw new Error('Invalid token');
    }
  }

  logout() {
    this.clearToken();
    return { success: true };
  }

  // Message Methods
  async getMessages() {
    await this.mockDelay(100);
    const messages = JSON.parse(localStorage.getItem('mockMessages') || '[]');
    return messages;
  }

  async addMessage(message) {
    await this.mockDelay(100);
    const messages = JSON.parse(localStorage.getItem('mockMessages') || '[]');
    const newMessage = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    messages.push(newMessage);
    localStorage.setItem('mockMessages', JSON.stringify(messages));
    return newMessage;
  }

  async clearMessages() {
    await this.mockDelay(100);
    localStorage.setItem('mockMessages', JSON.stringify([]));
    return { success: true };
  }

  // Financial Data Methods
  async getFinancialData() {
    await this.mockDelay(200);
    const data = localStorage.getItem('mockFinancialData');
    return data ? JSON.parse(data) : {};
  }

  async saveFinancialData(extractedData) {
    await this.mockDelay(200);
    localStorage.setItem('mockFinancialData', JSON.stringify(extractedData));
    return { success: true, data: extractedData };
  }

  // Goals Methods
  async getGoals() {
    await this.mockDelay(100);
    const goals = JSON.parse(localStorage.getItem('mockGoals') || '[]');
    return goals;
  }

  async addGoal(goal) {
    await this.mockDelay(100);
    const goals = JSON.parse(localStorage.getItem('mockGoals') || '[]');
    const newGoal = {
      ...goal,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    goals.push(newGoal);
    localStorage.setItem('mockGoals', JSON.stringify(goals));
    return newGoal;
  }

  async updateGoal(goalId, goalData) {
    await this.mockDelay(100);
    const goals = JSON.parse(localStorage.getItem('mockGoals') || '[]');
    const index = goals.findIndex(g => g.id === goalId);

    if (index === -1) {
      throw new Error('Goal not found');
    }

    goals[index] = { ...goals[index], ...goalData };
    localStorage.setItem('mockGoals', JSON.stringify(goals));
    return goals[index];
  }

  async deleteGoal(goalId) {
    await this.mockDelay(100);
    const goals = JSON.parse(localStorage.getItem('mockGoals') || '[]');
    const filtered = goals.filter(g => g.id !== goalId);
    localStorage.setItem('mockGoals', JSON.stringify(filtered));
    return { success: true };
  }

  // User Goal Methods
  async getUserGoals() {
    return this.getGoals();
  }

  async setCurrentGoal(goalId) {
    await this.mockDelay(100);
    localStorage.setItem('currentGoalId', goalId);
    return { success: true, goalId };
  }

  async updateGoalProgress(goalId, progressData) {
    return this.updateGoal(goalId, { progress: progressData });
  }

  // User Methods
  async updateUser(userData) {
    await this.mockDelay(200);

    if (!this.token) {
      throw new Error('Not authenticated');
    }

    const tokenData = JSON.parse(atob(this.token));
    const users = JSON.parse(localStorage.getItem('mockUsers') || '[]');
    const index = users.findIndex(u => u.id === tokenData.userId);

    if (index === -1) {
      throw new Error('User not found');
    }

    users[index] = { ...users[index], ...userData };
    localStorage.setItem('mockUsers', JSON.stringify(users));

    return {
      id: users[index].id,
      email: users[index].email,
      name: users[index].name
    };
  }

  // Health Check
  async checkHealth() {
    // Always return true for static mode
    return true;
  }

  // Document Upload (Mock)
  async uploadDocument(file, goalContext) {
    await this.mockDelay(500);

    // In static mode, we can't actually upload files
    // but we can simulate the response
    return {
      success: true,
      message: 'File processing simulated (static mode)',
      fileName: file.name,
      fileSize: file.size
    };
  }

  // Data Export/Import for backup functionality
  exportData() {
    const exportData = {
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      users: JSON.parse(localStorage.getItem('mockUsers') || '[]'),
      financialData: JSON.parse(localStorage.getItem('mockFinancialData') || '{}'),
      goals: JSON.parse(localStorage.getItem('mockGoals') || '[]'),
      messages: JSON.parse(localStorage.getItem('mockMessages') || '[]'),
      currentGoalId: localStorage.getItem('currentGoalId') || null
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finplan-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    // Update backup timestamp
    localStorage.setItem('lastBackupTime', new Date().toISOString());
    
    return { success: true, message: 'Data exported successfully' };
  }

  async importData(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importData = JSON.parse(e.target.result);
          
          // Validate import data structure
          if (!importData.version || !importData.timestamp) {
            throw new Error('Invalid backup file format');
          }

          // Backup current data before import
          const currentBackup = {
            users: localStorage.getItem('mockUsers'),
            financialData: localStorage.getItem('mockFinancialData'),
            goals: localStorage.getItem('mockGoals'),
            messages: localStorage.getItem('mockMessages'),
            currentGoalId: localStorage.getItem('currentGoalId')
          };
          localStorage.setItem('finplanPreImportBackup', JSON.stringify(currentBackup));

          // Import new data
          localStorage.setItem('mockUsers', JSON.stringify(importData.users || []));
          localStorage.setItem('mockFinancialData', JSON.stringify(importData.financialData || {}));
          localStorage.setItem('mockGoals', JSON.stringify(importData.goals || []));
          localStorage.setItem('mockMessages', JSON.stringify(importData.messages || []));
          if (importData.currentGoalId) {
            localStorage.setItem('currentGoalId', importData.currentGoalId);
          }
          localStorage.setItem('finplanDataVersion', importData.version);
          localStorage.setItem('lastBackupTime', new Date().toISOString());

          resolve({ 
            success: true, 
            message: 'Data imported successfully',
            importedAt: importData.timestamp
          });
        } catch (error) {
          reject(new Error(`Import failed: ${error.message}`));
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  }

  restorePreImportBackup() {
    const backup = localStorage.getItem('finplanPreImportBackup');
    if (!backup) {
      throw new Error('No pre-import backup found');
    }

    const backupData = JSON.parse(backup);
    Object.keys(backupData).forEach(key => {
      if (backupData[key] !== null) {
        localStorage.setItem(key, backupData[key]);
      }
    });

    localStorage.removeItem('finplanPreImportBackup');
    return { success: true, message: 'Pre-import backup restored' };
  }

  getBackupInfo() {
    const lastBackup = localStorage.getItem('lastBackupTime');
    const hasPreImportBackup = !!localStorage.getItem('finplanPreImportBackup');
    
    return {
      lastBackupTime: lastBackup,
      hasPreImportBackup,
      dataSize: this.calculateDataSize()
    };
  }

  calculateDataSize() {
    const keys = ['mockUsers', 'mockFinancialData', 'mockGoals', 'mockMessages'];
    let totalSize = 0;
    
    keys.forEach(key => {
      const data = localStorage.getItem(key);
      if (data) {
        totalSize += new Blob([data]).size;
      }
    });
    
    return totalSize;
  }

  // Request helper (for compatibility)
  async request(endpoint, method = 'GET', data = null) {
    console.warn('Static mode: Simulating API request to', endpoint);

    // Route to appropriate mock method based on endpoint
    if (endpoint.includes('/auth/login')) {
      return this.login(data.email, data.password);
    }
    if (endpoint.includes('/auth/register')) {
      return this.register(data.email, data.name, data.password);
    }
    if (endpoint.includes('/auth/me')) {
      return this.getCurrentUser();
    }
    if (endpoint.includes('/messages')) {
      if (method === 'GET') return this.getMessages();
      if (method === 'POST') return this.addMessage(data);
      if (method === 'DELETE') return this.clearMessages();
    }
    if (endpoint.includes('/financial-data')) {
      if (method === 'GET') return this.getFinancialData();
      if (method === 'POST') return this.saveFinancialData(data.extractedData);
    }
    if (endpoint.includes('/goals')) {
      if (method === 'GET') return this.getGoals();
      if (method === 'POST') return this.addGoal(data);
      if (method === 'PUT') {
        const id = endpoint.split('/').pop();
        return this.updateGoal(id, data);
      }
      if (method === 'DELETE') {
        const id = endpoint.split('/').pop();
        return this.deleteGoal(id);
      }
    }

    // Backup/restore endpoints
    if (endpoint.includes('/backup/export')) {
      return this.exportData();
    }
    if (endpoint.includes('/backup/import')) {
      return this.importData(data.file);
    }
    if (endpoint.includes('/backup/restore')) {
      return this.restorePreImportBackup();
    }
    if (endpoint.includes('/backup/info')) {
      return this.getBackupInfo();
    }

    // Default response
    return { success: true, message: 'Static mode response' };
  }
}

// Export singleton instance
const apiService = new StaticApiService();
export default apiService;