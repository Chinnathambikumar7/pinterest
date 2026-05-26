import { useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import api, { setAuthToken } from '../lib/api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/register', form);
      localStorage.setItem('pinspire_token', data.token);
      localStorage.setItem('pinspire_user', JSON.stringify(data.user));
      setAuthToken(data.token);
      router.push('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to register');
    }
  };

  return (
    <Layout title="Register">
      <div className="authBox">
        <h1>Create account</h1>
        {error && <p style={{ color: '#fca5a5' }}>{error}</p>}
        <form onSubmit={handleSubmit} className="formGroup">
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          <button className="primary" type="submit">Create account</button>
        </form>
      </div>
    </Layout>
  );
}
