import React,{ useContext} from 'react';
import { Link } from 'react-router-dom'
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button'; 

import { ThemeContext } from '../../contexts/ThemeContext';
import { projectsData } from '../../data/projectsData'
import { HiArrowRight } from "react-icons/hi";

import './Projects.css'
import SingleProject from './SingleProject/SingleProject';

// =========================================================================
// FIX: Renamed the prop passed to SingleProject component from 'theme' to 'appTheme'
// to resolve the 'Cannot assign to read only property theme' error 
// if SingleProject uses styled components internally.
// =========================================================================

// 1. Style for the main "View All" button
const StyledViewAllButton = styled(Button)(({ customTertiary, customPrimary, customSecondary }) => ({
    color: customTertiary, 
    backgroundColor: customPrimary,
    transition: 'color 0.2s',
    '&.viewAllBtn': {
        color: customTertiary, 
        backgroundColor: customPrimary,
        '&:hover': {
            color: customSecondary, 
            backgroundColor: customPrimary, 
        }
    }
}));

// 2. Style for the Arrow Icon wrapper (HiArrowRight)
const StyledViewArrow = styled('div')(({ customTertiary, customSecondary70, customSecondary }) => ({
    color: customTertiary, 
    backgroundColor: customSecondary70,
    width: '40px',
    height: '40px',
    padding: '0.5rem',
    fontSize: '1.05rem',
    borderRadius: '50%',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '&:hover': {
        color: customTertiary, 
        backgroundColor: customSecondary,
    }
}));


function Projects() {

    const { theme } = useContext(ThemeContext);
    
    // Prepare custom props to pass custom theme colors to styled components
    const customProps = {
        customPrimary: theme.primary,
        customSecondary: theme.secondary,
        customTertiary: theme.tertiary,
        customSecondary70: theme.secondary70,
    };

    return (
        <>
            {projectsData.length > 0 && (
                <div className="projects" id="projects" style={{backgroundColor: theme.secondary}}>
                    <div className="projects--header">
                        <h1 style={{color: theme.primary}}>Projects</h1>
                    </div>
                    <div className="projects--body">
                        <div className="projects--bodyContainer">
                            {projectsData.slice(0, 3).map(project => (
                                <SingleProject
                                    // FIX: Renamed prop to avoid MUI/Emotion theme conflict
                                    appTheme={theme}
                                    key={project.id}
                                    id={project.id}
                                    name={project.projectName}
                                    desc={project.projectDesc}
                                    tags={project.tags}
                                    code={project.code}
                                    demo={project.demo}
                                    image={project.image}
                                />
                            ))}
                        </div> 

                        {projectsData.length > 3 && (
                            <div className="projects--viewAll">
                                <Link to="/projects">
                                    <StyledViewAllButton 
                                        className="viewAllBtn" 
                                        {...customProps}
                                        variant="text" 
                                    >
                                        View All
                                        <StyledViewArrow {...customProps}>
                                            <HiArrowRight />
                                        </StyledViewArrow>
                                    </StyledViewAllButton>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}

        </>
    )
}

export default Projects