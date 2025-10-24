import React from 'react';
import { styled } from '@mui/material/styles';
import { FaPlay, FaCode } from 'react-icons/fa';
import { Fade } from 'react-awesome-reveal';

import placeholder from '../../../assets/png/placeholder.png';
import './SingleProject.css';

// =========================================================================
// FIX: Renamed the prop accepted by the component from 'theme' to 'appTheme'
// to match the change made in Projects.js and ProjectPage.js, resolving 
// the 'Cannot assign to read only property theme' error 
// that occurs when a prop named 'theme' is passed down to a styled component.
// =========================================================================

const StyledIconButton = styled('a')(({ customTheme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 40,
    borderRadius: 50,
    border: `2px solid ${customTheme.tertiary}`,
    color: customTheme.tertiary,
    transition: 'all 0.2s',
    textDecoration: 'none', 
    
    '& svg': {
        fontSize: '1.1rem',
        transition: 'all 0.2s',
    },

    '&:hover': {
        backgroundColor: customTheme.secondary,
        color: customTheme.primary,
        transform: 'scale(1.1)',
        border: `2px solid ${customTheme.secondary}`,
    },
}));

// =========================================================================

function SingleProject({ id, name, desc, tags, code, demo, image, appTheme }) {
    
    // Prepare custom props to pass the theme object to the styled component
    const customProps = {
        customTheme: appTheme,
    };

    return (
        <Fade bottom>
            <div
                key={id}
                className='singleProject'
                style={{ backgroundColor: appTheme.primary400 }}
            >
                <div className='projectContent'>
                    <h2
                        id={name.replace(' ', '-').toLowerCase()}
                        style={{ color: appTheme.tertiary }}
                    >
                        {name}
                    </h2>
                    <img src={image ? image : placeholder} alt={name} />
                    <div className='project--showcaseBtn'>
                        <StyledIconButton
                            href={demo}
                            target='_blank'
                            rel='noreferrer'
                            aria-label='Demo Link'
                            {...customProps} 
                        >
                            <FaPlay
                                id={`${name
                                    .replace(' ', '-')
                                    .toLowerCase()}-demo`}
                                aria-label='Demo'
                            />
                        </StyledIconButton>
                        
                        <StyledIconButton
                            href={code}
                            target='_blank'
                            rel='noreferrer'
                            aria-label='Code Link'
                            {...customProps} 
                        >
                            <FaCode
                                id={`${name
                                    .replace(' ', '-')
                                    .toLowerCase()}-code`}
                                aria-label='Code'
                            />
                        </StyledIconButton>
                    </div>
                </div>
                <p
                    className='project--desc'
                    style={{
                        background: appTheme.secondary,
                        color: appTheme.tertiary,
                    }}
                >
                    {desc}
                </p>
                <div
                    className='project--lang'
                    style={{
                        background: appTheme.secondary,
                        color: appTheme.tertiary80,
                    }}
                >
                    {tags.map((tag, id) => (
                        <span key={id}>{tag}</span>
                    ))}
                </div>
            </div>
        </Fade>
    );
}

export default SingleProject;