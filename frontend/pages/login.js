import { useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import api, { setAuthToken } from '../lib/api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', form);
      localStorage.setItem('pinspire_token', data.token);
      localStorage.setItem('pinspire_user', JSON.stringify(data.user));
      setAuthToken(data.token);
      router.push('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to login');
    }
  };

  return (
    <Layout title="Login">
      <div className="authBox">
        <h1>Login</h1>
        {error && <p style={{ color: '#fca5a5' }}>{error}</p>}
        <form onSubmit={handleSubmit} className="formGroup">
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          <button className="primary" type="submit">Continue</button>
        </form>
      </div>
    </Layout>
  );
}
