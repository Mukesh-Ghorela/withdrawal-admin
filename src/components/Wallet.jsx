import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Wallet = () => {
  const [transactions] = useState([
    { id: 1, type: 'deposit', amount: 1000, description: 'Bank Transfer', date: '2024-01-15', status: 'completed' },
    { id: 2, type: 'withdrawal', amount: 500, description: 'PayPal Withdrawal', date: '2024-01-14', status: 'completed' },
    { id: 3, type: 'deposit', amount: 250, description: 'Credit Card', date: '2024-01-13', status: 'pending' },
    { id: 4, type: 'withdrawal', amount: 750, description: 'Bank Transfer', date: '2024-01-12', status: 'completed' },
    { id: 5, type: 'deposit', amount: 1500, description: 'Wire Transfer', date: '2024-01-10', status: 'completed' },
  ]);

  const balance = 10250;
  const totalDeposits = 25000;
  const totalWithdrawals = 14750;

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed':
        return 'status-open';
      case 'pending':
        return 'status-pending';
      case 'failed':
        return 'status-closed';
      default:
        return 'status-closed';
    }
  };

  return (
    <div className="fade-in-up">
      <div className="page-header">
        <h1 className="page-title">Wallet</h1>
        <p className="page-subtitle">Manage your finances and view transaction history</p>
      </div>

      <div className="row mb-4">
        <div className="col-xl-4 col-lg-6 mb-4">
          <div className="card stat-card gradient-card-primary">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="stat-icon bg-white bg-opacity-20">
                  💰
                </div>
                <div className="ms-3">
                  <div className="stat-value">${balance.toLocaleString()}</div>
                  <div className="stat-label">Available Balance</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-4 col-lg-6 mb-4">
          <div className="card stat-card gradient-card-success">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="stat-icon bg-white bg-opacity-20">
                  💵
                </div>
                <div className="ms-3">
                  <div className="stat-value">${totalDeposits.toLocaleString()}</div>
                  <div className="stat-label">Total Deposits</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-4 col-lg-6 mb-4">
          <div className="card stat-card gradient-card-warning">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="stat-icon bg-white bg-opacity-20">
                  💸
                </div>
                <div className="ms-3">
                  <div className="stat-value">${totalWithdrawals.toLocaleString()}</div>
                  <div className="stat-label">Total Withdrawals</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-12">
          <div className="card admin-card">
            <div className="card-header bg-white py-3">
              <h6 className="m-0 fw-bold text-primary">Quick Actions</h6>
            </div>
            <div className="card-body">
              <div className="d-flex gap-3">
                <Link
                  to="/deposit"
                  className="btn admin-btn-primary flex-fill"
                >
                  💵 Deposit Funds
                </Link>
                <Link
                  to="/withdraw"
                  className="btn admin-btn-primary flex-fill"
                >
                  💸 Withdraw Funds
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card transaction-table">
            <div className="card-header bg-white py-3">
              <h6 className="m-0 fw-bold text-primary">Transaction History</h6>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Type</th>
                      <th>Description</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((transaction) => (
                      <tr key={transaction.id}>
                        <td>{transaction.date}</td>
                        <td>
                          <span className={`status-badge ${transaction.type === 'deposit' ? 'status-open' : 'status-closed'}`}>
                            {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                          </span>
                        </td>
                        <td>{transaction.description}</td>
                        <td>
                          <span className={transaction.type === 'deposit' ? 'text-success fw-semibold' : 'text-danger fw-semibold'}>
                            {transaction.type === 'deposit' ? '+' : '-'}${transaction.amount.toLocaleString()}
                          </span>
                        </td>
                        <td>
                          <span className={`status-badge ${getStatusClass(transaction.status)}`}>
                            {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
