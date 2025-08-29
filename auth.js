// Replit Auth Integration for Frontend
class ReplitAuth {
  constructor() {
    // Use the current domain but port 3001 for API calls
    const currentHost = window.location.hostname;
    this.baseURL = `${window.location.protocol}//${currentHost}:3001`;
    this.token = localStorage.getItem('replit-auth-token');
    this.user = null;
    this.callbacks = [];
    
    // Check if user is already authenticated
    if (this.token) {
      this.validateToken();
    }
  }
  
  // Subscribe to auth state changes
  onAuthStateChange(callback) {
    this.callbacks.push(callback);
    // Call immediately with current state
    callback(this.user);
  }
  
  // Notify all subscribers of auth state changes
  notifyAuthStateChange() {
    this.callbacks.forEach(callback => callback(this.user));
  }
  
  // Validate existing token
  async validateToken() {
    if (!this.token) return false;
    
    try {
      const response = await fetch(`${this.baseURL}/api/auth/user`, {
        headers: {
          'Authorization': `Bearer ${this.token}`
        },
        timeout: 10000 // 10 second timeout
      });
      
      if (response.ok) {
        this.user = await response.json();
        this.notifyAuthStateChange();
        return true;
      } else {
        console.warn('Token validation failed with status:', response.status);
        this.logout();
        return false;
      }
    } catch (error) {
      console.error('Token validation failed:', error);
      // Don't logout on network errors, just log the error
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        console.warn('Network error during token validation, keeping user logged in');
        return false;
      }
      this.logout();
      return false;
    }
  }
  
  // Login with Replit-style authentication
  async login(userInfo = null) {
    try {
      // If no user info provided, simulate Replit Auth flow
      if (!userInfo) {
        userInfo = await this.showLoginModal();
      }
      
      const response = await fetch(`${this.baseURL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userInfo)
      });
      
      if (response.ok) {
        const data = await response.json();
        this.token = data.token;
        this.user = data.user;
        
        localStorage.setItem('replit-auth-token', this.token);
        this.notifyAuthStateChange();
        
        return this.user;
      } else {
        throw new Error('Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }
  
  // Logout
  async logout() {
    try {
      if (this.token) {
        await fetch(`${this.baseURL}/api/auth/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.token}`
          }
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
    
    this.token = null;
    this.user = null;
    localStorage.removeItem('replit-auth-token');
    this.notifyAuthStateChange();
  }
  
  // Show login modal (simulates Replit Auth UI)
  showLoginModal() {
    return new Promise((resolve, reject) => {
      const modal = document.createElement('div');
      modal.className = 'replit-auth-modal';
      modal.innerHTML = `
        <div class="replit-auth-overlay">
          <div class="replit-auth-container">
            <div class="replit-auth-header">
              <h2>Sign in to Blockchain Rectification</h2>
              <p>Connect with your account to continue</p>
            </div>
            <div class="replit-auth-form">
              <input type="text" id="auth-name" placeholder="Your name" required>
              <input type="email" id="auth-email" placeholder="Your email" required>
              <div class="replit-auth-buttons">
                <button type="button" id="auth-login" class="auth-btn-primary">Sign In</button>
                <button type="button" id="auth-cancel" class="auth-btn-secondary">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      `;
      
      // Add styles
      const style = document.createElement('style');
      style.textContent = `
        .replit-auth-modal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 10000;
        }
        
        .replit-auth-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .replit-auth-container {
          background: #1a1a1a;
          border-radius: 8px;
          padding: 2rem;
          max-width: 400px;
          width: 90%;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
        }
        
        .replit-auth-header h2 {
          color: #fff;
          margin: 0 0 0.5rem 0;
          font-size: 1.5rem;
        }
        
        .replit-auth-header p {
          color: #888;
          margin: 0 0 1.5rem 0;
        }
        
        .replit-auth-form input {
          width: 100%;
          padding: 0.75rem;
          margin-bottom: 1rem;
          border: 1px solid #333;
          border-radius: 4px;
          background: #2a2a2a;
          color: #fff;
          font-size: 1rem;
          box-sizing: border-box;
        }
        
        .replit-auth-form input:focus {
          outline: none;
          border-color: #0084ff;
        }
        
        .replit-auth-buttons {
          display: flex;
          gap: 1rem;
        }
        
        .auth-btn-primary, .auth-btn-secondary {
          flex: 1;
          padding: 0.75rem;
          border: none;
          border-radius: 4px;
          font-size: 1rem;
          cursor: pointer;
          transition: background-color 0.2s;
        }
        
        .auth-btn-primary {
          background: #0084ff;
          color: white;
        }
        
        .auth-btn-primary:hover {
          background: #0066cc;
        }
        
        .auth-btn-secondary {
          background: #333;
          color: white;
        }
        
        .auth-btn-secondary:hover {
          background: #444;
        }
      `;
      
      document.head.appendChild(style);
      document.body.appendChild(modal);
      
      // Focus on first input
      setTimeout(() => {
        modal.querySelector('#auth-name').focus();
      }, 100);
      
      // Handle form submission
      const loginBtn = modal.querySelector('#auth-login');
      const cancelBtn = modal.querySelector('#auth-cancel');
      const nameInput = modal.querySelector('#auth-name');
      const emailInput = modal.querySelector('#auth-email');
      
      const cleanup = () => {
        document.head.removeChild(style);
        document.body.removeChild(modal);
      };
      
      loginBtn.onclick = () => {
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        
        if (!name || !email) {
          alert('Please fill in all fields');
          return;
        }
        
        if (!/\S+@\S+\.\S+/.test(email)) {
          alert('Please enter a valid email address');
          return;
        }
        
        cleanup();
        resolve({ name, email });
      };
      
      cancelBtn.onclick = () => {
        cleanup();
        reject(new Error('Login cancelled'));
      };
      
      // Handle Enter key
      modal.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          loginBtn.click();
        } else if (e.key === 'Escape') {
          cancelBtn.click();
        }
      });
    });
  }
  
  // Get current user
  getCurrentUser() {
    return this.user;
  }
  
  // Check if user is authenticated
  isAuthenticated() {
    return !!this.user;
  }
}

// Create global instance
window.replitAuth = new ReplitAuth();