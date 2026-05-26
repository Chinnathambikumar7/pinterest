import Link from 'next/link';
import { useEffect, useState } from 'react';
import api, { setAuthToken } from '../lib/api';

export default function PostCard({ post }) {
  const [likes, setLikes] = useState(post.likes?.length || 0);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const storedToken = typeof window !== 'undefined' ? localStorage.getItem('pinspire_token') : null;
    const storedUser = typeof window !== 'undefined' ? localStorage.getItem('pinspire_user') : null;
    if (storedToken) {
      setToken(storedToken);
      setAuthToken(storedToken);
    }
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUserId(parsed.id || parsed._id);
    }
    setLikes(post.likes?.length || 0);
  }, [post]);

  useEffect(() => {
    setLiked(userId ? post.likes?.some((item) => item.toString() === userId) : false);
  }, [userId, post.likes]);

  const handleAction = async (path) => {
    if (!token) {
      window.location.href = '/login';
      return;
    }

    try {
      const response = await api.post(`/posts/${post._id}/${path}`);
      const data = response.data;
      if (path === 'like') {
        setLikes(data.likes?.length || 0);
        setLiked(data.likes?.some((item) => item.toString() === userId));
      }
      if (path === 'save') {
        setSaved(data.saved);
      }
    } catch (error) {
      console.error('Action failed', error);
    }
  };

  return (
    <article className="postCard">
      <div className="postCardRibbon">
        <span>{post.category}</span>
        <span>{likes} likes</span>
      </div>
      <Link href={`/post/${post._id}`}>
        <img
          src={imageError ? 'https://via.placeholder.com/800x520?text=No+image+available' : post.image}
          alt={post.title}
          onError={() => setImageError(true)}
        />
      </Link>
      <div className="postInfo">
        <h3>{post.title}</h3>
        <p>{post.description || 'Fresh visual inspiration.'}</p>
        <div className="meta">
          <button type="button" className="pill" onClick={() => handleAction('like')}>
            {liked ? 'Unlike' : 'Like'}
          </button>
          <button type="button" className="pill" onClick={() => handleAction('save')}>
            {saved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
    </article>
  );
}
