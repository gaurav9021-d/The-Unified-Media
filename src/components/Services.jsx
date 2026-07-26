import styled from 'styled-components';

const categories = [
  {
    title: "Creative Design",
    items: [
      "Graphic & Layout Design",
      "Digital Art Direction",
      "UI/UX Prototyping",
      "Ad Creative Design"
    ]
  },
  {
    title: "Photography",
    items: [
      "Product Spotlight Photography",
      "Corporate Headshots",
      "In-Studio Retouching",
      "Dynamic Color Grading"
    ]
  },
  {
    title: "Video Editing",
    items: [
      "High-Retention Editing",
      "Motion Graphics & VFX",
      "Short-Form Content",
      "Sound Design & Mixing"
    ]
  },
  {
    title: "Branding",
    items: [
      "Logo Conceptualization",
      "Visual Identity Systems",
      "Brand Guidelines",
      "Typography Sourcing"
    ]
  },
  {
    title: "Content",
    items: [
      "SEO Copywriting",
      "Engagement Scripts",
      "Blog & Article Creation",
      "Email Marketing Copy"
    ]
  },
  {
    title: "Social Media Management",
    items: [
      "Content Calendar Planning",
      "Community Outreach",
      "Performance Analytics",
      "Trend Capitalization"
    ]
  }
];

const Services = ({ onSelectDomain }) => {
  return (
    <Section id="services" className="bg-background reveal-hidden">
      <Container>
        <Header>
          <Title>Refined Offerings.</Title>
          <Subtitle>
            A high-end brutalist approach to creative services. We handle the pipeline, you handle the growth.
          </Subtitle>
        </Header>
        
        <Grid>
          {categories.map((cat, idx) => (
            <StyledWrapper key={idx}>
              <div className="card">
                <span className="card__title">{cat.title}</span>
                
                <ul className="card__content">
                  {cat.items.map((item, idy) => (
                    <li key={idy}>▸ {item}</li>
                  ))}
                </ul>
                
                <div className="card__form">
                  <button className="card__button" onClick={() => onSelectDomain(cat.title)}>View Projects</button>
                </div>
              </div>
            </StyledWrapper>
          ))}
        </Grid>
      </Container>
    </Section>
  );
};

// --- STYLED COMPONENTS --- //

const Section = styled.section`
  padding: 100px 0;
  border-top: 2px solid #00000020;
  border-bottom: 2px solid #00000020;
`;

const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 30px;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 80px;
`;

const Title = styled.h2`
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  font-weight: 800;
  color: #000000;
  margin-bottom: 20px;
  letter-spacing: -0.02em;
`;

const Subtitle = styled.p`
  font-size: 1.125rem;
  color: #00000090;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 40px;
  justify-items: center;
`;

/* BRUTALIST CSS DROPPED BY USER (ADAPTED FOR RESPONSIVE CARDS) */
const StyledWrapper = styled.div`
  width: 100%;
  
  .card {
    width: 100%;
    height: 100%;
    padding: 30px;
    background: #ffffff;
    border: 4px solid #000000;
    box-shadow: 12px 12px 0 #000000;
    transition: transform 0.3s, box-shadow 0.3s;
    display: flex;
    flex-direction: column;
  }

  .card:hover {
    transform: translate(-5px, -5px);
    box-shadow: 17px 17px 0 #000000;
  }

  .card__title {
    font-size: 26px;
    font-weight: 900;
    color: #000000;
    text-transform: uppercase;
    margin-bottom: 25px;
    display: inline-block;
    position: relative;
    overflow: hidden;
    padding-bottom: 5px;
    width: max-content;
    max-width: 100%;
  }

  .card__title::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background-color: #000000;
    transform: translateX(-101%);
    transition: transform 0.3s;
  }

  .card:hover .card__title::after {
    transform: translateX(0);
  }

  .card__content {
    font-size: 16px;
    line-height: 1.6;
    color: #000000;
    margin-bottom: 30px;
    font-weight: 600;
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
    flex: 1;
  }

  .card__content li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
  }

  .card__form {
    display: flex;
    flex-direction: column;
    gap: 15px;
    margin-top: auto;
  }

  .card__button {
    border: 3px solid #000000;
    background: #000000;
    color: #ffffff;
    padding: 12px;
    font-size: 18px;
    font-weight: bold;
    text-transform: uppercase;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: transform 0.3s;
    width: 100%;
  }

  .card__button::before {
    content: "View Projects";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: #5ad641;
    color: #000000;
    display: flex;
    align-items: center;
    justify-content: center;
    transform: translateY(100%);
    transition: transform 0.3s;
  }

  .card__button:hover::before {
    transform: translateY(0);
  }

  .card__button:active {
    transform: scale(0.95);
  }
`;

export default Services;
