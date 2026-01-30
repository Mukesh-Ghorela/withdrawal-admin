import React, { useState } from 'react';

const SupportTicket = () => {
  const [tickets, setTickets] = useState([
    {
      id: 1,
      subject: 'Withdrawal Issue',
      message: 'My withdrawal of $500 is still pending after 24 hours',
      status: 'open',
      priority: 'high',
      createdAt: '2024-01-15',
      lastReply: '2024-01-15 14:30'
    },
    {
      id: 2,
      subject: 'Account Verification',
      message: 'I need help with account verification process',
      status: 'closed',
      priority: 'medium',
      createdAt: '2024-01-14',
      lastReply: '2024-01-14 10:15'
    },
    {
      id: 3,
      subject: 'Deposit Not Showing',
      message: 'My deposit of $1000 is not reflecting in my wallet',
      status: 'open',
      priority: 'high',
      createdAt: '2024-01-13',
      lastReply: '2024-01-13 16:45'
    }
  ]);

  const [showNewTicketForm, setShowNewTicketForm] = useState(false);
  const [newTicket, setNewTicket] = useState({
    subject: '',
    message: '',
    priority: 'medium'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewTicketChange = (e) => {
    setNewTicket({
      ...newTicket,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmitTicket = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const ticket = {
        id: tickets.length + 1,
        ...newTicket,
        status: 'open',
        createdAt: new Date().toISOString().split('T')[0],
        lastReply: new Date().toLocaleString()
      };
      setTickets([ticket, ...tickets]);
      setNewTicket({ subject: '', message: '', priority: 'medium' });
      setShowNewTicketForm(false);
      setIsSubmitting(false);
      alert('Support ticket created successfully!');
    }, 1000);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'open':
        return 'status-open';
      case 'closed':
        return 'status-closed';
      case 'pending':
        return 'bg-warning text-dark';
      default:
        return 'bg-secondary';
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'priority-medium';
      case 'low':
        return 'priority-low';
      default:
        return 'bg-secondary';
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Support Tickets</h2>
        <p className="text-gray-600">Manage and track your support requests</p>
      </div>
        <div className="row">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h2 className="mb-1">Your Support Tickets</h2>
                <p className="text-muted">Manage and track your support requests</p>
              </div>
              <button
                onClick={() => setShowNewTicketForm(true)}
                className="btn admin-btn-primary"
              >
                + New Ticket
              </button>
            </div>

            <div className="row mb-4">
              <div className="col-md-4 mb-3">
                <div className="card admin-card">
                  <div className="card-body">
                    <div className="d-flex align-items-center">
                      <div className="badge bg-success p-3 fs-4 me-3">🎫</div>
                      <div>
                        <h6 className="text-muted mb-0">Open Tickets</h6>
                        <h4 className="mb-0">{tickets.filter(t => t.status === 'open').length}</h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="card admin-card">
                  <div className="card-body">
                    <div className="d-flex align-items-center">
                      <div className="badge bg-secondary p-3 fs-4 me-3">💬</div>
                      <div>
                        <h6 className="text-muted mb-0">Closed Tickets</h6>
                        <h4 className="mb-0">{tickets.filter(t => t.status === 'closed').length}</h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div className="card admin-card">
                  <div className="card-body">
                    <div className="d-flex align-items-center">
                      <div className="badge bg-danger p-3 fs-4 me-3">🎫</div>
                      <div>
                        <h6 className="text-muted mb-0">High Priority</h6>
                        <h4 className="mb-0">{tickets.filter(t => t.priority === 'high').length}</h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {showNewTicketForm && (
              <div className="card admin-card mb-4">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="card-title mb-0">Create New Support Ticket</h5>
                    <button
                      onClick={() => setShowNewTicketForm(false)}
                      className="btn-close"
                    />
                  </div>

                  <form onSubmit={handleSubmitTicket}>
                    <div className="mb-3">
                      <label htmlFor="subject" className="form-label">Subject</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        required
                        className="form-control admin-form-control"
                        placeholder="Brief description of your issue"
                        value={newTicket.subject}
                        onChange={handleNewTicketChange}
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="priority" className="form-label">Priority</label>
                      <select
                        id="priority"
                        name="priority"
                        className="form-select admin-form-control"
                        value={newTicket.priority}
                        onChange={handleNewTicketChange}
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>

                    <div className="mb-3">
                      <label htmlFor="message" className="form-label">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        className="form-control admin-form-control"
                        placeholder="Describe your issue in detail"
                        value={newTicket.message}
                        onChange={handleNewTicketChange}
                      />
                    </div>

                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        onClick={() => setShowNewTicketForm(false)}
                        className="btn btn-secondary flex-fill"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn admin-btn-primary flex-fill"
                      >
                        {isSubmitting ? 'Creating...' : 'Create Ticket'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            <div className="card admin-card">
              <div className="card-header">
                <h5 className="card-title mb-0">All Tickets</h5>
              </div>
              <div className="card-body p-0">
                {tickets.map((ticket) => (
                  <div key={ticket.id} className="border-bottom p-3">
                    <div className="d-flex justify-content-between align-items-start">
                      <div className="flex-grow-1">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <h6 className="mb-0">{ticket.subject}</h6>
                          <span className={`badge ${getStatusClass(ticket.status)}`}>
                            {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                          </span>
                          <span className={`badge ${getPriorityClass(ticket.priority)}`}>
                            {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)} Priority
                          </span>
                        </div>
                        <p className="text-muted mb-2">{ticket.message}</p>
                        <div className="d-flex gap-3 text-muted small">
                          <span>Ticket #{ticket.id}</span>
                          <span>Created: {ticket.createdAt}</span>
                          <span>Last reply: {ticket.lastReply}</span>
                        </div>
                      </div>
                      <button className="btn btn-sm btn-outline-primary">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
    </div>
  );
};

export default SupportTicket;
