import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Deposit = () => {
  const [formData, setFormData] = useState({
    amount: '',
    method: 'card',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    bankName: '',
    accountNumber: '',
    routingNumber: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      console.log('Deposit request:', formData);
      alert('Deposit request submitted successfully!');
      setFormData({
        amount: '',
        method: 'card',
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: '',
        bankName: '',
        accountNumber: '',
        routingNumber: ''
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const depositMethods = [
    { id: 'card', name: 'Credit/Debit Card', fee: 2.9 },
    { id: 'bank', name: 'Bank Transfer', fee: 0 },
    { id: 'wire', name: 'Wire Transfer', fee: 10 }
  ];

  const calculateFee = () => {
    const method = depositMethods.find(m => m.id === formData.method);
    if (!method) return 0;
    const amount = parseFloat(formData.amount) || 0;
    return method.fee === 0 ? 0 : (amount * method.fee) / 100;
  };

  const calculateTotal = () => {
    const amount = parseFloat(formData.amount) || 0;
    const fee = calculateFee();
    return amount + fee;
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Deposit Funds</h2>
        <p className="text-gray-600">Add funds to your account using your preferred payment method</p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card admin-card">
            <div className="card-body">
              <div className="d-flex align-items-center mb-4">
                <div className="badge bg-success p-3 fs-4 me-3">💵</div>
                <h2 className="card-title mb-0">Deposit Funds</h2>
              </div>

              <div className="alert alert-success mb-4">
                <strong>Current Balance:</strong> $10,250.00
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="form-label">Deposit Method</label>
                  <div className="row">
                    {depositMethods.map((method) => (
                      <div key={method.id} className="col-md-4 mb-2">
                        <div className="form-check">
                          <input
                            type="radio"
                            id={method.id}
                            name="method"
                            value={method.id}
                            checked={formData.method === method.id}
                            onChange={handleChange}
                            className="form-check-input"
                          />
                          <label
                            htmlFor={method.id}
                            className={`form-check-label card p-3 ${formData.method === method.id ? 'border-primary' : ''}`}
                            style={{ cursor: 'pointer' }}
                          >
                            <div className="text-center">
                              <h6 className="mb-1">{method.name}</h6>
                              <small className="text-muted">
                                Fee: {method.fee === 0 ? 'Free' : `${method.fee}%`}
                              </small>
                            </div>
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="amount" className="form-label">Deposit Amount</label>
                  <div className="input-group">
                    <span className="input-group-text">$</span>
                    <input
                      type="number"
                      id="amount"
                      name="amount"
                      min="10"
                      step="0.01"
                      required
                      className="form-control admin-form-control"
                      placeholder="0.00"
                      value={formData.amount}
                      onChange={handleChange}
                    />
                  </div>
                  <small className="text-muted">Minimum deposit: $10.00</small>
                </div>

                {formData.method === 'card' && (
                  <>
                    <div className="mb-3">
                      <label htmlFor="cardName" className="form-label">Cardholder Name</label>
                      <input
                        type="text"
                        id="cardName"
                        name="cardName"
                        required
                        className="form-control admin-form-control"
                        placeholder="Enter cardholder name"
                        value={formData.cardName}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="cardNumber" className="form-label">Card Number</label>
                      <input
                        type="text"
                        id="cardNumber"
                        name="cardNumber"
                        required
                        maxLength={16}
                        className="form-control admin-form-control"
                        placeholder="1234 5678 9012 3456"
                        value={formData.cardNumber}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label htmlFor="expiryDate" className="form-label">Expiry Date</label>
                        <input
                          type="text"
                          id="expiryDate"
                          name="expiryDate"
                          required
                          placeholder="MM/YY"
                          className="form-control admin-form-control"
                          value={formData.expiryDate}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label htmlFor="cvv" className="form-label">CVV</label>
                        <input
                          type="text"
                          id="cvv"
                          name="cvv"
                          required
                          maxLength={4}
                          className="form-control admin-form-control"
                          placeholder="123"
                          value={formData.cvv}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </>
                )}

                {(formData.method === 'bank' || formData.method === 'wire') && (
                  <>
                    <div className="mb-3">
                      <label htmlFor="bankName" className="form-label">Bank Name</label>
                      <input
                        type="text"
                        id="bankName"
                        name="bankName"
                        required
                        className="form-control admin-form-control"
                        placeholder="Enter bank name"
                        value={formData.bankName}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="accountNumber" className="form-label">Account Number</label>
                      <input
                        type="text"
                        id="accountNumber"
                        name="accountNumber"
                        required
                        className="form-control admin-form-control"
                        placeholder="Enter account number"
                        value={formData.accountNumber}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="routingNumber" className="form-label">Routing Number</label>
                      <input
                        type="text"
                        id="routingNumber"
                        name="routingNumber"
                        required
                        className="form-control admin-form-control"
                        placeholder="Enter routing number"
                        value={formData.routingNumber}
                        onChange={handleChange}
                      />
                    </div>
                  </>
                )}

                {formData.amount && (
                  <div className="card bg-light mb-3">
                    <div className="card-body">
                      <div className="row">
                        <div className="col-6">
                          <span className="text-muted">Deposit Amount:</span>
                        </div>
                        <div className="col-6 text-end">
                          <strong>${parseFloat(formData.amount).toFixed(2)}</strong>
                        </div>
                        <div className="col-6">
                          <span className="text-muted">Processing Fee:</span>
                        </div>
                        <div className="col-6 text-end">
                          <strong>${calculateFee().toFixed(2)}</strong>
                        </div>
                        <div className="col-6 pt-2 border-top">
                          <span className="fw-bold">Total Amount:</span>
                        </div>
                        <div className="col-6 text-end pt-2 border-top">
                          <strong className="fs-5">${calculateTotal().toFixed(2)}</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="d-flex gap-2">
                  <Link
                    to="/wallet"
                    className="btn btn-secondary flex-fill"
                  >
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    disabled={isSubmitting || !formData.amount}
                    className="btn admin-btn-primary flex-fill"
                  >
                    {isSubmitting ? 'Processing...' : 'Submit Deposit'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Deposit;
