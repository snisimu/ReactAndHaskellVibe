import React, { useState, useEffect } from 'react';

interface Message {
  message: string;
}

const App: React.FC = () => {
  const [haskellMessage, setHaskellMessage] = useState<string>('Loading...');

  useEffect(() => {
    fetch('/api/hello')
      .then(response => response.json())
      .then((data: Message) => {
        setHaskellMessage(data.message);
      })
      .catch(error => {
        console.error('Error fetching from Haskell backend:', error);
        setHaskellMessage('Error connecting to Haskell backend');
      });
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>React + Haskell Integration</h1>
      <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px 0' }}>
        <h2>Message from Haskell Backend:</h2>
        <p style={{ color: '#333', fontWeight: 'bold' }}>{haskellMessage}</p>
      </div>
      <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px 0' }}>
        <h2>React Component Features:</h2>
        <ul>
          <li>✅ Calls Haskell API endpoints</li>
          <li>✅ TypeScript integration</li>
          <li>✅ Real-time data fetching</li>
          <li>✅ Error handling</li>
        </ul>
      </div>
    </div>
  );
};

export default App;