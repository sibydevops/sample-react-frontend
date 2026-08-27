import React, { useState } from 'react';

function App() {
  const [username, setUsername] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // VULNERABILITY: XSS via dangerouslySetInnerHTML
  const renderWelcome = () => {
    return { __html: `<h1>Welcome, ${username}!</h1>` };
  };

  // VULNERABILITY: DOM XSS
  const handleSearch = () => {
    const url = `https://api.example.com/search?q=${searchQuery}`;
    window.location.href = url;
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Sample React App</h1>
        
        {/* VULNERABILITY: XSS */}
        <div dangerouslySetInnerHTML={renderWelcome()} />

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>

        {/* VULNERABILITY: Insecure iframe */}
        <iframe 
          src="http://untrusted-site.com/widget"
          title="Widget"
          sandbox=""
        />
      </header>
    </div>
  );
}

export default App;