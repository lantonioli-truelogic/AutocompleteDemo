import React from 'react';
import { AutoComplete } from './AutoComplete';
import { fetchSuggestions } from './mockApi/mockApi';

function App() {
  const handleSelect = (selection) => {
    console.log('Selected:', selection);
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1>Autocomplete Search</h1>
      <p>Start typing to search for a country (e.g., "brazil", or type "error" to test errors).</p>

      {/* <AutoComplete */}
      {/*   fetchSuggestions={fetchSuggestions} */}
      {/*   onSelect={handleSelect} */}
      {/* /> */}
    </div>
  );
}

export default App;
