import React from 'react';
import CommentSection from './CommentSection';

export default function TaskCard({ task, onChangeStatus }) {
  return (
    <div style={{ background: 'white', padding: 8, borderRadius: 6, marginBottom: 8, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <strong>{task.title}</strong>
        <span style={{ fontSize: 12, color: '#666' }}>{task.priority}</span>
      </div>
      <p style={{ margin: '6px 0' }}>{task.description?.slice(0, 140)}</p>
      <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
        <button onClick={() => onChangeStatus('todo')}>To Do</button>
        <button onClick={() => onChangeStatus('in-progress')}>In Progress</button>
        <button onClick={() => onChangeStatus('done')}>Done</button>
      </div>
      <CommentSection taskId={task._id} comments={task.comments} />
    </div>
  );
}