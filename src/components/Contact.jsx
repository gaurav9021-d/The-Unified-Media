import { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import styled from 'styled-components';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    setSuccessMsg(false);

    try {
      await addDoc(collection(db, "contacts"), {
        ...formData,
        timestamp: new Date()
      });
      
      setSuccessMsg(true);
      setFormData({ name: '', email: '', message: '' }); 
    } catch (error) {
      console.error("Error adding document: ", error);
      setErrorMsg('Failed to send message. Please ensure Firebase is correctly configured with your API keys.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#ffffff] py-24 md:py-32 border-t-2 border-black">
      <div className="px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
        
        {/* Contact Info (Left Side) */}
        <div className="space-y-8 flex flex-col justify-center reveal-hidden">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-black leading-tight">
            Let's build<br/>something bold.
          </h2>
          <p className="text-black text-lg font-medium leading-relaxed max-w-md">
            Whether you need a complete rebrand or ongoing scalable systems, our command line is open. 
          </p>
          
          <div className="pt-8 space-y-6">
            <a href="mailto:theunifiedmedia08@gmail.com" className="flex items-center gap-4 text-black hover:opacity-70 transition-opacity group">
              <div className="w-12 h-12 border-2 border-black flex items-center justify-center group-hover:bg-black transition-colors">
                <svg className="group-hover:stroke-white transition-colors" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <span className="font-bold text-lg break-all">theunifiedmedia08@gmail.com</span>
            </a>
            
            <a href="#" className="flex items-center gap-4 text-black hover:opacity-70 transition-opacity group">
              <div className="w-12 h-12 border-2 border-black flex items-center justify-center group-hover:bg-black transition-colors">
                <svg className="group-hover:stroke-white transition-colors" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
              <span className="font-bold text-lg">@unifiedmedia</span>
            </a>
          </div>
        </div>
        
        {/* Brutalist Contact Form (Right Side) */}
        <div className="relative reveal-hidden delay-200 w-full max-w-lg mx-auto lg:ml-auto lg:mr-0">
          <StyledWrapper>
            <div className="brutalist-card">
              <div className="brutalist-card__header">
                <div className="brutalist-card__icon">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </div>
                <div className="brutalist-card__alert">INITIATE</div>
              </div>
              <div className="brutalist-card__message">
                Ready to execute? Transmit your project parameters directly into our pipeline below.
              </div>
              
              <form onSubmit={handleSubmit}>
                <div className="input-group">
                  <label htmlFor="name">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                    placeholder="Name" 
                  />
                </div>
                
                <div className="input-group">
                  <label htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                    placeholder="Email Address" 
                  />
                </div>
                
                <div className="input-group">
                  <label htmlFor="message">Message</label>
                  <textarea 
                    id="message" 
                    rows="4" 
                    value={formData.message}
                    onChange={handleChange}
                    required 
                    placeholder="Tell us about your project..." 
                  ></textarea>
                </div>

                {successMsg && (
                  <div className="brutalist-card__message" style={{color: '#28963c', borderBottomColor: '#28963c'}}>
                    TRANSMISSION SUCCESSFUL.
                  </div>
                )}
                
                {errorMsg && (
                  <div className="brutalist-card__message" style={{color: '#ff0000', borderBottomColor: '#ff0000'}}>
                    ERROR: {errorMsg}
                  </div>
                )}

                <div className="brutalist-card__actions">
                  <button type="submit" disabled={isSubmitting} className="brutalist-card__button brutalist-card__button--read cursor-pointer w-full">
                    {isSubmitting ? 'TRANSMITTING...' : 'SEND MESSAGE'}
                  </button>
                </div>
              </form>
            </div>
          </StyledWrapper>
        </div>
        
      </div>
    </section>
  );
};

// --- STYLED COMPONENTS --- //

const StyledWrapper = styled.div`
  width: 100%;

  .brutalist-card {
    width: 100%;
    border: 4px solid #000;
    background-color: #fff;
    padding: 2rem;
    box-shadow: 12px 12px 0 #000;
  }

  .brutalist-card__header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;
    border-bottom: 3px solid #000;
    padding-bottom: 1rem;
  }

  .brutalist-card__icon {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #000;
    padding: 0.5rem;
  }

  .brutalist-card__icon svg {
    height: 1.75rem;
    width: 1.75rem;
    fill: #fff;
  }

  .brutalist-card__alert {
    font-weight: 900;
    color: #000;
    font-size: 1.75rem;
    text-transform: uppercase;
    letter-spacing: -0.02em;
  }

  .brutalist-card__message {
    margin-top: 1rem;
    color: #000;
    font-size: 1rem;
    line-height: 1.5;
    border-bottom: 3px solid #000;
    padding-bottom: 1rem;
    font-weight: 700;
  }

  /* Form Styling matching the Brutalist identity */
  form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    margin-top: 1.5rem;
  }

  .input-group label {
    font-weight: 900;
    color: #000;
    font-size: 1rem;
    text-transform: uppercase;
    display: block;
    margin-bottom: 0.5rem;
    letter-spacing: 0.05em;
  }

  .input-group input, 
  .input-group textarea {
    width: 100%;
    border: 3px solid #000;
    padding: 1rem;
    font-size: 1rem;
    font-family: inherit;
    font-weight: 600;
    transition: all 0.2s ease;
    box-shadow: 5px 5px 0 #000;
    outline: none;
    box-sizing: border-box;
    background: #fff;
    color: #000;
    resize: none;
  }

  .input-group input::placeholder, 
  .input-group textarea::placeholder {
    color: #00000060;
    font-weight: 600;
  }

  .input-group input:focus, 
  .input-group textarea:focus {
    transform: translate(-3px, -3px);
    box-shadow: 8px 8px 0 #000;
    background: #f9f9f9;
  }

  .brutalist-card__actions {
    margin-top: 0.5rem;
  }

  .brutalist-card__button {
    display: block;
    width: 100%;
    padding: 1rem;
    text-align: center;
    font-size: 1.125rem;
    font-weight: 800;
    text-transform: uppercase;
    border: 3px solid #000;
    background-color: #fff;
    color: #000;
    position: relative;
    transition: all 0.2s ease;
    box-shadow: 6px 6px 0 #000;
    overflow: hidden;
    text-decoration: none;
  }

  .brutalist-card__button--read {
    background-color: #000;
    color: #fff;
  }

  .brutalist-card__button::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      120deg,
      transparent,
      rgba(255, 255, 255, 0.3),
      transparent
    );
    transition: all 0.6s;
  }

  .brutalist-card__button:hover::before {
    left: 100%;
  }

  .brutalist-card__button:hover {
    transform: translate(-2px, -2px);
    box-shadow: 8px 8px 0 #000;
  }

  .brutalist-card__button--read:hover {
    background-color: #000;
    border-color: #000;
    color: #fff;
  }

  .brutalist-card__button:active {
    transform: translate(5px, 5px);
    box-shadow: none;
  }
  
  .brutalist-card__button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
    box-shadow: 6px 6px 0 #000;
  }
`;

export default Contact;
