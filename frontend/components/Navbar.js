import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('pinspire_user') : null;
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const logout = () => {
    localStorage.removeItem('pinspire_token');
    localStorage.removeItem('pinspire_user');
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <header className="navbar">
      <div className="brand">
        <Link href="/">Pinspire</Link>
      </div>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/profile">Profile</Link>
        {user ? <Link href="/create">Create</Link> : null}
        {!user ? (
          <>
            <Link href="/register">Register</Link>
            <Link href="/login">Login</Link>
          </>
        ) : (
          <button className="navAction" onClick={logout}>Logout</button>
        )}
      </nav>
    </header>
  );
}
