import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  HomeIcon, 
  WalletIcon, 
  ArrowDownTrayIcon, 
  ArrowUpTrayIcon, 
  TicketIcon,
  PhoneIcon,
  Bars3Icon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline';

const Sidebar = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    {
      title: 'Dashboard',
      icon: HomeIcon,
      link: '/dashboard'
    },
    {
      title: 'Wallet',
      icon: WalletIcon,
      link: '/wallet'
    },
    {
      title: 'Deposit',
      icon: ArrowDownTrayIcon,
      link: '/deposit'
    },
    {
      title: 'Withdraw',
      icon: ArrowUpTrayIcon,
      link: '/withdraw'
    },
    {
      title: 'Support Tickets',
      icon: TicketIcon,
      link: '/support'
    },
    {
      title: 'Change Phone',
      icon: PhoneIcon,
      link: '/change-phone'
    }
  ];

  const handleLogout = () => {
    navigate('/signin');
  };

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  // Don't show sidebar on auth pages
  if (location.pathname === '/signin' || location.pathname === '/signup') {
    return children;
  }

  return (
    <div className="min-vh-100">
      {/* Mobile Header */}
      <div className="d-lg-none">
        <div className="d-flex justify-content-between align-items-center p-3 bg-white shadow-sm">
          <div className="d-flex align-items-center">
            <button
              onClick={() => setSidebarOpen(true)}
              className="btn btn-light"
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
            <h1 className="ms-3 h5 mb-0 fw-bold">Admin Panel</h1>
          </div>
          <button
            onClick={handleLogout}
            className="btn btn-outline-danger btn-sm"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Sidebar - Offcanvas */}
      <div className={`d-lg-none ${sidebarOpen ? 'd-block' : 'd-none'}`} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1050 }}>
        <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50" onClick={() => setSidebarOpen(false)} />
        <div className="position-fixed top-0 start-0 h-100 sidebar shadow" style={{ width: '280px' }}>
          <div className="sidebar-brand">
            <div className="logo">A</div>
            <h6 className="mb-0 fw-bold">Admin Panel</h6>
            <small className="text-muted">Management System</small>
          </div>
          
          <nav className="sidebar-nav">
            {menuItems.map((item, index) => (
              <Link
                key={index}
                to={item.link}
                onClick={() => setSidebarOpen(false)}
                className={`nav-link ${isActiveRoute(item.link) ? 'active' : ''}`}
              >
                <item.icon className="nav-icon" />
                <span>{item.title}</span>
              </Link>
            ))}
          </nav>
          
          <div className="sidebar-user">
            <button
              onClick={() => {
                handleLogout();
                setSidebarOpen(false);
              }}
              className="d-flex align-items-center w-100 text-decoration-none text-danger border-0 bg-transparent"
            >
              <ArrowRightOnRectangleIcon className="nav-icon" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="d-flex">
        {/* Desktop Sidebar */}
        <div className="d-none d-lg-flex flex-column sidebar" style={{ width: '280px' }}>
          <div className="sidebar-brand">
            <div className="logo">A</div>
            <h6 className="mb-0 fw-bold">Admin Panel</h6>
            <small className="text-muted">Management System</small>
          </div>
          
          <nav className="sidebar-nav flex-grow-1">
            {menuItems.map((item, index) => (
              <Link
                key={index}
                to={item.link}
                className={`nav-link ${isActiveRoute(item.link) ? 'active' : ''}`}
              >
                <item.icon className="nav-icon" />
                <span>{item.title}</span>
              </Link>
            ))}
          </nav>
          
          <div className="sidebar-user">
            <div className="d-flex align-items-center mb-3">
              <div className="user-avatar">A</div>
              <div>
                <p className="mb-0 fw-semibold">Admin User</p>
                <p className="mb-0 text-muted small">admin@example.com</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="d-flex align-items-center w-100 text-decoration-none text-danger border-0 bg-transparent"
            >
              <ArrowRightOnRectangleIcon className="nav-icon" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-grow-1 main-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
