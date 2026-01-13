import React, { useState } from 'react';
import { userService } from './api'; // Usamos el servicio corregido

const App = () => {
  const [data, setData] = useState(null);

  const handleRest = async (id) => {
    const result = await userService.getUserRest(id);
    setData(result);
  };

  const handleGraphQL = async (id) => {
    const result = await userService.getUserGraphQL(id);
    setData(result);
  };

  return (
    <div style={{ padding: '40px' }}>
      <h1>Bluetab API Consumer</h1>
      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => handleRest(1)}>Fetch REST (127.0.0.1)</button>
        <button onClick={() => handleGraphQL(1)} style={{ marginLeft: '10px' }}>
          Fetch GraphQL (127.0.0.1)
        </button>
      </div>
      {data && (
        <pre style={{ background: '#f4f4f4', padding: '15px' }}>
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
};

export default App;