import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const TeamSection = styled.section`
  background-color: #ffffff;
  padding: 8rem 2rem;
  color: #000000;
  text-align: center;
  position: relative;
`;

const IntroText = styled.h2`
  font-size: 2.25rem;
  font-weight: 700;
  max-width: 800px;
  margin: 0 auto 5rem;
  line-height: 1.4;
  letter-spacing: -0.02em;

  @media (max-width: 768px) {
    font-size: 1.75rem;
    margin-bottom: 3rem;
  }
`;

const CarouselContainer = styled.div`
  width: 100%;
  height: 600px; /* enough height for 3D rotation */
  position: relative;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  margin: 0 auto;

  .inner {
    --w: 210px;
    --h: 310px;
    --translateZ: 320px;
    --rotateX: -4deg;
    --perspective: 1200px;
    position: absolute;
    width: var(--w);
    height: var(--h);
    top: 15%;
    left: calc(50% - (var(--w) / 2));
    z-index: 2;
    transform-style: preserve-3d;
    transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
  }
`;

const Controls = styled.div`
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: space-between;
  transform: translateY(-50%);
  padding: 0 2rem;
  z-index: 20;
  pointer-events: none;

  @media (max-width: 768px) {
    padding: 0 0.5rem;
  }
`;

const Card = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
  /* Default state for background cards */
  opacity: 0.4;
  transform: rotateY(calc((360deg / var(--quantity)) * var(--index))) translateZ(calc(var(--translateZ) - 20px)) scale(0.85);
  transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.6s ease, opacity 0.6s ease, filter 0.6s ease;
  cursor: default;
  border: 1px solid rgba(31, 61, 43, 0.1);
  filter: grayscale(40%);
  pointer-events: none;
  backface-visibility: hidden; /* Fixes 3D bleeding backwards */

  /* Active center card state */
  &.active {
    opacity: 1;
    transform: rotateY(calc((360deg / var(--quantity)) * var(--index))) translateZ(calc(var(--translateZ) + 40px)) scale(1.05);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    filter: grayscale(0%);
    pointer-events: auto; /* Active card is interactive */
    z-index: 10;
  }

  &.active:hover {
    box-shadow: 0 25px 45px rgba(0, 0, 0, 0.2);
  }

  &.active:hover .overlay {
    opacity: 1;
    visibility: visible;
  }

  .overlay {
    pointer-events: none;
  }

  &.active .overlay {
    pointer-events: auto;
  }
`;

const ImageContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: calc(100% - 85px); /* Unbreakable: Top portion for Image */
  overflow: hidden;
  background-color: #f0f0f0;
  border-radius: 12px 12px 0 0; /* Add top radius */
`;

const Image = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 10%;
  transition: transform 0.6s cubic-bezier(0.215, 0.61, 0.355, 1);
`;

const Info = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 85px; /* Unbreakable: Bottom 85px for Info */
  padding: 0.5rem 1rem;
  text-align: left;
  background: white;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  box-sizing: border-box; 
  border-radius: 0 0 12px 12px; /* Fix bottom corners leaking out */
`;

const Name = styled.h3`
  font-size: 1rem;
  font-weight: 800;
  margin-bottom: 0.15rem;
  color: #000000;
  letter-spacing: -0.02em;
  white-space: nowrap; 
`;

const Role = styled.p`
  font-size: 0.65rem;
  color: #000000;
  opacity: 0.65;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  white-space: nowrap;
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.95); /* Pure black for new monochrome theme */
  color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 1.5rem;
  opacity: 0;
  visibility: hidden;
  transition: all 0.4s ease;
  z-index: 10;
  backdrop-filter: blur(4px);
  box-sizing: border-box;
  border-radius: 12px; /* Add radius here so hover doesn't break rounded edges */
`;

const Description = styled.p`
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-weight: 400;
  text-align: left;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -0.85rem;
    left: 0;
    width: 2.5rem;
    height: 1.5px;
    background: rgba(245, 241, 232, 0.4);
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  align-items: flex-start;
  font-size: 0.85rem;
  width: 100%;
  margin-top: 0.5rem;

  div {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    opacity: 0.8;
    transition: opacity 0.2s, transform 0.2s;
    cursor: pointer;

    &:hover {
      opacity: 1;
      transform: translateX(4px);
    }
  }
  
  svg {
    width: 1.1rem;
    height: 1.1rem;
    fill: currentColor;
    flex-shrink: 0;
  }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 1.25rem;
  
  svg {
    width: 1.25rem;
    height: 1.25rem;
    fill: currentColor;
    cursor: pointer;
    transition: opacity 0.2s ease, transform 0.2s ease;
    
    &:hover {
      opacity: 0.8;
      transform: translateY(-2px);
    }
  }
`;

const ButtonContainer = styled.div`
  margin-top: 5rem;
  display: flex;
  justify-content: center;
`;

const JoinButton = styled.button`
  background-color: transparent;
  color: #000000;
  border: 1px solid #000000;
  padding: 1rem 2.5rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 4px;
  cursor: pointer;
  transform: skewX(-6deg); /* Reduced skew */
  transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  position: relative;
  overflow: hidden;
  z-index: 1;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: #000000;
    z-index: -1;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  }

  &:hover {
    color: #ffffff;
    border-color: transparent;
    box-shadow: 0 8px 20px rgba(31, 61, 43, 0.15);
  }

  &:hover::before {
    transform: scaleX(1);
  }
  
  /* Un-skew text */
  span {
    display: inline-block;
    transform: skewX(6deg);
    letter-spacing: 0.05em;
  }
`;

const teamMembers = [
  { name: 'Arundhati Shinde', role: 'Director of Operations', desc: 'Oversees organizational planning, operational execution, and cross-functional coordination to ensure seamless workflow.', img: 'women/32.jpg', instagram: '@arundhati_ops', phone: '+1 (555) 123-4567', linkedin: 'in/arundhatishinde' },
  { name: 'Sakshant Waghmare', role: 'Director of Digital Media', desc: 'Manages digital platforms, social media presence, online campaigns, and audience engagement strategies.', img: 'men/44.jpg', instagram: '@sakshant_digital', phone: '+1 (555) 234-5678', linkedin: 'in/sakshantwaghmare' },
  { name: 'Samiksha Bansod', role: 'Director of Content Strategy', desc: 'Develops content strategies, oversees editorial planning, and ensures consistent brand messaging across all platforms.', img: 'women/55.jpg', instagram: '@samiksha_content', phone: '+1 (555) 345-6789', linkedin: 'in/samikshabansod' },
  { name: 'Aarya Khetan', role: 'Director of Public Relations & Partnerships', desc: 'Builds strategic partnerships, manages public relations, and strengthens stakeholder and media relationships.', img: 'women/60.jpg', instagram: '@aarya_pr', phone: '+1 (555) 456-7890', linkedin: 'in/aaryakhetan' },
  { name: 'Gaurav Dhage', role: 'Director of Design & Technology', desc: 'Leads visual design, branding, and technology initiatives to enhance creative and digital experiences.', img: 'men/67.jpg', instagram: '@gaurav_design', phone: '+1 (555) 567-8901', linkedin: 'in/gauravdhage' },
  { name: 'Gokul Pawar', role: 'Director of Marketing & Media Production', desc: 'Directs marketing campaigns and supervises multimedia production, including photography, videography, and promotional content.', img: 'men/75.jpg', instagram: '@gokul_media', phone: '+1 (555) 678-9012', linkedin: 'in/gokulpawar' },
  { name: 'Adhishri Kadu', role: 'Director of Growth & Community Engagement', desc: 'Drives organizational growth through community outreach, engagement initiatives, and strategic collaborations.', img: 'women/82.jpg', instagram: '@adhishri_growth', phone: '+1 (555) 789-0123', linkedin: 'in/adhishrikadu' },
  { name: 'Riaansh Nawale', role: 'Director of Coordination & Support', desc: 'Facilitates administrative coordination, internal communication, and operational support to ensure efficient organizational functioning.', img: 'men/90.jpg', instagram: '@riaansh_coord', phone: '+1 (555) 890-1234', linkedin: 'in/riaanshnawale' },
];

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M20 22.621l-3.521-6.792c-.008.004-1.974.97-2.064 1.011-2.24 1.086-6.799-7.82-4.609-8.994l2.083-1.022-3.409-6.824-2.148 1.053c-1.267.621-3.1 3.518-2.64 6.711.233 1.621 1.096 3.864 3.125 6.845 2.14 3.14 4.545 4.88 6.467 5.518 2.656.883 5.46-.226 6.577-1.441l2.139-1.065z"/>
  </svg>
);

const TooltipButton = ({ isLeft, onClick }) => {
  return (
    <div className="group relative flex justify-center items-center text-zinc-600 text-sm font-bold" style={{ pointerEvents: 'auto' }}>
      <div className="absolute opacity-0 group-hover:opacity-100 group-hover:-translate-y-[150%] -translate-y-[300%] duration-500 group-hover:delay-200 skew-y-[10deg] group-hover:skew-y-0 shadow-md">
        <div className="bg-[#ffffff] text-[#000000] border border-[#000000]/10 flex items-center gap-1 p-2 py-1.5 rounded-md whitespace-nowrap">
          <span>{isLeft ? 'Previous' : 'Next'}</span>
        </div>
        <div className="shadow-md bg-[#ffffff] absolute bottom-0 translate-y-1/2 left-1/2 -translate-x-1/2 rotate-45 p-1 w-3 h-3" />
        <div className="rounded-md bg-white group-hover:opacity-0 group-hover:scale-[115%] group-hover:delay-500 duration-500 w-full h-full absolute top-0 left-0">
          <div className="border-b border-r border-[#000000]/10 bg-white absolute bottom-0 translate-y-1/2 left-1/2 -translate-x-1/2 rotate-45 w-3 h-3 p-1" />
        </div>
      </div>
      <div onClick={onClick} className="shadow-lg flex items-center group-hover:gap-2 bg-gradient-to-br from-[#000000] to-[#222222] p-3 rounded-full cursor-pointer duration-300">
        {isLeft ? (
          <svg fill="none" viewBox="0 0 24 24" height="20px" width="20px" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        ) : (
          <svg fill="none" viewBox="0 0 24 24" height="20px" width="20px" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        )}
        <span className="text-[0px] group-hover:text-sm duration-300 text-[#ffffff]" style={{ paddingRight: '4px' }}>
          {isLeft ? 'Prev' : 'Next'}
        </span>
      </div>
    </div>
  );
};

const Team = () => {
  const [rotation, setRotation] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handlePrev = () => setRotation(r => r + 45); // 360 / 8 cards = 45 degrees
  const handleNext = () => setRotation(r => r - 45);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setRotation(r => r + 45); // Move visually from Left to Right
    }, 2000); // Automatically move every 2 seconds
    return () => clearInterval(interval);
  }, [isHovered]);
  return (
    <TeamSection id="team" className="reveal-hidden">
      <IntroText>
        We are Unified Media, a creative agency helping brands grow through design, video editing, and storytelling.
      </IntroText>
      
      <CarouselContainer 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Controls>
          <TooltipButton isLeft={true} onClick={handlePrev} />
          <TooltipButton isLeft={false} onClick={handleNext} />
        </Controls>
        <div 
          className="inner" 
          style={{ 
            '--quantity': 8, 
            transform: `perspective(1200px) rotateX(-10deg) rotateY(${rotation}deg)` 
          }}
        >
          {teamMembers.map((member, index) => {
            const normalizedRotation = rotation % 360;
            const positiveRotation = normalizedRotation <= 0 ? Math.abs(normalizedRotation) : 360 - normalizedRotation;
            const activeIndex = Math.round(positiveRotation / 45) % 8;
            const isActive = index === activeIndex;

            return (
              <Card 
                key={index} 
                className={`team-card reveal-hidden delay-100 ${isActive ? 'active' : ''}`} 
                style={{ '--index': index }}
              >
                <ImageContainer>
                  <Image src={`https://randomuser.me/api/portraits/${member.img}`} alt={member.name} />
                </ImageContainer>
                <Info>
                  <Name>{member.name}</Name>
                  <Role>{member.role}</Role>
                </Info>
                <Overlay className="overlay">
                  <Description>{member.desc}</Description>
                  <ContactInfo>
                    <div>
                      <InstagramIcon />
                      <span>{member.instagram}</span>
                    </div>
                    <div>
                      <PhoneIcon />
                      <span>{member.phone}</span>
                    </div>
                    <div>
                      <LinkedInIcon />
                      <span>{member.linkedin}</span>
                    </div>
                  </ContactInfo>
                </Overlay>
              </Card>
            );
          })}
        </div>
      </CarouselContainer>

      <ButtonContainer className="reveal-hidden delay-200">
        <JoinButton>
          <span>Join Our Team</span>
        </JoinButton>
      </ButtonContainer>
    </TeamSection>
  );
};

export default Team;
