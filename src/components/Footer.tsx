import { Phone, Mail, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4 text-emerald-400">Akhuwat Foundation</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Pakistan's largest interest-free microfinance organization, providing dignified financial assistance to those in need.
            </p>
            <p className="text-gray-400 text-sm mt-2" dir="rtl">
              پاکستان کی سب سے بڑی سود سے پاک مالیاتی تنظیم
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-emerald-400">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <Phone className="h-4 w-4 mr-2 mt-0.5 text-emerald-400 flex-shrink-0" />
                <span className="text-gray-400">+92 42 111-105-105</span>
              </li>
              <li className="flex items-start">
                <Mail className="h-4 w-4 mr-2 mt-0.5 text-emerald-400 flex-shrink-0" />
                <span className="text-gray-400">info@akhuwat.org.pk</span>
              </li>
              <li className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 mt-0.5 text-emerald-400 flex-shrink-0" />
                <span className="text-gray-400">130-K, Model Town, Lahore, Pakistan</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-emerald-400">Our Mission</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              To alleviate poverty by providing interest-free microfinance services, promoting brotherhood, and empowering communities across Pakistan.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm flex items-center justify-center">
            <Heart className="h-4 w-4 text-red-500 mr-2" />
            Made with dedication for Akhuwat Foundation
          </p>
          <p className="text-gray-500 text-xs mt-2">
            &copy; {new Date().getFullYear()} Akhuwat Foundation. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
