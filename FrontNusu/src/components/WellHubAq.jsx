import React, { useState, useEffect } from 'react';
import './Wellness.css';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { useNavigate } from 'react-router-dom';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

const WellHubAq = () => {
  const [show, setShow] = useState(false);
  const [category, setCategory] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [key, setKey] = useState('home');

  // Fetch questions from backend
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/questions`);
        if (!response.ok) {
          throw new Error('Failed to fetch questions');
        }
        const data = await response.json();
        setQuestions(data);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const handleClose = () => {
    setShow(false);
    setCategory('');
    setQuestionText('');
  };

  const handleShow = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.email) {
      setShow(true);
    } else {
      navigate('/login');
    }
  };

  const handleSubmit = async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login');
      return;
    }

    const questionData = {
      name: `${user.firstName} ${user.lastName}`,
      email: user.email,
      phone: user.phone || '',
      category,
      question: questionText,
      createdAt: new Date().toISOString()
    };

    try {
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/questions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(questionData),
      });

      if (response.ok) {
        // Add new question to local state
        const newQuestion = await response.json();
        setQuestions([newQuestion, ...questions]);
        handleClose();
      } else {
        console.error('Failed to submit question');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // Function to truncate text to 3 lines
  const truncateText = (text, maxLines = 3) => {
    if (!text) return '';
    const lines = text.split('\n');
    return lines.length > maxLines
      ? lines.slice(0, maxLines).join('\n') + '...'
      : text;
  };

  // Function to format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Handle question item click
  // Change this in WellHubAq.jsx
  const handleQuestionClick = (questionId) => {
    navigate(`/aqtopic/${questionId}`);
  };
  // Categories for tabs
  const categories = [
    { key: 'home', title: 'Recent' },
    { key: 'mostpopular', title: 'Most Popular' },
    { key: 'Sport Nutrition', title: 'Sport Nutrition' },
    { key: 'Vitamins & Minerals', title: 'Vitamins & Minerals' },
    { key: 'Organic', title: 'Organic' },
    { key: 'Body Care', title: 'Body Care' },
    { key: 'Beauty Care', title: 'Beauty Care' },
  ];

  // Filter and sort questions based on active tab
  const getFilteredQuestions = () => {
    if (key === 'home') {
      // Recent - sort by date descending
      return [...questions].sort((a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
      );
    } else if (key === 'mostpopular') {
      // Most popular - sort by likes (placeholder)
      return [...questions].sort((a, b) =>
        (b.likes || 0) - (a.likes || 0)
      );
    } else {
      // Category filter
      return questions.filter(q => q.category === key)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
  };

  return (
    <div>
      <div className="container">
        <div className="row border rounded py-13">
          <div className="col-lg-8">
            <input
              type="email"
              placeholder='Search your question'
              className="form-control well-aq py-13"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
            />
          </div>
          <div className="col-lg-1 d-flex align-items-center justify-content-center">
            <span className='fs-20 popins-500 color-bl'>Or</span>
          </div>
          <div className="col-lg-3">
            <button
              className='btn bg-color-blue w-100 fs-20 Popins-500 py-13'
              onClick={handleShow}
            >
              Ask a question
            </button>

            <Modal show={show} onHide={handleClose}>
              <Modal.Header closeButton>
                <Modal.Title className='color-bl'>Please Feel Free to Ask</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Form>
                  <Form.Select
                    aria-label="Default select example"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  >
                    <option value="">Select a category</option>
                    <option value="Sport Nutrition">Sport Nutrition</option>
                    <option value="Vitamins & Minerals">Vitamins & Minerals</option>
                    <option value="Organic">Organic</option>
                    <option value="Body Care">Body Care</option>
                    <option value="Beauty Care">Beauty Care</option>
                  </Form.Select>
                  <Form.Group className="my-8" controlId="questionTextArea">
                    <Form.Label>Write Your Question here!</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={questionText}
                      onChange={(e) => setQuestionText(e.target.value)}
                      required
                    />
                  </Form.Group>
                </Form>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                  Close
                </Button>
                <Button variant="primary" onClick={handleSubmit}>
                  Send Question
                </Button>
              </Modal.Footer>
            </Modal>
          </div>
        </div>

        <div className="row border rounded py-13 mt-4 answers ">
          <Tabs
            id="questions-tabs"
            activeKey={key}
            onSelect={(k) => setKey(k)}
            className="mb-3 d-none d-lg-flex"
          >
            {categories.map((cat) => (
              <Tab
                key={cat.key}
                eventKey={cat.key}
                title={cat.title}
              >
                {loading ? (
                  <div className="text-center py-4">
                    <div className="spinner-border" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p>Loading questions...</p>
                  </div>
                ) : error ? (
                  <div className="alert alert-danger text-center">
                    Error loading questions: {error}
                  </div>
                ) : getFilteredQuestions().length === 0 ? (
                  <div className="text-center py-4">
                    <p>No questions found in this category.</p>
                  </div>
                ) : (
                  <div className="question-list">
                    {getFilteredQuestions().map(q => (
                      <div
                        key={q._id}
                        className="mb-4 question-item"
                        onClick={() => handleQuestionClick(q._id)}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className="row">
                        
                          <div className="col-lg-12 px-12">
                            <p className='color-blue pt-5'>{q.category}</p>
                            <p className='fs-20 color-bl Popins-600 my-8'>
                              {q.question}
                            </p>
                            {q.answered && q.reply && (
                              <p className='color-bl'>
                                {truncateText(q.reply)}
                              </p>
                            )}
                            <div className='d-flex flex-wrap mt-5 '>
                              <p className='border bg-color-blue text-white px-6 rounded fs-14 Popins-md me-2 mt-5'>
                                By {q.name}
                              </p>
                              <p className='border rounded color-bl bg-gray px-6 rounded fs-14 Popins-md me-2 mt-5'>
                                {formatDate(q.createdAt)}
                              </p>
                              <p className='border rounded color-bl bg-gray px-6 rounded fs-14 Popins-md me-2 mt-5'>
                                Comment ({q.comments?.length || 0})
                              </p>
                              <p className='border rounded color-bl bg-gray px-6 rounded fs-14 Popins-md me-2 mt-5'>
                                Like ({q.likes?.length || 0})
                              </p>
                            </div>
                            <hr />

                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Tab>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default WellHubAq;