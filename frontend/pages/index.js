import { useState } from 'react';
import useSWR from 'swr';
import Layout from '../components/Layout';
import PostCard from '../components/PostCard';
import { fetcher } from '../lib/api';

const categories = ['all', 'inspiration', 'design', 'art', 'travel'];

export default function Home() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const { data: posts, error } = useSWR('/posts', fetcher, { refreshInterval: 5000 });
  const searchValue = search.trim().toLowerCase();

  const filtered = posts?.filter((post) => {
    const matchesCategory = category === 'all' || post.category === category;
    const matchesSearch =
      !searchValue ||
      post.title?.toLowerCase().includes(searchValue) ||
      post.description?.toLowerCase().includes(searchValue) ||
      post.category?.toLowerCase().includes(searchValue);
    return matchesCategory && matchesSearch;
  }) || [];

  const loading = !posts && !error;

  return (
    <Layout title="Discover">
      <section className="hero">
        <div className="authBox" style={{ background: 'transparent', boxShadow: 'none' }}>
          <h1>Discover visual stories, collections, and ideas.</h1>
          <p>Explore trending posts, save favorites, and manage your creative profile.</p>
          <div style={{ marginTop: '1rem' }}>
            <a href="/register" className="primary" style={{ display: 'inline-block', textAlign: 'center' }}>
              Create account
            </a>
          </div>
        </div>
      </section>
      <div className="authBox" style={{ marginBottom: '1.5rem' }}>
        <div className="formGroup">
          <input
            placeholder="Search posts"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
      </div>
      {error && <p>Failed to load posts.</p>}
      {loading && <p style={{ color: '#cbd5e1' }}>Loading posts...</p>}
      <div className="feedGrid">
        {!loading && filtered.length > 0 ? (
          filtered.map((post) => <PostCard key={post._id} post={post} />)
        ) : null}
        {!loading && !error && filtered.length === 0 ? (
          <p style={{ color: '#cbd5e1', gridColumn: '1/-1' }}>No posts matched your search.</p>
        ) : null}
      </div>
    </Layout>
  );
}
