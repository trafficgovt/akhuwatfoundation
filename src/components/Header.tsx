import { useState } from 'react';
import { Menu, X, Home, Info, Lock } from 'lucide-react';

interface HeaderProps {
  onLoanSelect: (category: string) => void;
  onNavigate: (page: string) => void;
}

export default function Header({ onLoanSelect, onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const loanCategories = [
    'Home Loan',
    'Business Loan',
    'Student Loan',
    'Wedding Loan',
    'Health Loan',
    'Umrah Loan',
  ];

  const handleCategoryClick = (category: string) => {
    onLoanSelect(category);
    setIsMenuOpen(false);
    setIsCategoryOpen(false);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div
            className="flex items-center cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <img
              src="https://images.pexels.com/photos/6863332/pexels-photo-6863332.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop"
              alt="Akhuwat Foundation"
              className="h-10 w-10 rounded-full object-cover mr-3"
            />
            <div>
              <h1 className="text-xl font-bold text-emerald-700">Akhuwat Foundation</h1>
              <p className="text-xs text-gray-600">سود سے پاک قرض</p>
            </div>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-700" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="py-4 border-t border-gray-200">
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => {
                    onNavigate('home');
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Home className="h-5 w-5 mr-3" />
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('about');
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Info className="h-5 w-5 mr-3" />
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('admin');
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Lock className="h-5 w-5 mr-3" />
                  Staff Login
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  className="flex items-center justify-between w-full px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <span className="font-semibold">Loan Categories</span>
                  <span className="text-sm">{isCategoryOpen ? '−' : '+'}</span>
                </button>
                {isCategoryOpen && (
                  <ul className="ml-4 mt-2 space-y-1">
                    {loanCategories.map((category) => (
                      <li key={category}>
                        <button
                          onClick={() => handleCategoryClick(category)}
                          className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg transition-colors"
                        >
                          {category}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
