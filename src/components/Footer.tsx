import React from 'react';
import { Link } from 'react-router-dom';
import { Settings, Facebook, Twitter, Instagram, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Settings className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">MechPart</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              The world's leading marketplace for used mechanical parts. Quality parts, verified sellers, and the best prices for your vehicle or industrial equipment.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/parts" className="text-gray-500 hover:text-blue-600 text-sm transition-colors">Browse Parts</Link></li>
              <li><Link to="/add-part" className="text-gray-500 hover:text-blue-600 text-sm transition-colors">Sell a Part</Link></li>
              <li><Link to="/categories" className="text-gray-500 hover:text-blue-600 text-sm transition-colors">Categories</Link></li>
              <li><Link to="/help" className="text-gray-500 hover:text-blue-600 text-sm transition-colors">Help Center</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Categories</h4>
            <ul className="space-y-4">
              <li><Link to="/parts?category=Engine" className="text-gray-500 hover:text-blue-600 text-sm transition-colors">Engines & Components</Link></li>
              <li><Link to="/parts?category=Suspension" className="text-gray-500 hover:text-blue-600 text-sm transition-colors">Suspension & Steering</Link></li>
              <li><Link to="/parts?category=Electrical" className="text-gray-500 hover:text-blue-600 text-sm transition-colors">Electrical Systems</Link></li>
              <li><Link to="/parts?category=Industrial" className="text-gray-500 hover:text-blue-600 text-sm transition-colors">Industrial Equipment</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <Mail className="w-4 h-4 text-blue-600" />
                support@mechpart.com
              </li>
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <Phone className="w-4 h-4 text-blue-600" />
                +1 (555) 123-4567
              </li>
              <li className="mt-6">
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <p className="text-xs text-gray-500 mb-2 font-medium">Subscribe to our newsletter</p>
                  <div className="flex gap-2">
                    <input type="email" placeholder="Email" className="bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs w-full focus:outline-none focus:ring-1 focus:ring-blue-500" />
                    <button className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors">Join</button>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs">© 2026 MechPart Marketplace. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-gray-400 hover:text-gray-600 text-xs transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-gray-400 hover:text-gray-600 text-xs transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
