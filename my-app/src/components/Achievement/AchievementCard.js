import React, { useContext } from 'react';
import { styled } from '@mui/material/styles';
import { Fade } from 'react-awesome-reveal';

import { ThemeContext } from '../../contexts/ThemeContext';

import { AiOutlineFolder } from "react-icons/ai";

import './Achievement.css'

// ✅ 1. Define the styled component OUTSIDE the functional component.
// It will take a custom prop for the hover color.
const StyledAchieveCard = styled('div')(({ customHoverColor }) => ({
    // The '&:hover' style is applied here using the custom prop
    '&:hover': {
        backgroundColor: customHoverColor,
        transition: 'background-color 0.2s ease', // Adding a smooth transition for better UX
    },
    // The base background will be set via the inline style in the JSX
}));


function AchievementCard({id, title, details, date, field, image}) {

    const { theme } = useContext(ThemeContext);

    // ❌ OLD: Removed the entire makeStyles block and useStyles/classes calls.
    // This was the source of the build error.
    
    return (
        <Fade bottom>
            {/* 2. ✅ NEW: Use the StyledAchieveCard component */}
            <StyledAchieveCard 
                key={id} 
                // Apply the base background color and class via props
                className="achievement-card"
                style={{ backgroundColor: theme.primary30 }}
                // Pass the hover color as a custom prop to the styled component
                customHoverColor={theme.primary50}
            >
                <div className="achievecard-content">
                    <div className="achievecard-details1">
                        <h2 style={{color: theme.tertiary}}>{title}</h2>
                        <p style={{color: theme.tertiary80}}>{details}</p>
                    </div>
                    <div className="achievecard-details2" style={{color: theme.primary}}>
                        <h5>{date}</h5>
                        <div className="achievecard-field">
                            <AiOutlineFolder />
                            <h5>{field}</h5>
                        </div> 
                    </div>
                </div> 
                <div className="achievecard-imgcontainer">
                    <img src={image} alt="" />
                </div>
            </StyledAchieveCard>
        </Fade>
    )
}

export default AchievementCard