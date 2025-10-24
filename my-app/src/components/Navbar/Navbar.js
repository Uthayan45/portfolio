import React, { useContext, useState } from 'react';
import { NavHashLink as NavLink } from 'react-router-hash-link';
import { Fade } from 'react-awesome-reveal';
import { IoMenuSharp, IoHomeSharp } from 'react-icons/io5';
import { HiDocumentText } from 'react-icons/hi';
import { BsFillGearFill } from 'react-icons/bs';
import { MdPhone } from 'react-icons/md';
import { FaUser } from 'react-icons/fa';
// ✅ NEW: Import useTheme from MUI for accessing breakpoints in styled components
import { styled, useTheme } from '@mui/material/styles'; 
import Drawer from '@mui/material/Drawer'; 
import CloseIcon from '@mui/icons-material/Close';

import './Navbar.css';
import { headerData } from '../../data/headerData';
import { ThemeContext } from '../../contexts/ThemeContext';

// =========================================================================
// ✅ NEW: Styled Components (Replacing makeStyles)
// We define styled components outside the main function.
// We pass the custom theme colors via props.
// =========================================================================

// 1. Style for the main Drawer Paper (Custom Drawer)
const StyledDrawer = styled(Drawer)(({ theme, muiTheme, customSecondary, customPrimary }) => {
    const mTheme = theme || muiTheme;
    return ({
    // Targeting the inner Paper component using MuiDrawer class override
    '& .MuiDrawer-paper': { 
        padding: '0em 1.8em',
        width: '14em',
        fontFamily: 'var(--primaryFont)',
        background: customSecondary,
        overflow: 'hidden',
        borderTopRightRadius: '40px',
        borderBottomRightRadius: '40px',
        [mTheme.breakpoints.down('sm')]: {
            width: '12em',
        },
    },
});
});

// 2. Style for the menu icon (IoMenuSharp) - Not a MUI component, so we use `styled('div')`
// and apply the styles to the class name it uses.
const StyledMenuIconWrapper = styled('div')(({ theme, muiTheme, customTertiary, customPrimary }) => {
    const mTheme = theme || muiTheme;
    return ({
    // This targets the IoMenuSharp icon class name
    '& .navMenu-icon': {
        fontSize: '2.5rem',
        color: customTertiary,
        cursor: 'pointer',
        transform: 'translateY(-10px)',
        transition: 'color 0.3s',
        '&:hover': {
            color: customPrimary,
        },
        [mTheme.breakpoints.down('sm')]: {
            fontSize: '2.5rem',
        },
        [mTheme.breakpoints.down('xs')]: {
            fontSize: '2rem',
        },
    }
});
});


// 3. Style for the close button icon (CloseIcon)
const StyledCloseIcon = styled(CloseIcon)(({ theme, muiTheme, customPrimary, customTertiary }) => {
    const mTheme = theme || muiTheme;
    return ({
    fontSize: '2rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    color: customPrimary,
    position: 'absolute',
    right: 40,
    top: 40,
    transition: 'color 0.2s',
    '&:hover': {
        color: customTertiary,
    },
    [mTheme.breakpoints.down('sm')]: {
        right: 20,
        top: 20,
    },
});
});

// 4. Style for the individual drawer items (The NavLink div wrappers)
const StyledDrawerItem = styled('div')(({ theme, muiTheme, customSecondary, customPrimary }) => {
    const mTheme = theme || muiTheme;
    return ({
    margin: '2rem auto',
    borderRadius: '78.8418px',
    background: customSecondary,
    color: customPrimary,
    width: '85%',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    padding: '0 30px',
    boxSizing: 'border-box',
    border: `2px solid ${customPrimary}`,
    transition: 'background-color 0.2s, color 0.2s',
    '&:hover': {
        background: customPrimary,
        color: customSecondary,
        // Ensure the border remains visible on hover
        borderColor: customPrimary, 
    },
    [mTheme.breakpoints.down('sm')]: {
        width: '100%',
        padding: '0 25px',
        height: '55px',
    },
});
});

// 5. Style for the links text and icons inside the drawer items
const StyledDrawerLinkText = styled('span')(({ theme, muiTheme }) => {
    const mTheme = theme || muiTheme;
    return ({
    fontFamily: 'var(--primaryFont)',
    width: '50%',
    fontSize: '1.3rem',
    fontWeight: 600,
    [mTheme.breakpoints.down('sm')]: {
        fontSize: '1.125rem',
    },
});
});

const StyledDrawerIcon = styled('div')(({ theme, muiTheme }) => {
    const mTheme = theme || muiTheme;
    return ({
    fontSize: '1.6rem',
    [mTheme.breakpoints.down('sm')]: {
        fontSize: '1.385rem',
    },
});
});

// =========================================================================

function Navbar() {
    // 6. ✅ NEW: Use MUI's useTheme hook to access breakpoints
    const muiTheme = useTheme(); 
    const { theme, setHandleDrawer } = useContext(ThemeContext);
    const [open, setOpen] = useState(false);
    
    // ❌ REMOVED: The entire useStyles block and classes variable assignment.
    // const classes = useStyles(theme);

    const handleDrawerOpen = () => {
        setOpen(true);
        setHandleDrawer();
    };

    const handleDrawerClose = () => {
        setOpen(false);
        setHandleDrawer();
    };

    const shortname = (name) => (name.length > 12 ? name.split(' ')[0] : name);

    // Prepare custom props to pass custom theme colors to styled components
    const customProps = {
        muiTheme, // Pass MUI theme for breakpoints
        customPrimary: theme.primary,
        customSecondary: theme.secondary,
        customTertiary: theme.tertiary,
    };

    return (
        <div className='navbar'>
            <div className='navbar--container'>
                <h1 style={{ color: theme.secondary }}>
                    {shortname(headerData.name)}
                </h1>

                {/* 7. ✅ NEW: Wrap IoMenuSharp in the styled wrapper for styling and add the required class */}
                <StyledMenuIconWrapper {...customProps} >
                    <IoMenuSharp
                        className='navMenu-icon' // The class name used in the styled component
                        onClick={handleDrawerOpen}
                        aria-label='Menu'
                    />
                </StyledMenuIconWrapper>
            </div>

            {/* 8. ✅ NEW: Use StyledDrawer, remove classes.MuiDrawer, and pass custom props */}
            <StyledDrawer
                variant='temporary'
                anchor='left'
                open={open}
                onClose={handleDrawerClose}
                className='drawer'
                disableScrollLock={true}
                {...customProps}
            >
                <div className='div-closebtn'>
                    {/* 9. ✅ NEW: Use StyledCloseIcon and pass custom props */}
                    <StyledCloseIcon
                        onClick={handleDrawerClose}
                        onKeyDown={(e) => {
                            if (e.key === ' ' || e.key === 'Enter') {
                                e.preventDefault();
                                handleDrawerClose();
                            }
                        }}
                        role='button'
                        tabIndex='0'
                        aria-label='Close'
                        {...customProps}
                    />
                </div>

                <div onClick={handleDrawerClose}>
                    <div className='navLink--container'>
                        <Fade left>
                            <NavLink to='/' smooth duration={2000}>
                                {/* 10. ✅ NEW: Use StyledDrawerItem and pass custom props */}
                                <StyledDrawerItem {...customProps}>
                                    {/* 11. ✅ NEW: Use StyledDrawerIcon */}
                                    <StyledDrawerIcon><IoHomeSharp /></StyledDrawerIcon>
                                    {/* 12. ✅ NEW: Use StyledDrawerLinkText */}
                                    <StyledDrawerLinkText {...customProps}>Home</StyledDrawerLinkText>
                                </StyledDrawerItem>
                            </NavLink>
                        </Fade>

                        <Fade left>
                            <NavLink to='/#about' smooth duration={2000}>
                                <StyledDrawerItem {...customProps}>
                                    <StyledDrawerIcon><FaUser /></StyledDrawerIcon>
                                    <StyledDrawerLinkText {...customProps}>About</StyledDrawerLinkText>
                                </StyledDrawerItem>
                            </NavLink>
                        </Fade>

                        <Fade left>
                            <NavLink to='/#resume' smooth duration={2000}>
                                <StyledDrawerItem {...customProps}>
                                    <StyledDrawerIcon><HiDocumentText /></StyledDrawerIcon>
                                    <StyledDrawerLinkText {...customProps}>Resume</StyledDrawerLinkText>
                                </StyledDrawerItem>
                            </NavLink>
                        </Fade>

                        <Fade left>
                            <NavLink to='/#services' smooth duration={2000}>
                                <StyledDrawerItem {...customProps}>
                                    <StyledDrawerIcon><BsFillGearFill /></StyledDrawerIcon>
                                    <StyledDrawerLinkText {...customProps}>Services</StyledDrawerLinkText>
                                </StyledDrawerItem>
                            </NavLink>
                        </Fade>

                        <Fade left>
                            <NavLink to='/#contacts' smooth duration={2000}>
                                <StyledDrawerItem {...customProps}>
                                    <StyledDrawerIcon><MdPhone /></StyledDrawerIcon>
                                    <StyledDrawerLinkText {...customProps}>Contact</StyledDrawerLinkText>
                                </StyledDrawerItem>
                            </NavLink>
                        </Fade>
                    </div>
                </div>
            </StyledDrawer>
        </div>
    );
}

export default Navbar;