import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const menuItems = [
    {
      title: 'Wallet',
      description: 'View wallet balance and transactions',
      icon: '💰',
      link: '/wallet'
    },
    {
      title: 'Deposit',
      description: 'Add funds to your account',
      icon: '💵',
      link: '/deposit'
    },
    {
      title: 'Withdraw',
      description: 'Withdraw funds from your account',
      icon: '💸',
      link: '/withdraw'
    },
    {
      title: 'Support Tickets',
      description: 'Manage support tickets',
      icon: '🎫',
      link: '/support'
    },
    {
      title: 'Change Phone Number',
      description: 'Update your phone number',
      icon: '📱',
      link: '/change-phone'
    }
  ];

  return (
    <div className="fade-in-up">
      <div className="page-header">
        <h1 className="page-title">Hi, Welcome back! 👋</h1>
        <p className="page-subtitle">Here's what's happening with your admin panel today.</p>
      </div>

      <div className="row mb-4">
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card stat-card gradient-card-primary">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="stat-icon bg-white bg-opacity-20">
                  💰
                </div>
                <div className="ms-3">
                  <div className="stat-value">$10,250</div>
                  <div className="stat-label">Total Balance</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card stat-card gradient-card-success">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="stat-icon bg-white bg-opacity-20">
                  💵
                </div>
                <div className="ms-3">
                  <div className="stat-value">$25,000</div>
                  <div className="stat-label">Total Deposits</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card stat-card gradient-card-warning">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="stat-icon bg-white bg-opacity-20">
                  💸
                </div>
                <div className="ms-3">
                  <div className="stat-value">$14,750</div>
                  <div className="stat-label">Total Withdrawals</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card stat-card gradient-card-info">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="stat-icon bg-white bg-opacity-20">
                  🎫
                </div>
                <div className="ms-3">
                  <div className="stat-value">3</div>
                  <div className="stat-label">Pending Tickets</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-12 mb-4">
          <div className="card admin-card">
            <div className="card-header bg-white py-3">
              <h6 className="m-0 fw-bold text-primary">Quick Actions</h6>
            </div>
            <div className="card-body">
              <div className="row">
                {menuItems.map((item, index) => (
                  <div key={index} className="col-md-6 col-lg-4 mb-4">
                    <Link
                      to={item.link}
                      className="card admin-card h-100 text-decoration-none"
                    >
                      <div className="card-body text-center">
                        <div className="mb-3">
                          <div className="d-inline-flex align-items-center justify-content-center w-16 h-16 bg-light rounded-circle mb-3">
                            <span className="fs-3">{item.icon}</span>
                          </div>
                        </div>
                        <h5 className="card-title text-dark">{item.title}</h5>
                        <p className="card-text text-muted small">{item.description}</p>
                        <div className="d-flex align-items-center justify-content-center text-primary">
                          <span className="small fw-medium">Access</span>
                          <span className="ms-2">→</span>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
