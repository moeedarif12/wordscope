import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, UploadCloud, Library, Search, Settings, FileText } from 'lucide-react';

export default function Layout() {
  const location = useLocation();
  
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Overview Dashboard';
      case '/upload': return 'Upload Articles';
      case '/keywords': return 'Keyword Explorer';
      case '/articles': return 'Article Library';
      default: return 'WordScope';
    }
  };

  return (
    <div className="flex h-screen bg-navy-900 text-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-navy-800 border-r border-navy-700 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-navy-700">
          <div className="flex items-center gap-2 text-accent-blue">
            <Search className="w-6 h-6" />
            <span className="text-xl font-bold text-white tracking-tight">WordScope</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <NavItem to="/" icon={<LayoutDashboard className="w-5 h-5" />} label="Overview" />
          <NavItem to="/upload" icon={<UploadCloud className="w-5 h-5" />} label="Upload CSV" />
          <NavItem to="/keywords" icon={<Search className="w-5 h-5" />} label="Keyword Explorer" />
          <NavItem to="/articles" icon={<Library className="w-5 h-5" />} label="Article Library" />
        </nav>
        
        <div className="p-4 border-t border-navy-700">
          <button className="flex items-center gap-3 px-4 py-2 w-full text-gray-400 hover:text-white rounded-lg hover:bg-navy-700 transition-colors">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-navy-800/50 backdrop-blur border-b border-navy-700 flex items-center justify-between px-8 shrink-0">
          <h1 className="text-lg font-semibold text-gray-100">{getPageTitle()}</h1>
          
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="bg-navy-900 border border-navy-700 rounded-full pl-9 pr-4 py-1.5 text-sm focus:outline-none focus:border-accent-blue text-gray-100 w-64 transition-colors"
              />
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent-blue to-accent-purple p-0.5">
              <div className="w-full h-full bg-navy-900 rounded-full border-2 border-transparent"></div>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

function NavItem({ to, icon, label }) {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => `
        flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200
        ${isActive 
          ? 'bg-accent-blue/10 text-accent-blue font-medium' 
          : 'text-gray-400 hover:text-gray-100 hover:bg-navy-700'}
      `}
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}
