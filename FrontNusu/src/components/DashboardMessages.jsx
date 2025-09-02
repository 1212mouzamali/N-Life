import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DashboardMessages = () => {
  const [messages, setMessages] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch messages from the backend
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/messages`);
        setMessages(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching messages:', error);
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  // Delete a message
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await axios.delete(`${process.env.REACT_APP_API_BASE_URL}/api/messages/${id}`);
        // Remove the deleted message from state
        setMessages(messages.filter(message => message._id !== id));
      } catch (error) {
        console.error('Error deleting message:', error);
      }
    }
  };

  // Filter messages based on search term
  const filteredMessages = messages.filter(message =>
    message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div>Loading messages...</div>;
  }

  return (
    <div>
      <div className="container-fluid">
        <div className="row border bg-white mb-32">
          {/* Admin header */}
        </div>

        <div className="row">
          <h3>All Messages</h3>
          <div className="col-12 rounded shadow-lg">
            <div className='container my-13'>
              <div className="row">
                <div className="col-4">
                  <div className='position-relative'>
                    <input
                      type='text'
                      className='form-control py-8 px-20'
                      placeholder='Search here...'
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button
                      className='w-48 h-48 rounded-circle flex-center text-xl text-white position-absolute top-50 translate-middle-y inset-inline-end-0 me-8'
                    >
                      <i className='ph ph-magnifying-glass text-dark' />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <table className="table table-striped table-borderless order-by-city-table-style"
              style={{ '--bs-table-striped-bg': 'rgba(35, 119, 252, 0.1)' }}
            >
              <thead>
                <tr>
                  <th scope="col">Message</th>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Subject</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody className='table-body'>
                {filteredMessages.length > 0 ? (
                  filteredMessages.map((message) => (
                    <tr key={message._id} className='rounded'>
                      <td style={{ whiteSpace: 'normal', wordBreak: 'break-word', maxWidth: '300px' }}>
                        {message.message}
                      </td>

                      <td>{message.name}</td>
                      <td>{message.email}</td>
                      <td>{message.subject}</td>
                      <td>
                        <button
                          className='delete'
                          onClick={() => handleDelete(message._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center">No messages found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="row mt-32 border py-13 bg-white">
          <p className='order-footer text-center'>Copyright © 2025 NutritionLife.com. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardMessages;