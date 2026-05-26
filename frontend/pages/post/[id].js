import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import Layout from '../../components/Layout';
import api, { fetcher, setAuthToken } from '../../lib/api';

export default function PostDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { data: post, error } = useSWR(id ? `/posts/${id}` : null, fetcher);
  const [postData, setPostData] = useState(post);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');
  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    if (post) setPostData(post);
  }, [post]);

  useEffect(() => {
    const storedToken = typeof window !== 'undefined' ? localStorage.getItem('pinspire_token') : null;
    const storedUser = typeof window !== 'undefined' ? localStorage.getItem('pinspire_user') : null;
    if (storedToken) {
      setToken(storedToken);
      setAuthToken(storedToken);
    }
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleAction = async (path) => {
    if (!token) {
      router.push('/login');
      return;
    }
    try {
      const updated = await api.post(`/posts/${id}/${path}`).then((res) => res.data);
      setPostData(updated.post || updated);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Action failed');
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!token) {
      router.push('/login');
      return;
    }
    try {
      const updated = await api.post(`/posts/${id}/comment`, { text: comment }).then((res) => res.data);
      setPostData(updated);
      setComment('');
      setMessage('Comment added');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Unable to add comment');
    }
  };

  const handleDelete = async () => {
    if (!token) {
      router.push('/login');
      return;
    }
    if (!confirm('Delete this post?')) return;

    try {
      await api.delete(`/posts/${id}`);
      router.push('/');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Unable to delete post');
    }
  };

  const isLiked = postData?.likes?.includes(user?.id || user?._id);
  const currentUserId = user?.id || user?._id;
  useEffect(() => {
    setIsOwner(Boolean(currentUserId && postData?.postedBy && (postData.postedBy._id || postData.postedBy).toString() === currentUserId.toString()));
  }, [currentUserId, postData]);

  if (error) return <Layout title="Post">Unable to load post.</Layout>;
  if (!postData) return <Layout title="Post"><p>Loading…</p></Layout>;

  return (
    <Layout title={postData.title}>
      <div className="authBox" style={{ padding: '0', overflow: 'hidden' }}>
        <img
          src={postData.image}
          alt={postData.title}
          style={{ width: '100%', maxHeight: '520px', objectFit: 'cover' }}
          onError={(event) => {
            event.currentTarget.src = 'https://via.placeholder.com/1200x520?text=No+image+available';
          }}
        />
        <div style={{ padding: '1.5rem' }}>
          <h1>{postData.title}</h1>
          <p>{postData.description || 'A creative visual idea shared by the community.'}</p>
          <div className="meta" style={{ marginTop: '1rem' }}>
            <span>{postData.category}</span>
            <span>{postData.likes?.length || 0} likes</span>
            <span>{new Date(postData.createdAt).toLocaleDateString()}</span>
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            <button className="primary" type="button" onClick={() => handleAction('like')}>
              {isLiked ? 'Unlike' : 'Like'}
            </button>
            <button className="primary" type="button" onClick={() => handleAction('save')}>
              Save
            </button>
            {isOwner && (
              <button className="primary" type="button" onClick={handleDelete} style={{ background: '#ef4444' }}>
                Delete post
              </button>
            )}
          </div>
          {message && <p style={{ marginTop: '1rem', color: '#c7d2fe' }}>{message}</p>}
          <form onSubmit={handleComment} className="formGroup" style={{ marginTop: '1.5rem' }}>
            <textarea
              rows={3}
              placeholder="Leave a comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <button className="primary" type="submit">Post comment</button>
          </form>
          <div style={{ marginTop: '1.5rem' }}>
            <h3>Comments</h3>
            {postData.comments.length ? (
              postData.comments.map((item, index) => (
                <div key={index} style={{ marginBottom: '1rem' }}>
                  <p style={{ margin: 0, color: '#e2e8f0' }}>{item.text}</p>
                  <small style={{ color: '#94a3b8' }}>{new Date(item.createdAt).toLocaleDateString()}</small>
                </div>
              ))
            ) : (
              <p style={{ color: '#94a3b8' }}>No comments yet.</p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
