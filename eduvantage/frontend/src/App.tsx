import React from 'react';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-primary text-white p-4 shadow-lg">
        <h1 className="text-3xl font-bold">EduVantageAI Dashboard</h1>
        <p className="text-secondary mt-2">AI-Powered Academic Scheduling System</p>
      </header>
      <main className="p-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Phase 1 Test - Tailwind Working!</h2>
          <p>Frontend setup complete. Now fix PostgreSQL for backend.</p>
        </div>
      </main>
    </div>
  );
}

export default App;