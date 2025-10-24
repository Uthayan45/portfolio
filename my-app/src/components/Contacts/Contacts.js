import React, { useContext, useState, useEffect } from 'react';
import { Snackbar, IconButton, SnackbarContent } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import axios from 'axios';
import isEmail from 'validator/lib/isEmail';
import { styled } from '@mui/material/styles';
import {
    FaTwitter,
    FaLinkedinIn,
    FaGithub,
    FaInstagram,
} from 'react-icons/fa';
import { AiOutlineSend, AiOutlineCheckCircle } from 'react-icons/ai';
import { FiPhone, FiAtSign } from 'react-icons/fi';
import { HiOutlineLocationMarker } from 'react-icons/hi';
import { ThemeContext } from '../../contexts/ThemeContext';
import { socialsData } from '../../data/socialsData';
import { contactsData } from '../../data/contactsData';
import './Contacts.css';

// EmailJS browser SDK URL
const EMAILJS_SDK_URL = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';

// =========================================================================
// STYLED COMPONENTS (No changes here, keeping your original styles)
// =========================================================================
// ... (Your styled components remain here, unchanged for brevity)
const StyledInput = styled('input')(({ theme80, themeSecondary, themeTertiary, theme600 }) => ({
    border: `4px solid ${theme80}`,
    backgroundColor: themeSecondary,
    color: themeTertiary,
    fontFamily: 'var(--primaryFont)',
    fontWeight: 500,
    transition: 'border 0.2s ease-in-out',
    padding: '10px 20px',
    borderRadius: '20px',
    '&:focus': {
        border: `4px solid ${theme600}`,
        outline: 'none',
    },
}));

const StyledMessage = styled('textarea')(({ theme80, themeSecondary, themeTertiary, theme600 }) => ({
    border: `4px solid ${theme80}`,
    backgroundColor: themeSecondary,
    color: themeTertiary,
    fontFamily: 'var(--primaryFont)',
    fontWeight: 500,
    transition: 'border 0.2s ease-in-out',
    padding: '10px 20px',
    borderRadius: '20px',
    minHeight: '150px',
    '&:focus': {
        border: `4px solid ${theme600}`,
        outline: 'none',
    },
}));

const StyledLabel = styled('label')(({ themeSecondary, themePrimary }) => ({
    backgroundColor: themeSecondary,
    color: themePrimary,
    fontFamily: 'var(--primaryFont)',
    fontWeight: 600,
    fontSize: '0.9rem',
    padding: '0 5px',
    transform: 'translate(25px,50%)',
    display: 'inline-flex',
    zIndex: 10,
}));

const StyledSocialIcon = styled('a')(({ themePrimary, themeSecondary, themeTertiary }) => ({
    width: '45px',
    height: '45px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '21px',
    backgroundColor: themePrimary,
    color: themeSecondary,
    transition: '250ms ease-in-out',
    '&:hover': {
        transform: 'scale(1.1)',
        color: themeSecondary,
        backgroundColor: themeTertiary,
    },
}));

const StyledDetailsIcon = styled('div')(({ themePrimary, themeSecondary, themeTertiary }) => ({
    backgroundColor: themePrimary,
    color: themeSecondary,
    borderRadius: '50%',
    width: '45px',
    height: '45px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '23px',
    transition: '250ms ease-in-out',
    flexShrink: 0,
    '&:hover': {
        transform: 'scale(1.1)',
        color: themeSecondary,
        backgroundColor: themeTertiary,
    },
}));

const StyledSubmitBtn = styled('button')(({ themePrimary, themeSecondary, themeTertiary }) => ({
    backgroundColor: themePrimary,
    color: themeSecondary,
    transition: '250ms ease-in-out',
    padding: '12px 30px',
    borderRadius: '50px',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1rem',
    textTransform: 'uppercase',
    fontWeight: 600,
    '&:hover': {
        transform: 'scale(1.08)',
        color: themeSecondary,
        backgroundColor: themeTertiary,
    },
    '& p': {
        marginRight: '10px',
    },
}));
// =========================================================================
// CONTACTS COMPONENT
// =========================================================================

function Contacts() {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [success, setSuccess] = useState(false);
    const [errMsg, setErrMsg] = useState('');

    const { theme } = useContext(ThemeContext);
    
    // Pass theme properties to styled components
    const themeProps = {
        themePrimary: theme.primary,
        themeSecondary: theme.secondary,
        themeTertiary: theme.tertiary,
        theme80: theme.primary80,
        theme600: theme.primary600,
    };

    // Load EmailJS SDK and initialize
    useEffect(() => {
        // Check if EmailJS is configured and not already initialized
        if (contactsData.emailJS.useEmailJS && contactsData.emailJS.userId) {
            
            // Check if the global 'emailjs' object is available
            if (window.emailjs && window.emailjs.init) {
                // If the SDK is already loaded (e.g., from a previous render), initialize it if not yet done
                 if (!window.emailjs._inited) {
                    window.emailjs.init(contactsData.emailJS.userId);
                    console.log('EmailJS re-initialized');
                }
                return; // Exit if already initialized or can be initialized directly
            }

            // Dynamically load the script only if not available
            const script = document.createElement('script');
            script.src = EMAILJS_SDK_URL;
            script.async = true;

            script.onload = () => {
                if (window.emailjs && window.emailjs.init) {
                    window.emailjs.init(contactsData.emailJS.userId);
                    console.log('EmailJS initialized successfully');
                } else {
                    console.error('EmailJS object not available after script load.');
                    setErrMsg('Failed to load email service. Please try again later.');
                }
            };

            script.onerror = () => {
                console.error('Failed to load EmailJS SDK');
                setErrMsg('Failed to load email service. Please try again later.');
            };

            document.body.appendChild(script);
            
            // Cleanup function to remove the script when the component unmounts
            return () => {
                if (script.parentNode) {
                    script.parentNode.removeChild(script);
                }
            };
        }
    }, []); // Empty dependency array ensures this runs only once after the initial render

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setOpen(false);
    };

    const handleContactForm = (e) => {
        e.preventDefault();
        setSuccess(false);

        // Validation
        if (!name || !email || !message) {
            setErrMsg('Please fill in all fields');
            setOpen(true);
            return;
        }

        if (!isEmail(email)) {
            setErrMsg('Please enter a valid email address');
            setOpen(true);
            return;
        }

        // EmailJS Implementation
        if (
            contactsData.emailJS.useEmailJS &&
            window.emailjs && 
            window.emailjs.send && // Ensure the send function is available
            contactsData.emailJS.serviceId &&
            contactsData.emailJS.templateId
        ) {
            // *** EmailJS Template Parameters:
            // The object keys here MUST match the dynamic variables you use in your EmailJS template (e.g., {{from_name}}, {{message}}).
            const templateParams = {
                from_name: name,
                from_email: email,
                message: message,
                // These are helpful but ensure they match your template variables too, if used:
                to_email: contactsData.email, 
                reply_to: email,             
                subject: `New Contact Form Message from ${name}`,
                time: new Date().toLocaleString()
            };

            console.log('Attempting to send email with params:', templateParams);

            window.emailjs.send(
                contactsData.emailJS.serviceId,
                contactsData.emailJS.templateId,
                templateParams
            )
            .then((response) => {
                console.log('EmailJS SUCCESS!', response);
                setSuccess(true);
                setErrMsg('Message sent successfully! We will get back to you soon.');
                setOpen(true);
                // Clear the form fields on success
                setName('');
                setEmail('');
                setMessage('');
            })
            .catch((error) => {
                console.error('EmailJS ERROR:', error);
                // A common EmailJS error is a 400 status if the Public Key/UserID is missing or wrong.
                setErrMsg(`Failed to send message: ${error.text || 'Check console for details.'}`);
                setOpen(true);
            });
        } 
        // Fallback to Google Sheets
        else if (contactsData.sheetAPI && contactsData.sheetAPI.length > 0) {
            axios.post(contactsData.sheetAPI, {
                name: name,
                email: email,
                message: message,
            })
            .then((res) => {
                setSuccess(true);
                setErrMsg('Message sent successfully!');
                setOpen(true);
                setName('');
                setEmail('');
                setMessage('');
            })
            .catch((err) => {
                console.error('Sheet API error:', err);
                setErrMsg('Failed to send message. Please try again.');
                setOpen(true);
            });
        } 
        // Final fallback - Mailto
        else {
            const mailto = `mailto:${contactsData.email}?subject=Message from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
            window.location.href = mailto;
            setSuccess(true);
            setErrMsg('Opening your email client...');
            setOpen(true);
            setName('');
            setEmail('');
            setMessage('');
        }
    };

    // Minor correction for class name typo: classNa me='contacts--img' -> className='contacts--img'

    return (
        <div
            className='contacts'
            id='contacts'
            style={{ backgroundColor: theme.secondary }}
        >
            <div className='contacts--container'>
                <h1 style={{ color: theme.primary }}>Contact Me</h1>
                <div className='contacts-body'>
                    <div className='contacts-form'>
                        <form onSubmit={handleContactForm}>
                            <div className='input-container'>
                                <StyledLabel htmlFor='Name' {...themeProps}>
                                    Name
                                </StyledLabel>
                                <StyledInput
                                    placeholder='Your Name'
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    type='text'
                                    name='Name'
                                    className='form-input'
                                    {...themeProps}
                                />
                            </div>
                            <div className='input-container'>
                                <StyledLabel htmlFor='Email' {...themeProps}>
                                    Email
                                </StyledLabel>
                                <StyledInput
                                    placeholder='your.email@example.com'
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    type='email'
                                    name='Email'
                                    className='form-input'
                                    {...themeProps}
                                />
                            </div>
                            <div className='input-container'>
                                <StyledLabel htmlFor='Message' {...themeProps}>
                                    Message
                                </StyledLabel>
                                <StyledMessage
                                    placeholder='Type your message here...'
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    name='Message'
                                    className='form-message'
                                    rows='5'
                                    {...themeProps}
                                />
                            </div>

                            <div className='submit-btn'>
                                <StyledSubmitBtn
                                    type='submit'
                                    {...themeProps}
                                    disabled={!name || !email || !message}
                                >
                                    <p>{!success ? 'Send Message' : 'Message Sent!'}</p>
                                    <div className='submit-icon'>
                                        <AiOutlineSend
                                            className='send-icon'
                                            style={{
                                                animation: !success ? 'initial' : 'fly 0.8s linear both',
                                                position: success ? 'absolute' : 'initial',
                                            }}
                                        />
                                        <AiOutlineCheckCircle
                                            className='success-icon'
                                            style={{
                                                display: !success ? 'none' : 'inline-flex',
                                                opacity: !success ? '0' : '1',
                                            }}
                                        />
                                    </div>
                                </StyledSubmitBtn>
                            </div>
                        </form>
                        <Snackbar
                            anchorOrigin={{
                                vertical: 'top',
                                horizontal: 'center',
                            }}
                            open={open}
                            autoHideDuration={6000}
                            onClose={handleClose}
                        >
                            <SnackbarContent
                                action={
                                    <IconButton
                                        size='small'
                                        aria-label='close'
                                        color='inherit'
                                        onClick={handleClose}
                                    >
                                        <CloseIcon fontSize='small' />
                                    </IconButton>
                                }
                                style={{
                                    backgroundColor: theme.primary,
                                    color: theme.secondary,
                                    fontFamily: 'var(--primaryFont)',
                                    fontWeight: 500,
                                }}
                                message={errMsg}
                            />
                        </Snackbar>
                    </div>

                    <div className='contacts-details'>
                        <a
                            href={`mailto:${contactsData.email}`}
                            className='personal-details'
                        >
                            <StyledDetailsIcon {...themeProps}>
                                <FiAtSign />
                            </StyledDetailsIcon>
                            <p style={{ color: theme.tertiary }}>
                                {contactsData.email}
                            </p>
                        </a>
                        <a
                            href={`tel:${contactsData.phone}`}
                            className='personal-details'
                        >
                            <StyledDetailsIcon {...themeProps}>
                                <FiPhone />
                            </StyledDetailsIcon>
                            <p style={{ color: theme.tertiary }}>
                                {contactsData.phone}
                            </p>
                        </a>
                        <div className='personal-details'>
                            <StyledDetailsIcon {...themeProps}>
                                <HiOutlineLocationMarker />
                            </StyledDetailsIcon>
                            <p style={{ color: theme.tertiary }}>
                                {contactsData.address}
                            </p>
                        </div>

                        <div className='socialmedia-icons'>
                            {socialsData.twitter && (
                                <StyledSocialIcon
                                    href={socialsData.twitter}
                                    target='_blank'
                                    rel='noreferrer'
                                    {...themeProps}
                                >
                                    <FaTwitter aria-label='Twitter' />
                                </StyledSocialIcon>
                            )}
                            {socialsData.linkedIn && (
                                <StyledSocialIcon
                                    href={socialsData.linkedIn}
                                    target='_blank'
                                    rel='noreferrer'
                                    {...themeProps}
                                >
                                    <FaLinkedinIn aria-label='LinkedIn' />
                                </StyledSocialIcon>
                            )}
                            {socialsData.github && (
                                <StyledSocialIcon
                                    href={socialsData.github}
                                    target='_blank'
                                    rel='noreferrer'
                                    {...themeProps}
                                >
                                    <FaGithub aria-label='GitHub' />
                                </StyledSocialIcon>
                            )}
                            {socialsData.instagram && (
                                <StyledSocialIcon
                                    href={socialsData.instagram}
                                    target='_blank'
                                    rel='noreferrer'
                                    {...themeProps}
                                >
                                    <FaInstagram aria-label='Instagram' />
                                </StyledSocialIcon>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {/* CORRECTED TYPO HERE */}
            <img
                src={theme.contactsimg}
                alt='contacts'
                className='contacts--img'
            />
        </div>
    );
}
export default Contacts;