import React, { useEffect, useState } from 'react';
const empty = { title: '', description: '', status: 'Todo', priority: 'Medium', dueDate: '' };
export default function TaskForm({ initial, onSave, onCancel, busy }) {
  const [form, setForm] = useState(empty);
  useEffect(() => { setForm(initial ? { ...empty, ...initial, dueDate: initial.dueDate ? initial.dueDate.slice(0,10) : '' } : empty); }, [initial]);
  function change(e) { setForm(v => ({ ...v, [e.target.name]: e.target.value })); }
  function submit(e) { e.preventDefault(); onSave({ ...form, dueDate: form.dueDate || null }); }
  return <form className="task-form" onSubmit={submit}>
    <label>Task title<input name="title" value={form.title} onChange={change} maxLength="120" required placeholder="e.g. Finish Sprint 15 CRUD" /></label>
    <label>Description<textarea name="description" value={form.description} onChange={change} rows="3" placeholder="Add a few details..." /></label>
    <div className="form-grid"><label>Status<select name="status" value={form.status} onChange={change}><option>Todo</option><option>In Progress</option><option>Completed</option></select></label><label>Priority<select name="priority" value={form.priority} onChange={change}><option>Low</option><option>Medium</option><option>High</option></select></label></div>
    <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={change}/></label>
    <div className="form-actions"><button className="btn primary" disabled={busy}>{busy ? 'Saving...' : initial ? 'Save changes' : 'Add task'}</button><button type="button" className="btn ghost" onClick={onCancel}>Cancel</button></div>
  </form>;
}
