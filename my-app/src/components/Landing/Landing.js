import React, { useContext } from 'react';
import { Button } from '@mui/material'; 
import { NavHashLink as NavLink } from 'react-router-hash-link';
import { styled } from '@mui/material/styles';
import './Landing.css';
import { ThemeContext } from '../../contexts/ThemeContext';
import { headerData } from '../../data/headerData';
import { socialsData } from '../../data/socialsData';

import {
    FaTwitter,
    FaLinkedin,
    FaGithub,
    FaYoutube,
    FaBlogger,
} from 'react-icons/fa';

// =========================================================================
// FIX: Renamed the injected theme prop 'theme' to 'muiTheme' in factory function 
// to allow passing the custom theme as a prop named 'appTheme' without conflict.
// =========================================================================

const StyledResumeButton = styled(Button)(({ theme, customPrimary, customSecondary, customTertiary }) => ({
    color: customPrimary,
    borderRadius: '30px',
    textTransform: 'inherit',
    textDecoration: 'none',
    width: '150px',
    fontSize: '1rem',
    fontWeight: '500',
    height: '50px',
    fontFamily: 'var(--primaryFont)',
    border: `3px solid ${customPrimary}`,
    transition: '100ms ease-out',
    '&:hover': {
        backgroundColor: customTertiary,
        color: customSecondary,
        border: `3px solid ${customTertiary}`,
    },
    // Use the injected MUI theme for breakpoints
    [theme.breakpoints.down('sm')]: {
        width: '180px',
    },
}));

const StyledContactButton = styled(Button)(({ theme, customPrimary, customSecondary, customTertiary }) => ({
    backgroundColor: customPrimary,
    color: customSecondary,
    borderRadius: '30px',
    textTransform: 'inherit',
    textDecoration: 'none',
    width: '150px',
    height: '50px',
    fontSize: '1rem',
    fontWeight: '500',
    fontFamily: 'var(--primaryFont)',
    border: `3px solid ${customPrimary}`,
    transition: '100ms ease-out',
    '&:hover': {
        backgroundColor: customSecondary,
        color: customTertiary,
        border: `3px solid ${customTertiary}`,
    },
    // Use the injected MUI theme for breakpoints
    [theme.breakpoints.down('sm')]: {
        display: 'none',
    },
}));

// =========================================================================

function Landing() {
    const { theme, drawerOpen } = useContext(ThemeContext);

    // Custom theme props to pass to styled components
    const customThemeProps = {
        customPrimary: theme.primary,
        customSecondary: theme.secondary,
        customTertiary: theme.tertiary,
    };

    return (
        <div className='landing'>
            <div className='landing--container'>
                <div
                    className='landing--container-left'
                    style={{ backgroundColor: theme.primary }}
                >
                    <div className='lcl--content'>
                        {socialsData.linkedIn && (
                            <a
                                href={socialsData.linkedIn}
                                target='_blank'
                                rel='noreferrer'
                            >
                                <FaLinkedin
                                    className='landing--social'
                                    style={{ color: theme.secondary }}
                                    aria-label='LinkedIn'
                                />
                            </a>
                        )}
                        {socialsData.github && (
                            <a
                                href={socialsData.github}
                                target='_blank'
                                rel='noreferrer'
                            >
                                <FaGithub
                                    className='landing--social'
                                    style={{ color: theme.secondary }}
                                    aria-label='GitHub'
                                />
                            </a>
                        )}
                        {socialsData.twitter && (
                            <a
                                href={socialsData.twitter}
                                target='_blank'
                                rel='noreferrer'
                            >
                                <FaTwitter
                                    className='landing--social'
                                    style={{ color: theme.secondary }}
                                    aria-label='Twitter'
                                />
                            </a>
                        )}
                        {socialsData.youtube && (
                            <a
                                href={socialsData.youtube}
                                target='_blank'
                                rel='noreferrer'
                            >
                                <FaYoutube
                                    className='landing--social'
                                    style={{ color: theme.secondary }}
                                    aria-label='YouTube'
                                />
                            </a>
                        )}
                        {socialsData.blogger && (
                            <a
                                href={socialsData.blogger}
                                target='_blank'
                                rel='noreferrer'
                            >
                                <FaBlogger
                                    className='landing--social'
                                    style={{ color: theme.secondary }}
                                    aria-label='Blogger'
                                />
                            </a>
                        )}
                    </div>
                </div>
                <img
                    src={headerData.image}
                    alt=''
                    className='landing--img'
                    style={{
                        opacity: `${drawerOpen ? '0' : '1'}`,
                        borderColor: theme.secondary,
                    }}
                />
                <div
                    className='landing--container-right'
                    style={{ backgroundColor: theme.secondary }}
                >
                    <div
                        className='lcr--content'
                        style={{ color: theme.tertiary }}
                    >
                        <h6>{headerData.title}</h6>
                        <h1>{headerData.name}</h1>
                        <p>{headerData.desciption}</p>

                        <div className='lcr-buttonContainer'>
                            {headerData.resumePdf && (
                                <a
                                    href={headerData.resumePdf}
                                    download='resume'
                                    target='_blank'
                                    rel='noreferrer'
                                >
                                    <StyledResumeButton {...customThemeProps}>
                                        Download CV
                                    </StyledResumeButton>
                                </a>
                            )}
                            <NavLink
                                to='/#contacts'
                                smooth={true}
                                spy='true'
                                duration={2000}
                            >
                                <StyledContactButton {...customThemeProps}>
                                    Contact
                                </StyledContactButton>
                            </NavLink>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Landing;