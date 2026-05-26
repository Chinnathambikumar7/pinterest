import '../styles/globals.css';
import { useEffect } from 'react';
import { setAuthToken } from '../lib/api';

export default function App({ Component, pageProps }) {
  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('pinspire_token') : null;
    if (token) setAuthToken(token);
  }, []);

  return <Component {...pageProps} />;
}
