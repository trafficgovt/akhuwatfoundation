import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import KYCModal from './components/KYCModal';

type Page = 'home' | 'about' | 'admin' | 'dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isKYCModalOpen, setIsKYCModalOpen] = useState(false);
  const [selectedLoanCategory, setSelectedLoanCategory] = useState('');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem('admin_authenticated');
    if (authStatus === 'true') {
      setIsAdminAuthenticated(true);
      setCurrentPage('dashboard');
    }
  }, []);

  const handleLoanSelect = (category: string) => {
    setSelectedLoanCategory(category);
    setIsKYCModalOpen(true);
  };

  const handleNavigate = (page: string) => {
    if (page === 'admin' && isAdminAuthenticated) {
      setCurrentPage('dashboard');
    } else {
      setCurrentPage(page as Page);
    }
  };

  const handleLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    setCurrentPage('home');
  };

  const renderPage = () => {
    if (currentPage === 'dashboard' && isAdminAuthenticated) {
      return <AdminDashboard onLogout={handleLogout} />;
    }

    if (currentPage === 'admin') {
      return <AdminLogin onLoginSuccess={handleLoginSuccess} onBack={() => setCurrentPage('home')} />;
    }

    return (
      <>
        <Header onLoanSelect={handleLoanSelect} onNavigate={handleNavigate} />
        <main>
          {currentPage === 'home' && <HomePage onLoanSelect={handleLoanSelect} />}
          {currentPage === 'about' && <AboutPage />}
        </main>
        <Footer />
      </>
    );
  };

  return (
    <>
      {renderPage()}
      <KYCModal
        isOpen={isKYCModalOpen}
        onClose={() => setIsKYCModalOpen(false)}
        loanCategory={selectedLoanCategory}
      />
    </>
  );
}

export default App;
