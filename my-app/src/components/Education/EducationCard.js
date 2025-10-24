import React, { useContext } from 'react';
import { styled } from '@mui/material/styles'; // Retained: Correct MUI v5 import
import { Fade } from 'react-awesome-reveal';

import { ThemeContext } from '../../contexts/ThemeContext';

import eduImgWhite from '../../assets/svg/education/eduImgWhite.svg'
import eduImgBlack from '../../assets/svg/education/eduImgBlack.svg'
import './Education.css'

// ✅ 1. Define the styled component OUTSIDE the functional component.
// It targets a generic <div> and accepts a custom prop for the hover color.
const StyledEducationCard = styled('div')(({ customHoverColor }) => ({
    // The hover style is applied here using the custom prop
    '&:hover': {
        backgroundColor: customHoverColor,
        transition: 'background-color 0.2s ease', // Adding a smooth transition
    },
}));

function EducationCard({ id, institution, course, startYear, endYear }) {

    const { theme } = useContext(ThemeContext);

    // ❌ REMOVED: The entire makeStyles block and useStyles/classes calls.
    /*
    const useStyles = makeStyles((t) => ({
        educationCard : {
            backgroundColor:theme.primary30,
            "&:hover": {
                backgroundColor:theme.primary50,
            },
        },
    }));
    const classes = useStyles();
    */

    return (
        <Fade bottom>
            {/* 2. ✅ NEW: Use the StyledEducationCard component. */}
            {/* Apply the base background via an inline style and pass the hover color as a prop. */}
            <StyledEducationCard 
                key={id} 
                className="education-card" 
                style={{ backgroundColor: theme.primary30 }}
                customHoverColor={theme.primary50}
            >
                <div className="educard-img" style={{backgroundColor: theme.primary}}>
                    <img src={theme.type === 'light' ? eduImgBlack : eduImgWhite} alt="" />
                </div>
                <div className="education-details">
                    <h6 style={{color: theme.primary}}>{startYear}-{endYear}</h6>
                    <h4 style={{color: theme.tertiary}}>{course}</h4>
                    <h5 style={{color: theme.tertiary80}}>{institution}</h5>
                </div>
            </StyledEducationCard>
        </Fade>        
    )
}

export default EducationCard