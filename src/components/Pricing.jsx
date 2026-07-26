import React from 'react';
import styled from 'styled-components';

const Pricing = () => {
  const tiers = [
    {
      name: 'Silver',
      price: '₹5,999',
      period: '2 Months + 7 Days Free',
      desc: 'Essential Instagram management for growing brands.',
      features: [
        '2 Posts Every Week',
        'Story Every Alternate Day',
        '1 Simple Reel Every Week',
        'Caption Writing',
        'Hashtag Research',
        'Basic Profile Management',
        'Reel Content Ideas',
        'Monthly Insights'
      ],
      isPopular: false,
      buttonText: 'Get Started'
    },
    {
      name: 'Gold',
      price: '₹9,999',
      period: '2 Months + 7 Days Free',
      desc: 'Comprehensive Instagram management for scaling businesses.',
      features: [
        '2 Posts Every Week',
        'Daily Stories',
        '1 Reel Every Week',
        'Professional Captions',
        'Hashtag Research',
        'Profile Optimization',
        'Reel Content Writing',
        'Auto Reply Setup',
        'Monthly Analytics Report',
        'Festival Posts'
      ],
      isPopular: true,
      buttonText: 'Scale Now'
    },
    {
      name: 'Platinum',
      price: '₹14,999',
      period: '2 Months + 11 Days Free',
      desc: 'Premium Instagram management with complete brand takeover.',
      features: [
        '3 Premium Posts Every Week',
        'Daily Stories',
        '2 Professionally Edited Reels Every Week',
        'LinkedIn & Instagram Posting',
        '2 Paid Ad Campaigns Every 15 Days',
        'Hashtag Research',
        'SEO-Friendly Captions',
        'Reel Script Writing',
        'Festival Creatives',
        'Business Card Design',
        'Auto Reply Setup',
        'DM & Comment Management',
        'Monthly Performance Report',
        'Growth Strategy Consultation',
        'Profile Optimization',
        'Highlight Covers',
        'Content Calendar'
      ],
      isPopular: false,
      buttonText: 'Contact Us'
    }
  ];

  return (
    <Section id="pricing" className="reveal-hidden">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <Header>
          <Title>Simple, transparent pricing</Title>
          <Subtitle>Choose the tier that accelerates your brand's growth.</Subtitle>
        </Header>

        <Grid>
          {tiers.map((tier, index) => (
            <PricingCard key={index} $isPopular={tier.isPopular} className="fade-in delay-100">
              {tier.isPopular && <PopularBadge>Most Popular</PopularBadge>}
              
              <CardTop>
                <TierName>{tier.name}</TierName>
                <TierDesc>{tier.desc}</TierDesc>
                <PriceWrapper>
                  <Price>{tier.price}</Price>
                  <Period>{tier.period}</Period>
                </PriceWrapper>
              </CardTop>

              <FeaturesList>
                {tier.features.map((feature, i) => (
                  <FeatureItem key={i} $isPopular={tier.isPopular}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{feature}</span>
                  </FeatureItem>
                ))}
              </FeaturesList>

              <ButtonWrapper>
                <ActionBtn $isPopular={tier.isPopular}>{tier.buttonText}</ActionBtn>
              </ButtonWrapper>
            </PricingCard>
          ))}
        </Grid>
      </div>
    </Section>
  );
};

// --- STYLED COMPONENTS --- //

const Section = styled.section`
  background-color: #ffffff;
  padding: 8rem 0;
  position: relative;
`;

const Header = styled.div`
  text-align: center;
  max-width: 800px;
  margin: 0 auto 5rem;
`;

const Title = styled.h2`
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  color: #000000;
  letter-spacing: -0.03em;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: #000000;
  opacity: 0.7;
  font-weight: 500;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 2rem;
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    align-items: center; /* Aligns middle elevated card nicely */
  }
`;

const PricingCard = styled.div`
  background-color: ${props => props.$isPopular ? '#000000' : '#ffffff'};
  color: ${props => props.$isPopular ? '#ffffff' : '#000000'};
  border: 3px solid #000000;
  border-radius: 12px;
  padding: 3rem 2rem;
  position: relative;
  display: flex;
  flex-direction: column;
  transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  transform: ${props => props.$isPopular ? 'scale(1.05)' : 'scale(1)'};
  z-index: ${props => props.$isPopular ? '5' : '1'};
  
  box-shadow: ${props => props.$isPopular 
    ? '0 25px 50px rgba(0, 0, 0, 0.25)' 
    : '8px 8px 0px rgba(0, 0, 0, 1)'};

  &:hover {
    transform: ${props => props.$isPopular ? 'scale(1.05) translateY(-8px)' : 'scale(1) translateY(-8px)'};
    box-shadow: ${props => props.$isPopular 
      ? '0 30px 60px rgba(0, 0, 0, 0.3)' 
      : '12px 12px 0px rgba(0, 0, 0, 1)'};
  }
`;

const PopularBadge = styled.div`
  position: absolute;
  top: -16px;
  left: 50%;
  transform: translateX(-50%);
  background-color: #ffffff;
  color: #000000;
  border: 2px solid #000000;
  padding: 0.5rem 1.5rem;
  font-size: 0.85rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  border-radius: 30px;
  white-space: nowrap;
`;

const CardTop = styled.div`
  border-bottom: 2px solid ${props => props.color === '#ffffff' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'};
  padding-bottom: 2rem;
  margin-bottom: 2rem;
`;

const TierName = styled.h3`
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const TierDesc = styled.p`
  font-size: 0.95rem;
  opacity: 0.8;
  line-height: 1.5;
  margin-bottom: 1.5rem;
  min-height: 44px;
`;

const PriceWrapper = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
`;

const Price = styled.span`
  font-size: 3.5rem;
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1;
`;

const Period = styled.span`
  font-size: 1rem;
  font-weight: 600;
  opacity: 0.6;
  text-transform: uppercase;
`;

const FeaturesList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  flex-grow: 1;
  margin-bottom: 2.5rem;
`;

const FeatureItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.4;

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    margin-top: 2px;
    color: ${props => props.$isPopular ? '#ffffff' : '#000000'};
  }
`;

const ButtonWrapper = styled.div`
  margin-top: auto;
`;

const ActionBtn = styled.button`
  width: 100%;
  padding: 1.25rem;
  font-size: 1rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  background-color: ${props => props.$isPopular ? '#ffffff' : 'transparent'};
  color: ${props => props.$isPopular ? '#000000' : '#000000'};
  border: 3px solid ${props => props.$isPopular ? '#ffffff' : '#000000'};

  &:hover {
    background-color: ${props => props.$isPopular ? 'transparent' : '#000000'};
    color: ${props => props.$isPopular ? '#ffffff' : '#ffffff'};
  }
`;

export default Pricing;
