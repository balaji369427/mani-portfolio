import React from 'react';
import { Link } from 'react-scroll';

const Navbar = () => {
  const navStyle = {
    position: 'fixed',
    top: 0,
    width: '100%',
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '1rem',
    display: 'flex',
    justifyContent: 'center',
    gap: '25px',
    zIndex: 1000,
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  };

  const linkStyle = {
    cursor: 'pointer',
    fontSize: '1.1rem',
    fontWeight: '500'
  };

  return (
    <nav style={navStyle}>
      {['about', 'projects', 'skills', 'resume', 'contact'].map((section) => (
        <Link 
          key={section}
          to={section} 
          spy={true} 
          smooth={true} 
          duration={500} 
          offset={-70}
          style={linkStyle}
          activeClass="active-link"
        >
          {section.charAt(0).toUpperCase() + section.slice(1)}
        </Link>
      ))}
    </nav>
  );
};

export default Navbar;