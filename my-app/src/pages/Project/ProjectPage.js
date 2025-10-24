import React, { useContext, useState } from 'react'
import { Helmet } from 'react-helmet'
import { Grid, styled, useTheme } from '@mui/material'
import { Link } from 'react-router-dom'
import { AiOutlineHome } from "react-icons/ai";

import './ProjectPage.css'
import { SingleProject } from '../../components';
import { ThemeContext } from '../../contexts/ThemeContext';
import { projectsData } from '../../data/projectsData'
import { headerData } from '../../data/headerData'

const StyledSearchInput = styled('input')(({ theme, muiTheme, customTheme }) => {
    const mTheme = theme || muiTheme;
    return ({
    color: customTheme.tertiary, 
    width: '40%',
    height: '2.75rem',
    outline: 'none',
    border: 'none',
    borderRadius: '20px',
    padding: '0.95rem 1rem',
    fontFamily: "'Noto Sans TC', sans-serif",
    fontWeight: 500,
    fontSize: '0.9rem',  
    backgroundColor: customTheme.secondary, 
    boxShadow: customTheme.type === 'dark' 
        ? 'inset 3px 3px 6px #ffffff10, inset -3px -3px 6px #00000060' 
        : 'inset 3px 3px 6px #ffffffbd, inset -3px -3px 6px #00000030',
    
    "&::placeholder": {
        color: customTheme.tertiary80, 
    },
    
    [mTheme.breakpoints.down('sm')]: {
        width: '350px',
    },
});
});

const StyledHomeIcon = styled(AiOutlineHome)(({ theme, muiTheme, customTheme }) => {
    const mTheme = theme || muiTheme;
    return ({
    color: customTheme.secondary,
    position: 'absolute',
    top: 25,
    left: 25,
    padding: '7px',
    borderRadius: '50%',
    boxSizing: 'content-box',
    fontSize: '2rem',
    cursor: 'pointer',
    boxShadow: customTheme.type === 'dark' 
        ? '3px 3px 6px #ffffff40, -3px -3px 6px #00000050' 
        : '3px 3px 6px #ffffff40, -3px -3px 6px #00000050',
    transition: 'all 0.3s ease-in-out',
    
    "&:hover": 
    {
        color: customTheme.tertiary,
        transform: 'scale(1.1)',
    },
    
    [mTheme.breakpoints.down('sm')]: {
        fontSize: '1.8rem',
    },
});
});

function ProjectPage() {

    const muiTheme = useTheme(); 
    const [search, setSearch] = useState('')
    const { theme } = useContext(ThemeContext);

    const filteredArticles = projectsData.filter((project) => {
        const content = project.projectName + project.projectDesc + project.tags
        return content.toLowerCase().includes(search.toLowerCase())
    })

    const customProps = {
        muiTheme: muiTheme,
        customTheme: theme,
    };

    return (
        <div className="projectPage" style={{backgroundColor: theme.secondary}}>
            <Helmet>
                <title>{headerData.name} | Projects</title>
            </Helmet>
            <div className="projectPage-header" style={{backgroundColor:theme.primary}}>
                <Link to="/">
                    <StyledHomeIcon {...customProps} />
                </Link>
                <h1 style={{color: theme.secondary}}>Projects</h1>
            </div>
           <div className="projectPage-container">
               <div className="projectPage-search">
                    <StyledSearchInput 
                        type="text" 
                        value={search} 
                        onChange={(e) => setSearch(e.target.value)} 
                        placeholder="Search project..." 
                        {...customProps}
                    />
               </div>
               <div className="project-container">
                   <Grid className="project-grid" container direction="row" alignItems="center" justifyContent="center">
                        {filteredArticles.map(project => (
                            <SingleProject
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
                   </Grid>
               </div>
           </div>
        </div>
    )
}

export default ProjectPage