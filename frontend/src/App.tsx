import React, { useState, useEffect } from 'react';
import { Pane, Button, Text, Heading, Alert } from 'evergreen-ui';

interface Message {
  message: string;
}

const App: React.FC = () => {
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const fetchMessage = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/hello');
      const data: Message = await response.json();
      setMessage(data.message);
    } catch (error) {
      setMessage('Error connecting to backend');
      console.error('Error fetching message:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMessage();
  }, []);

  return (
    <Pane padding={24}>
      <Heading size={700} marginBottom={16}>
        TypeScript Frontend with Evergreen UI
      </Heading>
      
      <Alert
        intent="success"
        title="Frontend Stack"
        marginBottom={16}
      >
        TypeScript + React + Evergreen UI + Webpack
      </Alert>

      <Pane marginBottom={16}>
        <Text size={500} marginBottom={8} display="block">
          Message from Haskell backend:
        </Text>
        <Text
          size={400}
          color={message.includes('Error') ? 'danger' : 'success'}
          fontWeight={500}
        >
          {message || 'Loading...'}
        </Text>
      </Pane>

      <Button
        appearance="primary"
        onClick={fetchMessage}
        isLoading={loading}
        marginRight={12}
      >
        Refresh Message
      </Button>

      <Button
        appearance="minimal"
        onClick={() => window.open('http://localhost:8080', '_blank')}
      >
        View Backend Page
      </Button>
    </Pane>
  );
};

export default App;