import useSWR from 'swr';
import Layout from '../components/Layout';
import api, { fetcher, setAuthToken } from '../lib/api';
import { useEffect, useState } from 'react';

export default function Profile() {
  const [token, setToken] = useState(null);
  const { data, error, mutate } = useSWR(token ? '/users/me' : null, fetcher);

  useEffect(() => {
    const storedToken = typeof window !== 'undefined' ? localStorage.getItem('pinspire_token') : null;
    if (storedToken) {
      setToken(storedToken);
      setAuthToken(storedToken);
    }
  }, []);

  const user = data?.user;
  const posts = data?.posts || [];

  const handleDelete = async (postId) => {
    if (!confirm('Delete this post?')) return;
    try {
      await api.delete(`/posts/${postId}`);
      mutate();
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  if (!token) {
    return (
      <Layout title="Profile">
        <div className="authBox">
          <h2>Login required</h2>
          <p>Access your profile, saved posts and curated collection after signing in.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Profile">
      {error && <p>Unable to load profile.</p>}
      {user ? (
        <div className="profileHeader">
          <h2>{user.name}</h2>
          <p>{user.bio}</p>
          <p>{user.email}</p>
          <div className="gridSection">
            <h3>Your posts</h3>
            <div className="feedGrid">
              {posts.length ? posts.map((post) => (
                <div key={post._id} className="postCard">
                  <img src={post.image} alt={post.title} />
                  <div className="postInfo">
                    <h3>{post.title}</h3>
                    <button
                      type="button"
                      className="pill"
                      onClick={() => handleDelete(post._id)}
                      style={{ marginTop: '0.75rem' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )) : <p>No posts yet. Create one from the Create page.</p>}
            </div>
          </div>
          <div className="gridSection">
            <h3>Saved posts</h3>
            <div className="feedGrid">
              {user.savedPosts?.length ? user.savedPosts.map((post) => (
                <div key={post._id} className="postCard">
                  <img src={post.image} alt={post.title} />
                  <div className="postInfo">
                    <h3>{post.title}</h3>
                  </div>
                </div>
              )) : <p>No saved posts yet.</p>}
            </div>
          </div>
        </div>
      ) : (
        <p>Loading profile…</p>
      )}
    </Layout>
  );
}
