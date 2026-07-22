import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(true);
  const [currentView, setCurrentView] = useState('dashboard');
  const [htmlCode, setHtmlCode] = useState('');
  const [htmlPreview, setHtmlPreview] = useState('');
  const [cars, setCars] = useState([]);
  const [editingCar, setEditingCar] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', carModel: '', price: '' });

  // Sample credentials
  const USERS = {
    'admin@example.com': { password: 'admin123', role: 'admin', name: 'Admin User' },
    'user@example.com': { password: 'user123', role: 'user', name: 'Normal User' }
  };

  // Load cars from localStorage on mount
  useEffect(() => {
    const savedCars = localStorage.getItem('cars');
    if (savedCars) {
      setCars(JSON.parse(savedCars));
    } else {
      // Initialize with sample data
      const sampleCars = [
        { id: 1, name: 'John Doe', email: 'john@example.com', carModel: 'Toyota Camry', price: '25000' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', carModel: 'Honda Accord', price: '27000' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', carModel: 'Ford Mustang', price: '45000' }
      ];
      setCars(sampleCars);
      localStorage.setItem('cars', JSON.stringify(sampleCars));
    }
  }, []);

  // Save cars to localStorage whenever they change
  useEffect(() => {
    if (cars.length > 0) {
      localStorage.setItem('cars', JSON.stringify(cars));
    }
  }, [cars]);

  const handleLogin = (e) => {
    e.preventDefault();
    const userData = USERS[email];
    
    if (userData && userData.password === password) {
      setUser({ email, ...userData });
      setShowLogin(false);
    } else {
      alert('Invalid credentials. Try admin@example.com/admin123 or user@example.com/user123');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setShowLogin(true);
    setCurrentView('dashboard');
    setEmail('');
    setPassword('');
  };

  const handleEditCar = (car) => {
    setEditingCar(car);
    setFormData({ name: car.name, email: car.email, carModel: car.carModel, price: car.price });
  };

  const handleDeleteCar = (id) => {
    if (user.role !== 'admin') {
      alert('Only admins can delete records');
      return;
    }
    if (window.confirm('Are you sure you want to delete this record?')) {
      setCars(cars.filter(car => car.id !== id));
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    if (editingCar) {
      setCars(cars.map(car => 
        car.id === editingCar.id 
          ? { ...car, ...formData }
          : car
      ));
      alert('Car record updated successfully!');
    } else {
      const newCar = {
        id: Date.now(),
        ...formData
      };
      setCars([...cars, newCar]);
      alert('Car record added successfully!');
    }
    
    setEditingCar(null);
    setFormData({ name: '', email: '', carModel: '', price: '' });
  };

  const handleCancelEdit = () => {
    setEditingCar(null);
    setFormData({ name: '', email: '', carModel: '', price: '' });
  };

  const handleRunHtml = () => {
    setHtmlPreview(htmlCode);
  };

  if (showLogin) {
    return (
      <div className="App">
        <div className="login-container">
          <div className="login-box">
            <h1 className="login-title">Welcome Back</h1>
            <p className="login-subtitle">Sign in to your account</p>
            
            <form className="login-form" onSubmit={handleLogin}>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
              </div>
              
              <button type="submit" className="login-button">
                Sign In
              </button>
              <br/>
              <br/> 
            </form>
            
            <div className="credentials-info">
              <p><strong>Sample Credentials:</strong></p>
              <p>Admin: admin@example.com / admin123</p>
              <p>User: user@example.com / user123</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="App dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <h1>🚗 Car Management</h1>
            <p className="header-subtitle">Manage your car inventory</p>
          </div>
          <div className="user-info">
            <div className="user-badge">
              <span className="user-name">{user.name}</span>
              <span className={`user-role ${user.role}`}>{user.role.toUpperCase()}</span>
            </div>
            <button onClick={handleLogout} className="logout-button">
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="dashboard-layout">
        <div className="sidebar">
          <nav className="sidebar-nav">
            <button 
              className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`}
              onClick={() => setCurrentView('dashboard')}
            >
              <span className="nav-icon">🚗</span>
              <span>Car Dashboard</span>
            </button>
            <button 
              className={`nav-item ${currentView === 'html-practice' ? 'active' : ''}`}
              onClick={() => setCurrentView('html-practice')}
            >
              <span className="nav-icon">📝</span>
              <span>HTML Practice</span>
            </button>
            <button 
              className={`nav-item ${currentView === 'css-practice' ? 'active' : ''}`}
              onClick={() => setCurrentView('css-practice')}
            >
              <span className="nav-icon">🎨</span>
              <span>CSS Practice</span>
            </button>
            <button 
              className={`nav-item ${currentView === 'javascript-practice' ? 'active' : ''}`}
              onClick={() => setCurrentView('javascript-practice')}
            >
              <span className="nav-icon">⚡</span>
              <span>JavaScript Practice</span>
            </button>
            <abcd>idofnbioenfibjsijbn</abcd>
            <p>phnruohnipre
              mhjoerpnihpkm;
            </p>
          </nav>
        </div>

        <div className="main-content">
          {currentView === 'dashboard' ? (
            <div className="dashboard-content">
              <div className="form-section">
                <div className="section-header">
                  <h2>{editingCar ? '✏️ Edit Record' : '➕ Add New Record'}</h2>
                </div>
                <form className="car-form" onSubmit={handleFormSubmit}>
                  <div className="form-group">
                    <label htmlFor="name">
                      <span className="label-icon">👤</span>
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter full name"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="formEmail">
                      <span className="label-icon">📧</span>
                      Email
                    </label>
                    <input
                      type="email"
                      id="formEmail"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter email address"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="carModel">
                      <span className="label-icon">🚙</span>
                      Car Model
                    </label>
                    <input
                      type="text"
                      id="carModel"
                      value={formData.carModel}
                      onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                      placeholder="Enter car model"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="price">
                      <span className="label-icon">💰</span>
                      Price
                    </label>
                    <input
                      type="number"
                      id="price"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="Enter price"
                      required
                    />
                  </div>
                  
                  <div className="form-buttons">
                    <button type="submit" className="submit-button">
                      {editingCar ? '💾 Update Record' : '➕ Add Record'}
                    </button>
                    {editingCar && (
                      <button type="button" onClick={handleCancelEdit} className="cancel-button">
                        ❌ Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>

              <div className="records-section">
                <div className="section-header">
                  <h2>📋 Car Records</h2>
                  <span className="record-count">{cars.length} records</span>
                </div>
                
                <div className="cards-grid">
                  {cars.map(car => (
                    <div key={car.id} className="car-card">
                      <div className="card-header">
                        <div className="car-icon">
                          <img 
                            src={`https://source.unsplash.com/200x200/?${car.carModel.replace(/\s+/g, '')},car`} 
                            alt={car.carModel}
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/60x60/667eea/ffffff?text=🚗';
                            }}
                          />
                        </div>
                        <div className="car-info">
                          <h3>{car.carModel}</h3>
                          <p className="owner-name">{car.name}</p>
                        </div>
                      </div>
                      
                      <div className="card-body">
                        <div className="detail-row">
                          <span className="detail-label">📧 Email</span>
                          <span className="detail-value">{car.email}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">💰 Price</span>
                          <span className="detail-value price">${Number(car.price).toLocaleString()}</span>
                        </div>
                      </div>
                      
                      <div className="card-actions">
                        <button 
                          onClick={() => handleEditCar(car)} 
                          className="action-button edit"
                        >
                          ✏️ Edit
                        </button>
                        <button 
                          onClick={() => handleDeleteCar(car.id)} 
                          className={`action-button delete ${user.role !== 'admin' ? 'disabled' : ''}`}
                          disabled={user.role !== 'admin'}
                          title={user.role !== 'admin' ? 'Only admins can delete' : ''}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                {cars.length === 0 && (
                  <div className="empty-state">
                    <div className="empty-icon">📭</div>
                    <h3>No Records Found</h3>
                    <p>Add your first car record to get started!</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="html-practice-section">
              <div className="section-header">
                <h2>📝 HTML Practice</h2>
              </div>
              <div className="html-practice-content">
                <div className="practice-card">
                  <h3>HTML Basics</h3>
                  <p>Practice your HTML skills here!</p>
                  <div className="html-editor">
                    <textarea 
                      className="html-input"
                      placeholder="Type your HTML code here..."
                      rows="10"
                      value={htmlCode}
                      onChange={(e) => setHtmlCode(e.target.value)}
                    />
                    <button className="run-button" onClick={handleRunHtml}>▶️ Run HTML</button>
                  </div>
                  <div className="html-preview">
                    <h4>Preview:</h4>
                    <div 
                      className="preview-content"
                      dangerouslySetInnerHTML={{ __html: htmlPreview || '<p>Your HTML output will appear here...</p>' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
