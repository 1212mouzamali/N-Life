import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const AqTopicCompo = () => {
  const [comment, setComment] = useState('');
  const [aqtImages, setAqtImages] = useState([]);
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { questionId } = useParams();




  useEffect(() => {
    const fetchAqtImages = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/aqt`);
        const sortedImages = response.data.images.sort((a, b) => a.position - b.position);
        setAqtImages(sortedImages);
      } catch (err) {
        console.error('Error fetching aqt images:', err);
      }
    };

    fetchAqtImages();
  }, []);

  // Fetch question details
  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/questions/${questionId}`);
        if (!response.ok) {
          throw new Error('Failed to fetch question');
        }
        const data = await response.json();
        setQuestion(data);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchQuestion();
  }, [questionId]);

  const handleAction = async (actionType) => {
    // Check authentication
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login');
      return;
    }

    const fullName = `${user.firstName} ${user.lastName}`;

    try {
      const endpoint = actionType === 'comment'
        ? `${process.env.REACT_APP_API_BASE_URL}/api/questions/${questionId}/comment`
        : `${process.env.REACT_APP_API_BASE_URL}/api/questions/${questionId}/like`;

      const body = actionType === 'comment'
        ? { text: comment, author: fullName }
        : { author: fullName };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (response.ok) {
        // Refresh question data
        const updatedQuestion = await response.json();
        setQuestion(updatedQuestion);

        // Clear comment input after successful submission
        if (actionType === 'comment') setComment('');
      } else {
        console.error('Action failed:', await response.text());
      }
    } catch (error) {
      console.error('Network error:', error);
    }
  };

  if (loading) {
    return <div className="text-center py-5">Loading question...</div>;
  }

  if (error) {
    return <div className="alert alert-danger text-center">Error: {error}</div>;
  }

  if (!question) {
    return <div className="text-center py-5">Question not found</div>;
  }

  return (
    <div>
      <div className="container-fluid w-fluid  my-32 rounded border px-32">
        <div className="row my-18">
          {[0].map((position) => {
            const image = aqtImages.find(img => img.position === position);
            return (
              <div className="col-lg-12  rounded-10 " key={position}>
                {image ? (
                  <img
                    src={`${process.env.REACT_APP_API_BASE_URL}${image.imageUrl}`}
                    alt={`Banner 2 - Position ${position}`}
                    className='img-fluid rounded-10'
                    style={{ width: '100%', maxHeight: '80px' }} // Adjust 150px as needed
                  />
                ) : (
                  <div className='abovedeal-gray'></div>
                )}
              </div>
            );
          })}
        </div>
        <div className="row py-8 ">
          {/* <div className="col-3 aq-circle rounded-pill"></div> */}
          <div className="col-9 ">
            <p className='color-bl fs-20 Popins-600'>By {question.name}</p>
            <div className='d-flex flex-wrap '>
              <p className=' rounded color-bl bg-gray px-6 me-8 mt-3'>
                {new Date(question.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
              <p className=' rounded color-bl bg-gray px-6 mx-8 mt-3'>
                Comment ({question.comments?.length || 0})
              </p>
              <p className=' rounded color-bl bg-gray px-6 mt-3'>
                Like ({question.likes?.length || 0})
              </p>
            </div>
          </div>
        </div>
        <hr />
        <div className="row ">
          <div className="col-12">
            <p className='color-blue pt-5'>{question.category}</p>
            <p className='fs-20 color-bl Popins-600 my-8'>{question.question}</p>

            {question.answered && question.reply && (
              <div>
                <p className='color-bl'>{question.reply}</p>
              </div>
            )}

            <div className="row">
              <div className="col-lg-6  mx-auto">
                {question.comments && question.comments.length > 0 && (
                  <div className="mt-5">
                   
                    {question.comments.map((comment, index) => (
                      <div key={index} className=" mb-2">
                        <div className="card-body">
                          <p className="card-title fs-20 color-bl Popins-600">Commented by {comment.author}</p>
                          <p className="card-text">{comment.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              handleAction('comment');
            }}>
              <hr />
              <div className="row my-32">
                <div className="col-lg-8  mt-5">
                  <div className="form-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Type your comment here"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="col-lg-2  mt-5">
                  <button
                    type="submit"
                    className="btn bg-color-blue w-100 py-10"
                  >
                    Post a comment
                  </button>
                </div>
                <div className="col-lg-2 mt-5">
                  <button
                    type="button"
                    className="btn bg-color-blue py-10 w-100"
                    onClick={() => handleAction('like')}
                  >
                    Like
                  </button>
                </div>
              </div>
            </form>


   
          </div>
        </div>
      </div>
    </div>
  )
}

export default AqTopicCompo;