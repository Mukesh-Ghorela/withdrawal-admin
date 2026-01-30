import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ChangePhoneNumber = () => {
  const [currentPhone, setCurrentPhone] = useState('+1 (555) 123-4567');
  const [newPhone, setNewPhone] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePhoneSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setStep(2);
      setIsSubmitting(false);
      alert(`Verification code sent to ${newPhone}`);
    }, 1500);
  };

  const handleVerificationSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setCurrentPhone(newPhone);
      setStep(3);
      setIsSubmitting(false);
    }, 1500);
  };

  const handleReset = () => {
    setStep(1);
    setNewPhone('');
    setVerificationCode('');
  };

  const formatPhoneNumber = (value) => {
    const phoneNumber = value.replace(/\D/g, '');
    if (phoneNumber.length <= 3) {
      return phoneNumber;
    } else if (phoneNumber.length <= 6) {
      return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
    } else {
      return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`;
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Change Phone Number</h2>
        <p className="text-gray-600">Update your contact information securely</p>
      </div>
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card admin-card">
            <div className="card-body">
                {/* Progress Indicator */}
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="text-center">
                      <div className={`rounded-circle d-inline-flex align-items-center justify-content-center ${step >= 1 ? 'bg-primary text-white' : 'bg-secondary text-white'}`} style={{ width: '40px', height: '40px' }}>
                        1
                      </div>
                      <div className="small mt-2">
                        <span className={step >= 1 ? 'text-primary' : 'text-muted'}>Enter New Phone</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className={`rounded-circle d-inline-flex align-items-center justify-content-center ${step >= 2 ? 'bg-primary text-white' : 'bg-secondary text-white'}`} style={{ width: '40px', height: '40px' }}>
                        2
                      </div>
                      <div className="small mt-2">
                        <span className={step >= 2 ? 'text-primary' : 'text-muted'}>Verify Code</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className={`rounded-circle d-inline-flex align-items-center justify-content-center ${step >= 3 ? 'bg-primary text-white' : 'bg-secondary text-white'}`} style={{ width: '40px', height: '40px' }}>
                        3
                      </div>
                      <div className="small mt-2">
                        <span className={step >= 3 ? 'text-primary' : 'text-muted'}>Complete</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 1: Enter New Phone Number */}
                {step === 1 && (
                  <>
                    <div className="text-center mb-4">
                      <div className="badge bg-primary p-3 fs-4 mb-3">📱</div>
                      <h2 className="card-title">Update Phone Number</h2>
                      <p className="text-muted">Enter your new phone number to update your account</p>
                    </div>

                    <div className="alert alert-secondary mb-4">
                      <strong>Current Phone Number:</strong> {currentPhone}
                    </div>

                    <form onSubmit={handlePhoneSubmit}>
                      <div className="mb-3">
                        <label htmlFor="newPhone" className="form-label">New Phone Number</label>
                        <div className="input-group">
                          <span className="input-group-text">+1</span>
                          <input
                            type="tel"
                            id="newPhone"
                            name="newPhone"
                            required
                            maxLength={14}
                            className="form-control admin-form-control"
                            placeholder="(555) 123-4567"
                            value={newPhone}
                            onChange={(e) => setNewPhone(formatPhoneNumber(e.target.value))}
                          />
                        </div>
                        <small className="text-muted">Enter US phone number format</small>
                      </div>

                      <div className="alert alert-info mb-4">
                        <h6 className="alert-heading">Important:</h6>
                        <ul className="mb-0">
                          <li>A verification code will be sent to your new phone number</li>
                          <li>Your current phone number will remain active until verification is complete</li>
                          <li>This change will be logged for security purposes</li>
                        </ul>
                      </div>

                      <div className="d-flex gap-2">
                        <Link
                          to="/dashboard"
                          className="btn btn-secondary flex-fill"
                        >
                          Cancel
                        </Link>
                        <button
                          type="submit"
                          disabled={isSubmitting || !newPhone}
                          className="btn admin-btn-primary flex-fill"
                        >
                          {isSubmitting ? 'Sending Code...' : 'Send Verification Code'}
                        </button>
                      </div>
                    </form>
                  </>
                )}

                {/* Step 2: Verify Code */}
                {step === 2 && (
                  <>
                    <div className="text-center mb-4">
                      <div className="badge bg-primary p-3 fs-4 mb-3">📱</div>
                      <h2 className="card-title">Verify Your Phone Number</h2>
                      <p className="text-muted">Enter the 6-digit verification code sent to {newPhone}</p>
                    </div>

                    <form onSubmit={handleVerificationSubmit}>
                      <div className="mb-3">
                        <label htmlFor="verificationCode" className="form-label">Verification Code</label>
                        <input
                          type="text"
                          id="verificationCode"
                          name="verificationCode"
                          required
                          maxLength={6}
                          pattern="[0-9]{6}"
                          className="form-control admin-form-control text-center fs-4"
                          placeholder="000000"
                          value={verificationCode}
                          onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                        />
                        <small className="text-muted">Enter the 6-digit code from your SMS</small>
                      </div>

                      <div className="text-center mb-4">
                        <button
                          type="button"
                          className="btn btn-link text-primary"
                          onClick={() => {
                            alert(`Verification code resent to ${newPhone}`);
                          }}
                        >
                          Resend Code
                        </button>
                      </div>

                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          onClick={handleReset}
                          className="btn btn-secondary flex-fill"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting || verificationCode.length !== 6}
                          className="btn admin-btn-primary flex-fill"
                        >
                          {isSubmitting ? 'Verifying...' : 'Verify Code'}
                        </button>
                      </div>
                    </form>
                  </>
                )}

                {/* Step 3: Success */}
                {step === 3 && (
                  <div className="text-center">
                    <div className="text-success mb-4">
                      <div className="badge bg-success p-4 fs-1 mb-3">✓</div>
                      <h2 className="card-title text-success">Phone Number Updated Successfully!</h2>
                      <p className="text-muted">Your phone number has been updated to {newPhone}</p>
                    </div>

                    <div className="alert alert-success mb-4">
                      <h6 className="alert-heading">Confirmation Details:</h6>
                      <div className="text-start">
                        <p><strong>Old Phone:</strong> {currentPhone}</p>
                        <p><strong>New Phone:</strong> {newPhone}</p>
                        <p><strong>Updated:</strong> {new Date().toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="d-grid gap-2">
                      <Link
                        to="/dashboard"
                        className="btn admin-btn-primary"
                      >
                        Return to Dashboard
                      </Link>
                      <button
                        onClick={handleReset}
                        className="btn btn-outline-secondary"
                      >
                        Update Another Number
                      </button>
                    </div>
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangePhoneNumber;
