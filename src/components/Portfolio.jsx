import styled from 'styled-components';

const projects = [
  { 
    title: "Poster Design", 
    category: "Print & Digial Media", 
    img: "/assets/portfolio_1.png" 
  },
  { 
    title: "Logo Design", 
    category: "Brand Identity", 
    img: "/assets/portfolio_2.png" 
  },
  { 
    title: "Thumbnail", 
    category: "YouTube Optimization", 
    img: "/assets/portfolio_3.png" 
  },
  { 
    title: "Video Editing", 
    category: "Content Production", 
    img: "/assets/portfolio_4.png" 
  },
  { 
    title: "Social Media Post", 
    category: "Engagement Campaign", 
    img: "/assets/portfolio_5.png" 
  },
  { 
    title: "Branding", 
    category: "Visual Identity System", 
    img: "/assets/portfolio_6.png" 
  },
];

const Portfolio = () => {
  return (
    <Section id="portfolio">
      <Container>
        <Header>
          <Title>Selected Projects.</Title>
        </Header>
        
        <Grid>
          {projects.map((project, idx) => (
            <Card key={idx} className={`delay-${(idx % 3 + 1) * 100}`}>
              <ImageWrapper>
                <img 
                  src={project.img} 
                  alt={project.title} 
                />
              </ImageWrapper>
              
              <Overlay>
                <OverlayContent>
                  <ProjectTitle>{project.title}</ProjectTitle>
                  <ProjectCategory>{project.category}</ProjectCategory>
                </OverlayContent>
              </Overlay>
            </Card>
          ))}
        </Grid>
        
        <Footer>
          <Button>View All Projects</Button>
        </Footer>
      </Container>
    </Section>
  );
};

// --- STYLED COMPONENTS --- //

const Section = styled.section`
  padding: 100px 0;
  background-color: #ffffff;
`;

const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 30px;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 70px;
`;

const Title = styled.h2`
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  font-weight: 800;
  color: #000000;
  letter-spacing: -0.02em;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 30px;
`;

const OverlayContent = styled.div`
  background: white;
  padding: 24px;
  border-radius: 8px;
  border: 2px solid #000000;
  width: calc(100% - 40px);
  margin-bottom: 20px;
  transform: translateY(20px);
  opacity: 0;
  transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background-color: rgba(31, 61, 43, 0.4);
  opacity: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  transition: opacity 0.4s ease;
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
  aspect-ratio: 1;
  border-radius: 12px;
  border: 2px solid #000000;
  box-shadow: 4px 4px 0px rgba(31, 61, 43, 0.15); /* Soft Brutalism Shadow */
  overflow: hidden;
  cursor: pointer;
  background-color: #00000010;
  transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);

  &:hover {
    transform: translateY(-6px);
    box-shadow: 10px 10px 0px rgba(31, 61, 43, 0.1);
  }

  &:hover ${ImageWrapper} img {
    transform: scale(1.08); /* Hover zoom effect */
  }

  &:hover ${Overlay} {
    opacity: 1;
  }

  &:hover ${OverlayContent} {
    opacity: 1;
    transform: translateY(0);
  }
`;

const ProjectTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 800;
  color: #000000;
  margin-bottom: 4px;
`;

const ProjectCategory = styled.p`
  font-size: 0.85rem;
  font-weight: 600;
  color: #000000a0;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const Footer = styled.div`
  margin-top: 60px;
  text-align: center;
`;

const Button = styled.button`
  background: transparent;
  color: #000000;
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 16px 40px;
  border: 2px solid #000000;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);

  &:hover {
    background: #000000;
    color: white;
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(31, 61, 43, 0.2);
  }

  &:active {
    transform: translateY(0);
  }
`;

export default Portfolio;
