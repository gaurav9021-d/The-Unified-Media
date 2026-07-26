import React, { useEffect } from 'react';
import styled from 'styled-components';

const domainProjectsData = {
  "Creative Design": [
    { title: "E-Commerce Website", category: "UI/UX Prototyping", img: "/assets/portfolio_1.png" },
    { title: "Brand Identity Layout", category: "Graphic & Layout Design", img: "/assets/portfolio_2.png" },
    { title: "Art Direction Campaign", category: "Digital Art Direction", img: "/assets/portfolio_3.png" },
    { title: "Ad Creative", category: "Ad Creative Design", img: "/assets/portfolio_4.png" }
  ],
  "Photography": [
    { title: "Sneaker Spotlight", category: "Product Photography", img: "/assets/portfolio_5.png" },
    { title: "CEO Headshots", category: "Corporate Headshots", img: "/assets/portfolio_6.png" },
    { title: "Fashion Retouching", category: "In-Studio Retouching", img: "/assets/portfolio_1.png" }
  ],
  "Video Editing": [
    { title: "Tech Product Launch", category: "Motion Graphics", img: "/assets/portfolio_2.png" },
    { title: "TikTok Ad Campaign", category: "Short-Form Content", img: "/assets/portfolio_3.png" }
  ],
  "Branding": [
    { title: "Startup Logo", category: "Logo Conceptualization", img: "/assets/portfolio_4.png" },
    { title: "Fintech Guideline", category: "Brand Guidelines", img: "/assets/portfolio_5.png" }
  ],
  "Content": [
    { title: "Tech Blog", category: "SEO Copywriting", img: "/assets/portfolio_6.png" },
    { title: "Newsletter Series", category: "Email Marketing", img: "/assets/portfolio_1.png" }
  ],
  "Social Media Management": [
    { title: "Q3 Campaign", category: "Content Calendar", img: "/assets/portfolio_2.png" },
    { title: "Growth Report", category: "Analytics", img: "/assets/portfolio_3.png" }
  ]
};

const DomainProjects = ({ domain, onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [domain]);

  const projects = domainProjectsData[domain] || domainProjectsData["Creative Design"];

  return (
    <Container className="fade-in">
      <Header>
        <BackButton onClick={onBack}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Homepage
        </BackButton>
        <Title>{domain} Projects</Title>
        <Subtitle>Explore our recent work in {domain.toLowerCase()}.</Subtitle>
      </Header>
      
      <Grid>
        {projects.map((project, idx) => (
          <Card key={idx}>
            <ImageContainer>
              <img src={project.img} alt={project.title} />
            </ImageContainer>
            
            <Info>
              <ProjectTitle>{project.title}</ProjectTitle>
              <ProjectCategory>{project.category}</ProjectCategory>
            </Info>
            
            <Overlay>
              <ViewProjectBtn>View Project</ViewProjectBtn>
            </Overlay>
          </Card>
        ))}
      </Grid>
    </Container>
  );
};

// --- STYLED COMPONENTS --- //

const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 120px 30px 100px;
  min-height: 100vh;
  animation: fadeIn 0.4s ease forwards;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const Header = styled.div`
  margin-bottom: 60px;
  text-align: center;
  position: relative;
`;

const BackButton = styled.button`
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  color: #000000;
  border: none;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.7;
  }

  @media (max-width: 768px) {
    position: relative;
    top: auto;
    transform: none;
    margin-bottom: 20px;
    justify-content: center;
    width: 100%;
  }
`;

const Title = styled.h2`
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  font-weight: 800;
  color: #000000;
  letter-spacing: -0.02em;
  margin-bottom: 10px;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: #666;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 30px;
`;

const ImageContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: calc(100% - 90px);
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
  }
`;

const Info = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 90px;
  padding: 1rem 1.25rem;
  text-align: left;
  background: white;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  box-sizing: border-box;
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.9);
  opacity: 0;
  visibility: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.4s ease;
  z-index: 5;
  backdrop-filter: blur(4px);
`;

const ViewProjectBtn = styled.button`
  background-color: transparent;
  color: white;
  border: 1px solid white;
  padding: 0.75rem 2rem;
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transform: translateY(20px);
  transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 100%;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
  }
`;

const Card = styled.div`
  position: relative;
  aspect-ratio: 3 / 4;
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
  overflow: hidden;
  cursor: pointer;
  background-color: #ffffff;
  transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
  }

  &:hover ${ImageContainer} img {
    transform: scale(1.08);
  }

  &:hover ${Overlay} {
    opacity: 1;
    visibility: visible;
  }

  &:hover ${ViewProjectBtn} {
    transform: translateY(0);
  }
`;

const ProjectTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 700;
  color: #000000;
  margin-bottom: 0.25rem;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ProjectCategory = styled.p`
  font-size: 0.75rem;
  font-weight: 700;
  color: #000000;
  opacity: 0.6;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  white-space: nowrap;
`;

export default DomainProjects;
