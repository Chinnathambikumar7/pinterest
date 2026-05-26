import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import api, { setAuthToken } from '../lib/api';

const categories = ['inspiration', 'design', 'art', 'travel'];

export default function CreatePost() {
  const router = useRouter();
  const [token, setToken] = useState(null);
  const [message, setMessage] = useState('');
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    image: '',
    category: 'inspiration',
  });

  useEffect(() => {
    const storedToken = typeof window !== 'undefined' ? localStorage.getItem('pinspire_token') : null;
    if (storedToken) {
      setToken(storedToken);
      setAuthToken(storedToken);
    }
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage('');

    const uploadData = new FormData();
    uploadData.append('image', file);

    try {
      const { data } = await api.post('/upload', uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setForm({ ...form, image: data.imageUrl });
      setMessage('Image uploaded successfully.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      router.push('/login');
      return;
    }

    try {
      const post = await api.post('/posts', form).then((res) => res.data);
      router.push(`/post/${post._id}`);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Unable to create post.');
    }
  };

  if (!token) {
    return (
      <Layout title="Create Post">
        <div className="authBox">
          <h2>Login required</h2>
          <p>Sign in to create a visual post and save it to your collection.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Create Post">
      <div className="authBox">
        <h1>Create a new pin</h1>
        {message && <p style={{ color: '#fca5a5' }}>{message}</p>}
        <p style={{ color: '#94a3b8', marginTop: 0 }}>Use a public image URL for your post image. Example: <code style={{ color: '#fff' }}>https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=800&q=80</code></p>
        <form onSubmit={handleSubmit} className="formGroup">
          <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
          <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} rows={4} />
          <label style={{ display: 'grid', gap: '0.5rem' }}>
            Upload image
            <input type="file" accept="image/*" onChange={handleFileChange} />
          </label>
          <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} required />
          {uploading && <p style={{ color: '#cbd5e1' }}>Uploading image…</p>}
          {form.image && (
            <p style={{ color: '#94a3b8' }}>
              Uploaded image URL ready. You can also paste a custom image URL.
            </p>
          )}
          <select name="category" value={form.category} onChange={handleChange}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <button className="primary" type="submit" disabled={!form.title || !form.image}>Publish post</button>
        </form>
      </div>
    </Layout>
  );
}
