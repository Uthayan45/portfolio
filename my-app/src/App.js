import React, { useContext } from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import { ThemeContext } from './contexts/ThemeContext';
import { Main, ProjectPage } from './pages';
import { BackToTop } from './components';
import ScrollToTop from './utils/ScrollToTop';

import './App.css';

function App() {
  const { theme } = useContext(ThemeContext);

  // Create an MUI theme from your custom ThemeContext values
  const muiTheme = createTheme({
    palette: {
      mode: theme.mode || 'light',
      background: {
        default: theme.background || '#ffffff',
      },
      text: {
        primary: theme.color || '#000000',
      },
    },
  });

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <div className="app" style={{ backgroundColor: theme.background, color: theme.color }}>
        <Router>
          <ScrollToTop />
          <Switch>
            <Route path="/" exact component={Main} />
            <Route path="/projects" exact component={ProjectPage} />
            <Redirect to="/" />
          </Switch>
        </Router>
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}

export default App;
