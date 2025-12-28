import React, { useEffect, useState } from 'react';
import api from '../services/api';
import TaskCard from './TaskCard';

// Note: for production drag-and-drop, integrate react-beautiful-dnd or @dnd-kit
const DEFAULT_COLUMNS = [
  { key: 'backlog', title: 'Backlog' },
  { key: 'todo', title: 'To Do' },
  { key: 'in-progress', title: 'In Progress' },
  { key: 'review', title: 'Review' },
  { key: 'done', title: 'Done' },
];

export default function KanbanBoard({ projectId }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => { fetchTasks(); }, [projectId]);

  async function fetchTasks() {
    try {
      const res = await api.get('/tasks', { params: projectId ? { project: projectId } : {} });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function moveTask(taskId, status) {
    try {
      await api.post(`/tasks/${taskId}/move`, { status });
      setTasks(prev => prev.map(t => t._id === taskId ? { ...t, status } : t));
    } catch (err) {
      console.error(err);
    }
  }

  const byColumn = DEFAULT_COLUMNS.reduce((acc, c) => ({ ...acc, [c.key]: tasks.filter(t => t.status === c.key) }), {});

  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
      {DEFAULT_COLUMNS.map(col => (
        <div key={col.key} style={{ width: 280, background: '#fafafa', padding: 8, borderRadius: 6 }}>
          <h4>{col.title} ({byColumn[col.key]?.length || 0})</h4>
          <div>
            {byColumn[col.key]?.map(task => (
              <TaskCard key={task._id} task={task} onChangeStatus={(s) => moveTask(task._id, s)} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}