import React, { useState } from 'react';
import api from '../services/api';

export default function CommentSection({ taskId, comments = [] }) {
  const [text, setText] = useState('');
  const [localComments, setLocalComments] = useState(comments);

  async function postComment() {
    if (!text.trim()) return;
    try {
      const res = await api.post('/comments', { task: taskId, content: text, author: null }); // author: wire after auth
      setLocalComments(prev => [...prev, res.data]);
      setText('');
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>
      <div style={{ fontSize: 12, color: '#444' }}>
        {localComments?.map(c => <div key={c._id} style={{ marginTop: 6, borderTop: '1px solid #eee', paddingTop: 6 }}>{c.content}</div>)}
      </div>
      <div style={{ marginTop: 6 }}>
        <input value={text} onChange={e => setText(e.target.value)} placeholder="Write a comment" style={{ width: '80%' }} />
        <button onClick={postComment}>Send</button>
      </div>
    </div>
  );
}