import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import ErrorBoundary from './components/ErrorBoundary';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Chat from './pages/Chat';
import Dashboard from './pages/Dashboard';
import Export from './pages/Export';
import Settings from './pages/Settings';
import ProductDetail from './pages/ProductDetail';

function App() {
  // Detect the base path from the current URL for SiteGround compatibility
  const getBasePath = () => {
    // If explicitly set, use it
    if (process.env.REACT_APP_BASE_PATH) {
      return process.env.REACT_APP_BASE_PATH;
    }

    // For production, detect from current pathname
    const pathname = window.location.pathname;
    // If we're in a subdirectory, use it as basename
    if (pathname.includes('/finplan')) {
      return '/finplan';
    }

    // Default to no basename
    return '';
  };

  const basename = getBasePath();

  return (
    <ErrorBoundary>
      <AppProvider>
        <Router basename={basename}>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/export" element={<Export />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/products/:type/:provider/:account" element={<ProductDetail />} />
            </Routes>
          </Layout>
        </Router>
      </AppProvider>
    </ErrorBoundary>
  );
}

export default App;







