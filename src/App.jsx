import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';

const customStyles = {
  root: {
    '--beige-light': '#F0EDE0',
    '--beige-main': '#E0DCCF',
    '--beige-dark': '#C4C0B3',
    '--beige-shadow': '#A09C8F',
    '--screen-black': '#222529',
    '--screen-glow': '#3E434C',
    '--crt-green': '#33ff00',
    '--accent-blue': '#2B6CB0',
    '--accent-orange': '#C05621',
    '--ink-black': '#0f0f0f',
  },
  body: {
    backgroundColor: '#f4f1e6',
    fontFamily: "'EB Garamond', serif",
    color: '#0f0f0f',
    height: '100vh',
    width: '100vw',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainContainer: {
    position: 'relative',
    width: '100%',
    maxWidth: '1400px',
    height: '100vh',
    display: 'grid',
    gridTemplateColumns: '1fr 1.2fr',
    alignItems: 'center',
    padding: '4rem',
  },
  contentCol: {
    paddingRight: '2rem',
    zIndex: 10,
    paddingLeft: '4rem',
  },
  productCol: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    perspective: '2000px',
    height: '100%',
    position: 'relative',
  },
  h1: {
    fontSize: '5rem',
    lineHeight: 0.85,
    margin: '0 0 2rem 0',
    letterSpacing: '-2px',
    fontWeight: 500,
  },
  h1Italic: {
    display: 'block',
    fontStyle: 'italic',
    fontFamily: "'EB Garamond', serif",
    whiteSpace: 'nowrap',
    marginLeft: '-4px',
  },
  lead: {
    fontSize: '1.5rem',
    lineHeight: 1.2,
    marginBottom: '2rem',
    maxWidth: '480px',
    fontFamily: "'EB Garamond', serif",
    letterSpacing: '-0.5px',
    color: '#444',
  },
  ctaGroup: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  },
  btn: {
    display: 'inline-block',
    background: '#0f0f0f',
    color: '#f4f1e6',
    padding: '1rem 2rem',
    fontSize: '1.25rem',
    textDecoration: 'none',
    borderRadius: '8px',
    fontFamily: "'EB Garamond', serif",
    border: '2px solid #0f0f0f',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  btnHover: {
    background: 'transparent',
    color: '#0f0f0f',
  },
  priceTag: {
    fontFamily: "'Courier New', monospace",
    fontSize: '1.2rem',
    fontWeight: 'bold',
  },
  btnSecondary: {
    display: 'inline-block',
    background: 'transparent',
    color: '#0f0f0f',
    padding: '1rem 2rem',
    fontSize: '1.25rem',
    textDecoration: 'none',
    borderRadius: '8px',
    fontFamily: "'EB Garamond', serif",
    border: '2px solid #0f0f0f',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  specsGrid: {
    marginTop: '4rem',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '2rem',
    maxWidth: '400px',
  },
  specItemH4: {
    margin: 0,
    textTransform: 'uppercase',
    letterSpacing: '1px',
    fontSize: '0.8rem',
  },
  specItemP: {
    margin: '0.5rem 0 0 0',
    fontFamily: "'Courier New', monospace",
  },
  scene: {
    position: 'relative',
    transformStyle: 'preserve-3d',
    transform: 'rotateY(-15deg) rotateX(5deg)',
    transition: 'transform 0.5s ease-out',
  },
  sceneHover: {
    transform: 'rotateY(-5deg) rotateX(2deg)',
  },
  computerUnit: {
    position: 'relative',
    width: '360px',
    height: '440px',
    transformStyle: 'preserve-3d',
  },
  face: {
    position: 'absolute',
    background: '#E0DCCF',
    border: '1px solid rgba(0,0,0,0.05)',
  },
  front: {
    width: '360px',
    height: '440px',
    transform: 'translateZ(100px)',
    background: 'linear-gradient(135deg, #F0EDE0 0%, #E0DCCF 100%)',
    boxShadow: 'inset 2px 2px 5px rgba(255,255,255,0.8), inset -5px -5px 15px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    paddingTop: '40px',
  },
  back: {
    width: '360px',
    height: '440px',
    transform: 'translateZ(-100px) rotateY(180deg)',
    background: '#C4C0B3',
  },
  left: {
    width: '200px',
    height: '440px',
    transform: 'rotateY(-90deg) translateZ(100px)',
    background: '#E0DCCF',
    boxShadow: 'inset 10px 0 20px rgba(0,0,0,0.05)',
  },
  right: {
    width: '200px',
    height: '440px',
    transform: 'rotateY(90deg) translateZ(260px)',
    background: '#C4C0B3',
    boxShadow: 'inset 10px 0 20px rgba(0,0,0,0.1)',
  },
  top: {
    width: '360px',
    height: '200px',
    transform: 'rotateX(90deg) translateZ(100px)',
    background: '#F0EDE0',
  },
  bottom: {
    width: '360px',
    height: '200px',
    transform: 'rotateX(-90deg) translateZ(340px)',
    background: '#A09C8F',
    boxShadow: '0 50px 80px rgba(0,0,0,0.3)',
  },
  screenInset: {
    width: '280px',
    height: '220px',
    background: '#D1CEC7',
    borderRadius: '16px',
    boxShadow: 'inset 2px 2px 8px rgba(0,0,0,0.2), inset -2px -2px 8px rgba(255,255,255,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '30px',
    position: 'relative',
  },
  crt: {
    width: '260px',
    height: '200px',
    background: '#222529',
    borderRadius: '40% 40% 40% 40% / 10% 10% 10% 10%',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: 'inset 0 0 20px rgba(0,0,0,1)',
  },
  crtGlow: {
    position: 'absolute',
    top: '10px',
    left: '10px',
    right: '10px',
    bottom: '10px',
    background: 'transparent',
    borderRadius: '12px',
    zIndex: 2,
    color: '#fff',
    fontFamily: "'VT323', monospace",
    padding: '15px',
    fontSize: '14px',
    textShadow: '0 0 2px rgba(255,255,255,0.5)',
  },
  floppySlot: {
    width: '140px',
    height: '12px',
    background: '#333',
    borderRadius: '6px',
    boxShadow: 'inset 2px 2px 5px rgba(0,0,0,0.5)',
    marginLeft: '100px',
    position: 'relative',
  },
  logoBadge: {
    position: 'absolute',
    bottom: '30px',
    left: '30px',
    width: '20px',
    height: '26px',
    borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
    background: 'linear-gradient(180deg, #63B548 0%, #63B548 16.6%, #F6C829 16.6%, #F6C829 33.3%, #E57D25 33.3%, #E57D25 50%, #D83335 50%, #D83335 66.6%, #9C4595 66.6%, #9C4595 83.3%, #468CCF 83.3%, #468CCF 100%)',
    boxShadow: 'inset 1px 1px 2px rgba(0,0,0,0.2)',
  },
  stickerBall: {
    position: 'absolute',
    zIndex: 5,
    boxShadow: '1px 1px 3px rgba(0,0,0,0.3)',
    width: '40px',
    height: '40px',
    background: 'linear-gradient(135deg, #FFD700 0%, #B8860B 100%)',
    borderRadius: '50%',
    bottom: '88px',
    left: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'rgba(0,0,0,0.4)',
    fontSize: '20px',
    fontWeight: 'bold',
    transform: 'translateZ(101px) rotate(-10deg)',
    border: '2px solid rgba(255,255,255,0.3)',
  },
  stickerStar: {
    position: 'absolute',
    zIndex: 5,
    boxShadow: '1px 1px 2px rgba(0,0,0,0.2)',
    width: '45px',
    height: '45px',
    background: '#1a1a1a',
    borderRadius: '6px',
    bottom: '98px',
    left: '52px',
    transform: 'translateZ(102px) rotate(15deg)',
    border: '2px solid #333',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4px',
    overflow: 'hidden',
  },
  stickerChart: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  chartLine: {
    width: '100%',
    height: '15px',
    stroke: '#33ff00',
    strokeWidth: '2px',
    fill: 'none',
  },
  stickerText: {
    position: 'absolute',
    zIndex: 5,
    boxShadow: '1px 1px 1px rgba(0,0,0,0.3)',
    width: '60px',
    height: '30px',
    background: '#8B0000',
    color: '#F0E68C',
    fontFamily: "'Courier New', courier, monospace",
    fontSize: '6px',
    lineHeight: 1.3,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    fontWeight: 'bold',
    letterSpacing: '0.5px',
    bottom: '64px',
    left: '100px',
    transform: 'translateZ(101px) rotate(-2deg)',
    border: '1px solid rgba(255,255,255,0.2)',
  },
  grill: {
    position: 'absolute',
    bottom: '25px',
    right: '25px',
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '2px',
    width: '30px',
    height: '20px',
  },
  vent: {
    background: '#333',
    borderRadius: '1px',
    boxShadow: 'inset 1px 1px 1px rgba(0,0,0,0.5)',
  },
  keyboardAssembly: {
    position: 'absolute',
    width: '360px',
    height: '140px',
    bottom: '-118px',
    transformStyle: 'preserve-3d',
    transformOrigin: 'top center',
    transform: 'translateZ(164px) rotateX(66deg)',
  },
  kbBase: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    background: '#E0DCCF',
    boxShadow: 'inset 1px 1px 2px rgba(255,255,255,0.5), inset -5px -5px 15px rgba(0,0,0,0.1)',
    transform: 'translateZ(9px)',
    overflow: 'hidden',
  },
  kbFront: {
    position: 'absolute',
    left: 0,
    width: '100%',
    height: '18px',
    bottom: 0,
    background: 'linear-gradient(180deg, #cdc9bb 0%, #b5b1a3 100%)',
    transformOrigin: 'bottom center',
    transform: 'translateZ(9px) rotateX(90deg)',
  },
  kbBack: {
    position: 'absolute',
    left: 0,
    width: '100%',
    height: '18px',
    top: 0,
    background: 'linear-gradient(180deg, #e5e1d4 0%, #c9c5b8 100%)',
    transformOrigin: 'top center',
    transform: 'translateZ(9px) rotateX(-90deg)',
  },
  kbLeft: {
    position: 'absolute',
    top: 0,
    width: '18px',
    height: '100%',
    background: 'linear-gradient(180deg, #d1cdbf 0%, #b7b3a6 100%)',
    left: 0,
    transformOrigin: 'left center',
    transform: 'translateZ(9px) rotateY(90deg)',
  },
  kbRight: {
    position: 'absolute',
    top: 0,
    width: '18px',
    height: '100%',
    background: 'linear-gradient(180deg, #d1cdbf 0%, #b7b3a6 100%)',
    right: 0,
    transformOrigin: 'right center',
    transform: 'translateZ(9px) rotateY(-90deg)',
  },
  keysGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(12, 1fr)',
    gap: '6px',
    padding: '15px',
    transform: 'translateZ(8px)',
    transformStyle: 'preserve-3d',
  },
  crtUi: {
    display: 'flex',
    height: '100%',
  },
  sidebar: {
    width: '30%',
    borderRight: '1px solid rgba(255,255,255,0.2)',
    padding: '10px',
    fontSize: '10px',
    color: '#ccc',
  },
  mainArea: {
    flex: 1,
    padding: '10px',
    display: 'flex',
    flexDirection: 'column',
  },
  window: {
    background: '#fff',
    color: '#000',
    borderRadius: '2px',
    padding: '5px',
    marginTop: '10px',
    boxShadow: '2px 2px 0 rgba(0,0,0,0.5)',
    fontFamily: "'VT323', monospace",
    fontSize: '10px',
  },
  windowHeader: {
    borderBottom: '1px dotted #000',
    marginBottom: '5px',
    fontWeight: 'bold',
    display: 'flex',
    justifyContent: 'space-between',
  },
  iconList: {},
  iconListItem: {
    marginBottom: '6px',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  iconCircle: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#555',
  },
  iconCircleBlue: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#468CCF',
  },
  iconCircleGreen: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#33ff00',
  },
  typingContainer: {
    fontFamily: "'VT323', monospace",
    fontSize: '12px',
    lineHeight: 1.2,
    color: '#333',
  },
  cursor: {
    display: 'inline-block',
    width: '8px',
    height: '15px',
    background: '#fff',
    verticalAlign: 'middle',
  },
  loginPage: {
    width: '100vw',
    height: '100vh',
    backgroundColor: '#f4f1e6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1rem',
  },
  loginCard: {
    width: '100%',
    maxWidth: '440px',
    background: '#fff',
    borderRadius: '12px',
    padding: '3rem 2.5rem',
    boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  loginTitle: {
    fontFamily: "'EB Garamond', serif",
    fontSize: '2.5rem',
    marginBottom: '0.5rem',
    color: '#0f0f0f',
  },
  loginSubtitle: {
    fontSize: '1rem',
    color: '#666',
    marginBottom: '2rem',
    textAlign: 'center',
  },
  googleButton: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
    padding: '0.8rem',
    border: '1px solid #ddd',
    borderRadius: '8px',
    background: '#fff',
    color: '#3c4043',
    fontSize: '1rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
    marginBottom: '1.5rem',
  },
  divider: {
    width: '100%',
    height: '1px',
    background: '#eee',
    margin: '1.5rem 0',
    position: 'relative',
  },
  dividerText: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    background: '#fff',
    padding: '0 0.75rem',
    fontSize: '0.8rem',
    color: '#999',
  },
  form: {
    width: '100%',
  },
  input: {
    width: '100%',
    padding: '0.9rem 1rem',
    fontSize: '1rem',
    border: '1px solid #ddd',
    borderRadius: '8px',
    marginBottom: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  submitBtn: {
    width: '100%',
    background: '#0f0f0f',
    color: '#f4f1e6',
    padding: '1rem',
    fontSize: '1.1rem',
    border: 'none',
    borderRadius: '8px',
    fontFamily: "'EB Garamond', serif",
    cursor: 'pointer',
    marginTop: '0.5rem',
  },
  signUpPrompt: {
    marginTop: '1.5rem',
    fontSize: '0.9rem',
    color: '#666',
  },
  signUpLink: {
    color: '#0f0f0f',
    fontWeight: 'bold',
    textDecoration: 'none',
    marginLeft: '0.3rem',
  },
  guestLink: {
    marginTop: '1rem',
    fontSize: '0.9rem',
    color: '#2B6CB0',
    textDecoration: 'none',
    fontWeight: '500',
  },
  loginFooter: {
    marginTop: '3rem',
    display: 'flex',
    gap: '1.5rem',
    fontSize: '0.8rem',
    color: '#999',
  },
  footerLink: {
    color: 'inherit',
    textDecoration: 'none',
    cursor: 'pointer',
  },
  backLink: {
    marginTop: '2rem',
    fontSize: '0.9rem',
    color: '#666',
    textDecoration: 'none',
    cursor: 'pointer',
  },
  learnPage: {
    width: '100vw',
    minHeight: '100vh',
    backgroundColor: '#f4f1e6',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '2rem',
    overflowY: 'auto',
  },
  learnHeader: {
    width: '100%',
    maxWidth: '1200px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: '3rem',
    borderBottom: '2px solid #0f0f0f',
    paddingBottom: '0.5rem',
  },
  learnTitle: {
    fontFamily: "'EB Garamond', serif",
    fontSize: '2.5rem',
    margin: 0,
    fontWeight: 500,
  },
  sectionContainer: {
    width: '100%',
    maxWidth: '1200px',
    marginBottom: '4rem',
  },
  sectionHeader: {
    fontFamily: "'EB Garamond', serif",
    fontSize: '2rem',
    margin: '0 0 1.5rem 0',
    fontWeight: 500,
    borderBottom: '1px solid #0f0f0f',
    display: 'inline-block',
    paddingBottom: '0.25rem',
  },
  learnGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1.5rem',
    width: '100%',
  },
  moduleCard: {
    background: '#fff',
    border: '1px solid #0f0f0f',
    borderRadius: '8px',
    padding: '2rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '200px',
    textDecoration: 'none',
    color: 'inherit',
    textAlign: 'center',
  },
  moduleCardHover: {
    transform: 'translateY(-3px)',
    boxShadow: '4px 4px 0 #0f0f0f',
    backgroundColor: '#faf9f6',
  },
  moduleTitle: {
    fontFamily: "'EB Garamond', serif",
    fontSize: '1.75rem',
    margin: 0,
    lineHeight: 1.2,
  },
  dashboardPage: {
    width: '100vw',
    minHeight: '100vh',
    backgroundColor: '#f4f1e6',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '2rem',
    overflowY: 'auto',
  },
  dashboardHeader: {
    width: '100%',
    maxWidth: '1200px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: '2rem',
    borderBottom: '2px solid #0f0f0f',
    paddingBottom: '0.5rem',
  },
  dashboardTitle: {
    fontFamily: "'EB Garamond', serif",
    fontSize: '2.5rem',
    margin: 0,
    fontWeight: 500,
  },
  dashboardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1.5rem',
    width: '100%',
    maxWidth: '1200px',
    flex: 1,
  },
  categoryCard: {
    background: '#fff',
    border: '2px solid #0f0f0f',
    borderRadius: '12px',
    padding: '1.5rem 2rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '180px',
    textDecoration: 'none',
    color: 'inherit',
  },
  categoryCardHover: {
    transform: 'translateY(-3px)',
    boxShadow: '6px 6px 0 #0f0f0f',
  },
  categoryLabel: {
    fontFamily: "'Courier New', monospace",
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    marginBottom: '0.5rem',
    display: 'block',
  },
  categoryTitle: {
    fontFamily: "'EB Garamond', serif",
    fontSize: '2rem',
    margin: 0,
    lineHeight: 1.1,
  },
  categoryArrow: {
    alignSelf: 'flex-end',
    fontSize: '1.5rem',
  },
  categoryDescription: {
    fontFamily: "'EB Garamond', serif",
    fontSize: '1.25rem',
    lineHeight: 1.3,
    color: '#444',
    margin: '1rem 0 0 0',
    maxWidth: '90%',
  },
  processesPage: {
    width: '100vw',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  processesHeader: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: '1.5rem 2rem 1rem 2rem',
    borderBottom: '2px solid #0f0f0f',
    backgroundColor: '#f4f1e6',
  },
  processesContent: {
    display: 'grid',
    gridTemplateColumns: 'minmax(250px, 1fr) 3fr',
    flex: 1,
    overflow: 'hidden',
  },
  companySidebar: {
    borderRight: '2px solid #0f0f0f',
    padding: '1.5rem',
    overflowY: 'auto',
    backgroundColor: '#fff',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  companyMain: {
    padding: '3rem',
    overflowY: 'auto',
    backgroundColor: '#f4f1e6',
  },
  companySearch: {
    width: '100%',
    padding: '0.75rem',
    marginBottom: '1rem',
    border: '1px solid #0f0f0f',
    fontFamily: "'Courier New', monospace",
    fontSize: '0.9rem',
    outline: 'none',
    backgroundColor: '#fcfcfc',
  },
  companyTab: {
    padding: '0.6rem 1rem',
    cursor: 'pointer',
    border: '1px solid transparent',
    fontFamily: "'EB Garamond', serif",
    fontSize: '1.1rem',
    transition: 'all 0.1s ease',
    borderRadius: '4px',
    textAlign: 'left',
    background: 'none',
    width: '100%',
  },
  activeCompanyTab: {
    backgroundColor: '#0f0f0f',
    color: '#f4f1e6',
    fontWeight: 'bold',
  },
  companyTitle: {
    fontFamily: "'EB Garamond', serif",
    fontSize: '3rem',
    margin: '0 0 1rem 0',
    fontWeight: 500,
  },
  companyMeta: {
    fontFamily: "'Courier New', monospace",
    fontSize: '0.9rem',
    color: '#666',
    marginBottom: '2rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  companySection: {
    marginBottom: '2.5rem',
  },
  companySectionTitle: {
    fontFamily: "'EB Garamond', serif",
    fontSize: '1.5rem',
    fontWeight: 600,
    borderBottom: '1px solid #ddd',
    paddingBottom: '0.5rem',
    marginBottom: '1rem',
  },
  companyText: {
    fontSize: '1.2rem',
    lineHeight: 1.5,
    color: '#333',
  },
};

const Typewriter = () => {
  const [displayText, setDisplayText] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);
  const indexRef = useRef(0);
  const text = "Good morning, pledge. Your deal memos are waiting for you, and we've updated your google calendar,";

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
      .crt-cursor { animation: blink 1s step-end infinite; }
      @keyframes typeKey {
        0%, 100% { transform: translateZ(1px) translateY(0); box-shadow: 0 6px 0 #C4C0B3, 0 8px 7px rgba(0,0,0,0.2); }
        50% { transform: translateZ(-2px) translateY(5px); box-shadow: 0 1px 0 #C4C0B3, 0 1px 2px rgba(0,0,0,0.05); }
      }
      .key-anim-1 { animation: typeKey 1.5s infinite 0.2s; }
      .key-anim-2 { animation: typeKey 2.1s infinite 0.5s; }
      .key-anim-3 { animation: typeKey 1.8s infinite 0.9s; }
      .key-anim-4 { animation: typeKey 2.5s infinite 1.2s; }
      .key-anim-5 { animation: typeKey 1.2s infinite 0s; }
      .crt-overlay::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0; bottom: 0;
        background: 
          linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%),
          linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
        background-size: 100% 2px, 3px 100%;
        z-index: 5;
        pointer-events: none;
        border-radius: 12px;
      }
      .logo-badge-stem::before {
        content: "";
        position: absolute;
        top: -6px;
        left: 50%;
        transform: translateX(-50%);
        width: 3px;
        height: 7px;
        background: #5a3e28;
        border-radius: 1px;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    let timeout;
    const type = () => {
      if (indexRef.current < text.length) {
        setDisplayText(text.substring(0, indexRef.current + 1));
        indexRef.current++;
        timeout = setTimeout(type, 100 + Math.random() * 50);
      } else {
        timeout = setTimeout(() => {
          setDisplayText('');
          indexRef.current = 0;
          type();
        }, 3000);
      }
    };
    type();
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div style={customStyles.typingContainer}>
      <span>{displayText}</span>
      <span className="crt-cursor" style={customStyles.cursor}></span>
    </div>
  );
};

const getKeyClass = (index) => {
  const classes = [];
  if ((index + 1) % 3 === 1) classes.push('key-anim-1');
  if ((index + 1) % 7 === 0) classes.push('key-anim-2');
  if ((index + 1) % 2 === 0 && (index + 1) % 4 === 0) classes.push('key-anim-3');
  if ((index + 1) % 5 === 0) classes.push('key-anim-4');
  if ((index + 1) % 4 === 2) classes.push('key-anim-5');
  return classes[0] || '';
};

const keyStyle = {
  height: '27px',
  background: '#ECE8DA',
  borderRadius: '4px',
  boxShadow: '0 6px 0 #C4C0B3, 0 8px 7px rgba(0,0,0,0.2)',
  transform: 'translateZ(1px)',
  transition: 'transform 0.05s',
};

const keyWideStyle = {
  ...keyStyle,
  gridColumn: 'span 2',
};

const keySpaceStyle = {
  ...keyStyle,
  gridColumn: 'span 6',
};

const KeyboardKeys = () => {
  const row1 = Array(12).fill(null);
  const row2Keys = [
    { wide: true }, {}, {}, {}, {}, {}, {}, {}, {}, { wide: true }
  ];
  const row3Keys = [
    {}, {}, { space: true }, {}, {}, {}
  ];

  return (
    <div style={customStyles.keysGrid}>
      {row1.map((_, i) => (
        <div key={`r1-${i}`} className={getKeyClass(i)} style={keyStyle}></div>
      ))}
      {row2Keys.map((k, i) => (
        <div key={`r2-${i}`} className={getKeyClass(12 + i)} style={k.wide ? keyWideStyle : keyStyle}></div>
      ))}
      {row3Keys.map((k, i) => (
        <div key={`r3-${i}`} className={getKeyClass(22 + i)} style={k.space ? keySpaceStyle : keyStyle}></div>
      ))}
    </div>
  );
};

const Computer3D = ({ isHovered }) => {
  return (
    <div style={isHovered ? { ...customStyles.scene, ...customStyles.sceneHover } : customStyles.scene}>
      <div style={customStyles.computerUnit}>
        <div style={{ ...customStyles.face, ...customStyles.front }}>
          <div style={customStyles.screenInset}>
            <div className="crt-overlay" style={customStyles.crt}>
              <div style={customStyles.crtGlow}>
                <div style={customStyles.crtUi}>
                  <div style={customStyles.sidebar}>
                    <div style={customStyles.iconList}>
                      <div style={customStyles.iconListItem}><span style={customStyles.iconCircleBlue}></span> System</div>
                      <div style={customStyles.iconListItem}><span style={customStyles.iconCircleGreen}></span> Disk A</div>
                      <div style={customStyles.iconListItem}><span style={customStyles.iconCircle}></span> Trash</div>
                      <div style={customStyles.iconListItem}><span style={customStyles.iconCircle}></span> Write</div>
                      <div style={customStyles.iconListItem}><span style={customStyles.iconCircle}></span> Think</div>
                    </div>
                  </div>
                  <div style={customStyles.mainArea}>
                    <div style={{ fontSize: '10px', marginBottom: '4px', opacity: 0.7 }}>Rekruit 1.0</div>
                    <div style={customStyles.window}>
                      <div style={customStyles.windowHeader}>
                        <span>Untitled.txt</span>
                        <span>[x]</span>
                      </div>
                      <Typewriter />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="logo-badge-stem" style={customStyles.logoBadge}></div>
          <div style={customStyles.floppySlot}></div>

          <div style={customStyles.stickerBall}>$</div>
          <div style={customStyles.stickerStar}>
            <div style={customStyles.stickerChart}>
              <div style={{ fontSize: '6px', color: '#33ff00', fontFamily: 'monospace' }}>+12.4%</div>
              <svg viewBox="0 0 40 20" style={customStyles.chartLine}>
                <polyline
                  points="0,18 5,12 10,15 15,8 20,10 25,4 30,7 35,2 40,5"
                  fill="none"
                  stroke="#33ff00"
                  strokeWidth="2"
                />
              </svg>
              <div style={{ fontSize: '5px', color: '#999', alignSelf: 'flex-end' }}>NYSE</div>
            </div>
          </div>
          <div style={customStyles.stickerText}>BANKING<br />BOUND</div>

          <div style={customStyles.grill}>
            {Array(8).fill(null).map((_, i) => (
              <div key={i} style={customStyles.vent}></div>
            ))}
          </div>
        </div>

        <div style={{ ...customStyles.face, ...customStyles.back }}></div>
        <div style={{ ...customStyles.face, ...customStyles.left }}></div>
        <div style={{ ...customStyles.face, ...customStyles.right }}></div>
        <div style={{ ...customStyles.face, ...customStyles.top }}></div>
        <div style={{ ...customStyles.face, ...customStyles.bottom }}></div>

        <div style={customStyles.keyboardAssembly}>
          <div style={customStyles.kbBase}>
            <KeyboardKeys />
          </div>
          <div style={customStyles.kbFront}></div>
          <div style={customStyles.kbBack}></div>
          <div style={customStyles.kbLeft}></div>
          <div style={customStyles.kbRight}></div>
        </div>
      </div>
    </div>
  );
};

const HomePage = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);

  return (
    <div style={customStyles.mainContainer}>
      <div style={customStyles.contentCol}>
        <h1 style={customStyles.h1}>
          <span style={{ display: 'block' }}>Introducing</span>
          <span style={customStyles.h1Italic}>Rekruit.</span>
        </h1>
        <p style={customStyles.lead}>
          Not your typical recruitment assistant. Gain insights, industry knowledge, secrets, and superday questions. Changing the process, and saving you time.
        </p>

        <div style={customStyles.ctaGroup}>
          <Link
            to="/login"
            style={btnHovered ? { ...customStyles.btn, ...customStyles.btnHover } : customStyles.btn}
            onMouseEnter={() => setBtnHovered(true)}
            onMouseLeave={() => setBtnHovered(false)}
          >
            Get Started Free
          </Link>
          <Link
            to="/login"
            style={customStyles.btnSecondary}
          >
            Sign In
          </Link>
        </div>

        <div style={customStyles.specsGrid}>
          <div>
            <h4 style={customStyles.specItemH4}>Options</h4>
            <p style={customStyles.specItemP}>Pricing</p>
          </div>
          <div>
            <h4 style={customStyles.specItemH4}>Features</h4>
            <p style={customStyles.specItemP}>What we offer</p>
          </div>
          <div>
            <h4 style={customStyles.specItemH4}>Voice</h4>
            <p style={customStyles.specItemP}>Upcoming</p>
          </div>
          <div>
            <h4 style={customStyles.specItemH4}>Prepare</h4>
            <p style={customStyles.specItemP}>Recruitment</p>
          </div>
        </div>
      </div>

      <div
        style={customStyles.productCol}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Computer3D isHovered={isHovered} />
      </div>
    </div>
  );
};

const LearnPage = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const sections = [
    {
      title: 'Investment Banking',
      modules: [
        { id: 'accounting', title: 'Financial Accounting', file: '/research/accounting-guide.pdf' },
        { id: 'equity', title: 'Equity Value', file: '/research/equity-value-guide.pdf' },
        { id: 'valuation', title: 'Valuation', file: '/research/valuation-guide.pdf' },
        { id: 'dcf', title: 'Discounted Cash Flows', file: '/research/dcf-guide.pdf' },
        { id: 'ma', title: 'Mergers and Acquisitions', file: '/research/merger-guide.pdf' },
        { id: 'lbo', title: 'Leveraged Buyouts', file: '/research/lbo-guide.pdf' },
      ]
    },
    {
      title: 'Restructuring',
      modules: [
        { id: 'rest_acc', title: 'Accounting & Valuation' },
        { id: 'rest_bond', title: 'Bond Math & Credit' },
        { id: 'rest_cap', title: 'Capital Structure Hierarchy' },
        { id: 'rest_dist_debt', title: 'Distressed Debt Analysis' },
        { id: 'rest_dist_inv', title: 'Distressed Investing Frameworks' },
        { id: 'rest_cases', title: 'Company Case Studies' },
        { id: 'rest_trends', title: 'Market Trends Overview' },
      ]
    }
  ];

  return (
    <div style={customStyles.learnPage}>
      <header style={customStyles.learnHeader}>
        <h1 style={customStyles.learnTitle}>Learn: Career Modules</h1>
        <Link to="/dashboard" style={customStyles.backLink}>
          ← Back to Dashboard
        </Link>
      </header>

      {sections.map((section, sIdx) => (
        <div key={sIdx} style={customStyles.sectionContainer}>
          <h2 style={customStyles.sectionHeader}>{section.title}</h2>
          <div style={customStyles.learnGrid}>
            {section.modules.map((mod, mIdx) => {
              const globalIndex = `${sIdx}-${mIdx}`;
              const isHovered = hoveredIndex === globalIndex;
              const cardStyles = isHovered
                ? { ...customStyles.moduleCard, ...customStyles.moduleCardHover }
                : customStyles.moduleCard;

              if (mod.file) {
                return (
                  <a
                    key={mod.id}
                    href={mod.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={cardStyles}
                    onMouseEnter={() => setHoveredIndex(globalIndex)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <h2 style={customStyles.moduleTitle}>{mod.title}</h2>
                  </a>
                );
              }

              return (
                <Link
                  key={mod.id}
                  to="/learn"
                  style={cardStyles}
                  onMouseEnter={() => setHoveredIndex(globalIndex)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <h2 style={customStyles.moduleTitle}>{mod.title}</h2>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

const ProcessesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCompany, setSelectedCompany] = useState('Adams Street');

  const companies = [
    'Adams Street', 'Advent International', 'Aeris Partners', 'Alpine Investors', 'Apollo Global Management', 'Ares Management', 'Audax Group', 'Bain Capital', 'Bank of America', 'Barclays', 'BlackRock', 'Blackstone Group', 'Blackstone Private Wealth Solutions', 'Blackstone Strategic Partners', 'BMO Capital Markets', 'BNP Paribas', 'Canaccord Genuity', 'Centerview Partners', 'Citadel', 'Citi', 'Citizens Bank', 'D.E. Shaw', 'DC Advisory', 'Deloitte Corporate Finance', 'Deutsche Bank', 'Dodge & Cox', 'Ducera Partners', 'Eastdil Secured', 'Ernst & Young (EY)', 'Evercore', 'Financial Technology Partners (FT Partners)', 'GCM Grosvenor', 'General Atlantic', 'Goldman Sachs', 'Greenhill', 'GTCR', 'Guggenheim Partners', 'Houlihan Lokey', 'ICONIQ Capital', 'Insight Partners', 'Intrepid', 'J.P. Morgan', 'Jane Street', 'Jefferies', 'KeyBanc', 'KKR', 'Lazard', 'Leerink Partners', 'LionTree', 'Macquarie Group', 'Miller Buckfire', 'Moelis & Co.', 'Morgan Stanley', 'MUFG', 'Nomura', 'Oak Hill', 'Perella Weinberg Partners', 'Piper Sandler', 'PJT Partners', 'PNC Capital Markets', 'Prudential Global Investment Management', 'Raine Group', 'Raymond James', 'Rothschild & Co.', 'Shea & Co.', 'Sixth Street', 'Société Générale', 'Stephens', 'Summit Partners', 'TD Securities', 'Tesla (FP&A)', 'The Sage Group', 'UBS', 'Union Square Advisors', 'Vista Equity Partners', 'Warburg Pincus', 'Weiss Asset Management', 'Wells Fargo', 'William Blair'
  ];

  const filteredCompanies = companies.filter(c =>
    c.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={customStyles.processesPage}>
      <header style={customStyles.processesHeader}>
        <h1 style={customStyles.learnTitle}>Company Processes</h1>
        <Link to="/dashboard" style={customStyles.backLink}>
          ← Back to Dashboard
        </Link>
      </header>

      <div style={customStyles.processesContent}>
        <aside style={customStyles.companySidebar}>
          <input
            type="text"
            placeholder="Search companies..."
            style={customStyles.companySearch}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {filteredCompanies.map(company => (
            <button
              key={company}
              style={{
                ...customStyles.companyTab,
                ...(selectedCompany === company ? customStyles.activeCompanyTab : {})
              }}
              onClick={() => setSelectedCompany(company)}
            >
              {company}
            </button>
          ))}
          {filteredCompanies.length === 0 && (
            <p style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#999', textAlign: 'center', marginTop: '1rem' }}>
              No firms found.
            </p>
          )}
        </aside>

        <main style={customStyles.companyMain}>
          <div style={customStyles.companyMeta}>Walkthrough & Insights</div>
          <h2 style={customStyles.companyTitle}>{selectedCompany}</h2>

          <div style={customStyles.companySection}>
            <h3 style={customStyles.companySectionTitle}>Interview Timeline</h3>
            <p style={customStyles.companyText}>
              Typical recruitment timeline involves early application cycles, followed by initial HireVue or phone screens, and concluding with a multi-round superday.
            </p>
          </div>

          <div style={customStyles.companySection}>
            <h3 style={customStyles.companySectionTitle}>Technical Focus</h3>
            <p style={customStyles.companyText}>
              Expect deep dives into valuation methodologies (DCF, Comps, Precedents) and industry-specific mental math. Be prepared for rigorous capital structure questions.
            </p>
          </div>

          <div style={customStyles.companySection}>
            <h3 style={customStyles.companySectionTitle}>Previous Superday Questions</h3>
            <div style={{ ...customStyles.companyText, fontFamily: "'Courier New', monospace", fontSize: '1rem', background: 'rgba(0,0,0,0.03)', padding: '1.5rem', borderRadius: '4px', borderLeft: '4px solid #0f0f0f' }}>
              1. Walk me through a DCF from start to finish.<br />
              2. How does a $10 increase in depreciation affect all three financial statements?<br />
              3. Why this firm specifically versus our primary competitors?
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const categories = [
    {
      id: 'sector',
      label: 'Module 01',
      title: 'Sector Overview',
      description: 'Discover the financial sectors with high and low level explanations of each industry group.',
      path: '/dashboard'
    },
    {
      id: 'learn',
      label: 'Module 02',
      title: 'Learn',
      description: 'Learn from proven study materials giving you the necessary and fundamental tools to succeed.',
      path: '/learn'
    },
    {
      id: 'processes',
      label: 'Module 03',
      title: 'Company Processes',
      description: 'Read the walkthroughs from over 180+ firms, interview questions, and their timelines. Gain insights for top firms\' super-day questions.',
      path: '/processes'
    },
    {
      id: 'practice',
      label: 'Module 04',
      title: 'Practice',
      description: 'Practice from our wallstreet database of questions answering digitally and in real time. Generate questions from each specific firm, for specific industry sectors with our Rekruibot.',
      path: '/dashboard'
    },
  ];

  return (
    <div style={customStyles.dashboardPage}>
      <header style={customStyles.dashboardHeader}>
        <h1 style={customStyles.dashboardTitle}>Rekruit Dashboard</h1>
        <div style={{ fontFamily: "'Courier New', monospace", fontSize: '0.9rem' }}>
          Welcome, Guest Member
        </div>
      </header>

      <div style={customStyles.dashboardGrid}>
        {categories.map((cat, index) => (
          <Link
            key={cat.id}
            to={cat.path}
            style={
              hoveredIndex === index
                ? { ...customStyles.categoryCard, ...customStyles.categoryCardHover }
                : customStyles.categoryCard
            }
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div>
              <span style={customStyles.categoryLabel}>{cat.label}</span>
              <h2 style={customStyles.categoryTitle}>{cat.title}</h2>
              <p style={customStyles.categoryDescription}>{cat.description}</p>
            </div>
            <div style={customStyles.categoryArrow}>→</div>
          </Link>
        ))}
      </div>

      <Link to="/" style={{ ...customStyles.backLink, marginTop: '4rem' }}>
        ← Log Out
      </Link>
    </div>
  );
};

const LoginPage = () => {
  const navigate = useNavigate();

  return (
    <div style={customStyles.loginPage}>
      <div style={customStyles.loginCard}>
        <h2 style={customStyles.loginTitle}>Rekruit</h2>
        <p style={customStyles.loginSubtitle}>Sign in to your dashboard</p>

        <button style={customStyles.googleButton} onClick={() => navigate('/dashboard')}>
          <svg width="18" height="18" viewBox="0 0 18 18">
            <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285f4" />
            <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34a853" />
            <path d="M3.964 10.712c-.18-.54-.282-1.117-.282-1.712s.102-1.172.282-1.712V4.956H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.044l3.007-2.332z" fill="#fbbc05" />
            <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.582C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.956L3.964 7.28c.708-2.127 2.692-3.711 5.036-3.711z" fill="#ea4335" />
          </svg>
          Continue with Google
        </button>

        <div style={customStyles.divider}>
          <span style={customStyles.dividerText}>or</span>
        </div>

        <form style={customStyles.form}>
          <input type="email" placeholder="Email address" style={customStyles.input} />
          <input type="password" placeholder="Password" style={customStyles.input} />
          <button type="button" style={customStyles.submitBtn} onClick={() => navigate('/dashboard')}>
            Sign In
          </button>
        </form>

        <p style={customStyles.signUpPrompt}>
          Don't have an account? <Link to="/login" style={customStyles.signUpLink}>Sign up free</Link>
        </p>

        <Link to="/dashboard" style={customStyles.guestLink}>Continue as guest →</Link>

        <Link to="/" style={customStyles.backLink}>← Back to home</Link>

        <div style={customStyles.loginFooter}>
          <Link to="/login" style={customStyles.footerLink}>Privacy Policy</Link>
          <Link to="/login" style={customStyles.footerLink}>Terms of Service</Link>
        </div>
      </div>
    </div>
  );
};

const ScrollManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const isScrollable = pathname === '/dashboard' || pathname === '/learn' || pathname === '/processes';
    document.body.style.overflow = isScrollable ? 'auto' : 'hidden';

    // Cleanup not strictly necessary here because useEffect runs on every pathname change,
    // but good practice if the component was to be unmounted independently.
  }, [pathname]);

  return null;
};

const App = () => {
  useEffect(() => {
    document.body.style.backgroundColor = '#f4f1e6';
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.height = '100vh';
    document.body.style.width = '100vw';

    const link1 = document.createElement('link');
    link1.rel = 'preconnect';
    link1.href = 'https://fonts.googleapis.com';
    document.head.appendChild(link1);

    const link2 = document.createElement('link');
    link2.rel = 'preconnect';
    link2.href = 'https://fonts.gstatic.com';
    link2.crossOrigin = '';
    document.head.appendChild(link2);

    const link3 = document.createElement('link');
    link3.href = 'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,600;1,400&family=VT323&display=swap';
    link3.rel = 'stylesheet';
    document.head.appendChild(link3);

    return () => {
      document.head.removeChild(link1);
      document.head.removeChild(link2);
      document.head.removeChild(link3);
    };
  }, []);

  return (
    <Router basename="/">
      <ScrollManager />
      <div style={{ backgroundColor: '#f4f1e6', color: '#0f0f0f', fontFamily: "'EB Garamond', serif" }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/processes" element={<ProcessesPage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;