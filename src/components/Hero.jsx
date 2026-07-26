import styled from 'styled-components';

const Hero = () => {
  return (
    <Section>
      <div className="grid-background" />
      <div className="content-container px-6 md:px-12 max-w-5xl mx-auto pt-32 pb-24 md:pt-48 md:pb-32 flex flex-col items-center text-center relative z-10">
        <div className="space-y-10 reveal-hidden">
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold leading-[1.05] tracking-tight text-primary">
            We Build Brands<br/>
            That Stand Out
          </h1>
          <p className="text-text/70 max-w-2xl mx-auto leading-relaxed text-lg md:text-xl font-medium tracking-wide">
            Design, Video Editing & Social Media Growth tailored explicitly for dominant content pipelines.
          </p>
          <div className="pt-8 flex justify-center">
            <StyledWrapper>
              <a className="fancy" href="#services">
                <span className="top-key" />
                <span className="text">Get Started</span>
                <span className="bottom-key-1" />
                <span className="bottom-key-2" />
              </a>
            </StyledWrapper>
          </div>
        </div>
      </div>
    </Section>
  );
};

// --- STYLED COMPONENTS --- //

const Section = styled.section`
  position: relative;
  width: 100%;
  background-color: #ffffff; /* pure white background */
  
  .grid-background {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 0;
    background-image: linear-gradient(to right, #e2e8f0 1px, transparent 1px),
      linear-gradient(to bottom, #e2e8f0 1px, transparent 1px);
    background-size: 20px 30px;
    -webkit-mask-image: radial-gradient(
      ellipse 70% 60% at 50% 0%,
      #000 60%,
      transparent 100%
    );
    mask-image: radial-gradient(
      ellipse 70% 60% at 50% 0%,
      #000 60%,
      transparent 100%
    );
  }
`;

/* UIVERSE FANCY BUTTON LOGIC */
const StyledWrapper = styled.div`
  .fancy {
   background-color: transparent;
   border: 3px solid #000;
   border-radius: 0;
   box-sizing: border-box;
   color: #fff;
   cursor: pointer;
   display: inline-block;
   font-weight: 800;
   letter-spacing: 0.05em;
   margin: 0;
   outline: none;
   overflow: visible;
   padding: 1.25em 3em;
   position: relative;
   text-align: center;
   text-decoration: none;
   text-transform: none;
   transition: all 0.3s ease-in-out;
   user-select: none;
   font-size: 15px;
  }

  .fancy::before {
   content: " ";
   width: 1.5625rem;
   height: 3px; /* Must match border width */
   background: black;
   top: 50%;
   left: 1.5em;
   position: absolute;
   transform: translateY(-50%);
   transform-origin: center;
   transition: background 0.3s linear, width 0.3s linear;
  }

  .fancy .text {
   font-size: 1.125em;
   line-height: 1.33333em;
   padding-left: 2em;
   display: block;
   text-align: left;
   transition: all 0.3s ease-in-out;
   text-transform: uppercase;
   text-decoration: none;
   color: black;
  }

  /* The keys create the "gap" illusion in the border. 
     They MUST be identical to the parent background color (#fff). 
     Original used #e8e8e8, but we transitioned building pure black/white */
  .fancy .top-key {
   height: 3px;
   width: 1.5625rem;
   top: -3px;
   left: 0.625rem;
   position: absolute;
   background: #ffffff; 
   transition: width 0.5s ease-out, left 0.3s ease-out;
  }

  .fancy .bottom-key-1 {
   height: 3px;
   width: 1.5625rem;
   right: 1.875rem;
   bottom: -3px;
   position: absolute;
   background: #ffffff;
   transition: width 0.5s ease-out, right 0.3s ease-out;
  }

  .fancy .bottom-key-2 {
   height: 3px;
   width: 0.625rem;
   right: 0.625rem;
   bottom: -3px;
   position: absolute;
   background: #ffffff;
   transition: width 0.5s ease-out, right 0.3s ease-out;
  }

  .fancy:hover {
   color: white;
   background: black;
  }

  .fancy:hover::before {
   width: 0.9375rem;
   background: white;
  }

  .fancy:hover .text {
   color: white;
   padding-left: 1.5em;
  }

  .fancy:hover .top-key {
   left: -3px;
   width: 0px;
  }

  .fancy:hover .bottom-key-1,
  .fancy:hover .bottom-key-2 {
   right: 0;
   width: 0;
  }
`;

export default Hero;
