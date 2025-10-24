import React, { useState, useContext, useEffect } from 'react';
import { IoIosArrowDropupCircle } from 'react-icons/io';
import { styled } from '@mui/material/styles';
import { ThemeContext } from '../../contexts/ThemeContext';
import './BackToTop.css';

// ✅ Styled icon defined outside the component
const StyledUpIcon = styled(IoIosArrowDropupCircle)(({ iconcolor }) => ({
  fontSize: '3rem',
  color: iconcolor,
  transition: 'color 0.3s ease, transform 0.3s ease',
  '&:hover': {
    transform: 'scale(1.1)',
  },
}));

function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    const toggleVisible = () => {
      const scrolled = document.documentElement.scrollTop;
      setVisible(scrolled > 300);
    };

    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div
      style={{ display: visible ? 'inline' : 'none' }}
      className="backToTop"
    >
      <button onClick={scrollToTop} aria-label="Back to top">
        <StyledUpIcon iconcolor={theme.tertiary} />
      </button>
    </div>
  );
}

export default BackToTop;
