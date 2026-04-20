import { useState } from 'react';

function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const renderField = (key, value) => {
    if (Array.isArray(value)) {
      return value.join(', ');
    }
    return String(value);
  };

  const sendQuery = async (event) => {
    event.preventDefault();
    if (!query.trim()) {
      return;
    }

    setLoading(true);
    setError(null);
    setResults([]);

    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      const data = await response.json();
      if (data.status === 'success') {
        setResults(data.results);
        setTotal(data.total || data.results.length);
        setQuery('');
      } else {
        setError(data.message || 'Error searching documents.');
      }
    } catch (err) {
      setError('Failed to reach backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>MCP Solr Search Assistant</h1>
        <p>Enter a query to search Solr documents and view structured results.</p>
      </header>

      <main className="chat-panel">
        <form className="input-row" onSubmit={sendQuery}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Solr documents..."
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {error && <div className="error">{error}</div>}

        <section className="results-panel">
          <div className="results-header">
            <h2>Search Results</h2>
            <span>{total} documents found</span>
          </div>

          {results.length === 0 && !loading && (
            <div className="empty-state">Enter a query to see Solr document results.</div>
          )}

          <div className="result-grid">
            {results.map((doc, index) => (
              <article key={index} className="result-card">
                <div className="result-title">
                  <strong>{doc.document_title || doc.id || `Document ${index + 1}`}</strong>
                </div>
                <div className="result-meta">
                  {doc.file_type && <span>{doc.file_type}</span>}
                  {doc.document_number && <span>{doc.document_number}</span>}
                </div>
                <div className="result-body">
                  {Object.entries(doc)
                    .filter(([key]) => !['id', 'document_title', 'file_type', 'document_number'].includes(key))
                    .slice(0, 6)
                    .map(([key, value]) => (
                      <p key={key}>
                        <strong>{key.replace(/_/g, ' ')}:</strong> {renderField(key, value)}
                      </p>
                    ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
