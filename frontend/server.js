const express = require('express');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const path = require('path');

const app = express();
const port = 3001;

app.use(express.json());

// Endpoint to render React components
app.post('/render', (req, res) => {
  try {
    const { component, props = {} } = req.body;
    
    // Simple component rendering
    let reactElement;
    
    switch (component) {
      case 'HelloWorld':
        reactElement = React.createElement('div', {
          style: { padding: '20px', fontFamily: 'Arial' }
        }, [
          React.createElement('h1', { key: 'title' }, 'Hello from React!'),
          React.createElement('p', { key: 'message' }, props.message || 'This is a React component rendered server-side'),
          React.createElement('p', { key: 'info' }, 'Called from Haskell backend')
        ]);
        break;
      
      case 'UserCard':
        reactElement = React.createElement('div', {
          style: { 
            border: '1px solid #ccc', 
            padding: '15px', 
            borderRadius: '8px',
            maxWidth: '300px'
          }
        }, [
          React.createElement('h2', { key: 'name' }, props.name || 'Unknown User'),
          React.createElement('p', { key: 'email' }, `Email: ${props.email || 'No email'}`),
          React.createElement('p', { key: 'role' }, `Role: ${props.role || 'User'}`)
        ]);
        break;
      
      default:
        reactElement = React.createElement('div', {}, 'Component not found');
    }
    
    const html = ReactDOMServer.renderToString(reactElement);
    res.json({ html });
  } catch (error) {
    console.error('Rendering error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'React SSR Server' });
});

app.listen(port, () => {
  console.log(`React SSR server running on http://localhost:${port}`);
});