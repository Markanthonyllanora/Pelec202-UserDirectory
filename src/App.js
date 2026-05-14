import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch');
        }

        const data = await response.json();

        setUsers(data.slice(0, 5));
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <h2 className="loading">Loading users...</h2>;
  }

  if (error) {
    return <h2 className="loading">Failed to fetch users.</h2>;
  }

  return (
    <div className="container">
      <div className="header">
        <h1 className="title">User Directory</h1>
        <h2 className="subtitle">Mark Anthony P. Llanora</h2>
        <h3 className="subtitle">BSIT-2A</h3>
      </div>

      <div className="card-container">
        {users.map((user) => (
          <div key={user.id} className="card">
            <div className="avatar">
              {user.name.charAt(0)}
            </div>

            <h2 className="name">{user.name}</h2>

            <p className="info">
              📧 {user.email}
            </p>

            <p className="company">
              🏢 {user.company?.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;