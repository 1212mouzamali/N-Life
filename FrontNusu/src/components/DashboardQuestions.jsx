import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

const DashboarQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch questions from backend
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/questions`);
        setQuestions(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching questions:', error);
        setLoading(false);
      }
    };
    
    fetchQuestions();
  }, []);

  // Handle question deletion
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      try {
        await axios.delete(`${process.env.REACT_APP_API_BASE_URL}/api/questions/${id}`);
        setQuestions(questions.filter(q => q._id !== id));
      } catch (error) {
        console.error('Error deleting question:', error);
      }
    }
  };

  // Handle reply submission
  const handleReplySubmit = async () => {
    if (!replyText.trim() || !selectedQuestion) return;
    
    try {
      const response = await axios.put(
       `${process.env.REACT_APP_API_BASE_URL}/api/questions/${selectedQuestion._id}/reply`, 
        { reply: replyText }
      );
      
      // Update local state
      setQuestions(questions.map(q => 
        q._id === selectedQuestion._id ? response.data : q
      ));
      
      setShowReplyModal(false);
      setReplyText('');
    } catch (error) {
      console.error('Error submitting reply:', error);
    }
  };

  // Filter questions based on search term
  const filteredQuestions = questions.filter(q => 
    q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="text-center py-5">Loading questions...</div>;
  }

  return (
    <div>
      <div className="container-fluid">
        <div className="row border bg-white mb-32">
          {/* Admin header */}
        </div>
        
        <div className="row">
          <h3>All Questions</h3>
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
                  <th scope="col">Question</th>
                  <th scope="col">Category</th>
                  <th scope="col">Name</th>
                  <th scope="col">Status</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody className='table-body'>
                {filteredQuestions.length > 0 ? (
                  filteredQuestions.map((q) => (
                    <tr key={q._id} className='rounded'>
                      <td>{q.question.substring(0, 50)}{q.question.length > 50 ? '...' : ''}</td>
                      <td>{q.category}</td>
                      <td>{q.name}</td>
                      <td>
                        {q.answered ? (
                          <span className="answered">Answered</span>
                        ) : (
                          <span className="pending-reply">Pending</span>
                        )}
                      </td>
                      <td>
                        <button 
                          className='view'
                          onClick={() => {
                            setSelectedQuestion(q);
                            setShowViewModal(true);
                          }}
                        >
                          View
                        </button>
                        <button 
                          className='delete mx-5'
                          onClick={() => handleDelete(q._id)}
                        >
                          Delete
                        </button>
                        <button 
                          className='reply'
                          onClick={() => {
                            setSelectedQuestion(q);
                            setReplyText(q.reply || '');
                            setShowReplyModal(true);
                          }}
                        >
                          {q.answered ? 'Edit Reply' : 'Reply'}
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-4">
                      No questions found
                    </td>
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
      
      {/* View Question Modal */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Question Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedQuestion && (
            <div>
              <p><strong>Name:</strong> {selectedQuestion.name}</p>
              <p><strong>Email:</strong> {selectedQuestion.email}</p>
              <p><strong>Phone:</strong> {selectedQuestion.phone || 'N/A'}</p>
              <p><strong>Category:</strong> {selectedQuestion.category}</p>
              <p><strong>Question:</strong></p>
              <p>{selectedQuestion.question}</p>
              
              {selectedQuestion.answered && (
                <>
                  <p><strong>Reply:</strong></p>
                  <p>{selectedQuestion.reply}</p>
                </>
              )}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button className='view' onClick={() => setShowViewModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      
      {/* Reply Modal */}
      <Modal show={showReplyModal} onHide={() => setShowReplyModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Reply to Question</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="replyTextArea">
              <Form.Label>Your Reply</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={4} 
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowReplyModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleReplySubmit}>
            Send Reply
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default DashboarQuestions;