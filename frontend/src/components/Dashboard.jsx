import { useState, useEffect, useContext } from 'react';
import { useAuth } from '../App.jsx';
import axios from 'axios';

function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('/api/tasks');
      setTasks(res.data);
    } catch (err) {
      setMessage('Failed to fetch tasks');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (editingId) {
        const res = await axios.put(`/api/tasks/${editingId}`, formData);
        setTasks(tasks.map(t => t._id === editingId ? res.data : t));
        setEditingId(null);
      } else {
        const res = await axios.post('/api/tasks', formData);
        setTasks([...tasks, res.data]);
      }
      setFormData({ title: '', description: '' });
      setMessage('Task saved successfully');
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Failed to save task');
    } finally {
      setLoading(false);
    }
  };

  const editTask = (task) => {
    setFormData({ title: task.title, description: task.description });
    setEditingId(task._id);
  };

  const deleteTask = async (id) => {
    if (confirm('Delete this task?')) {
      try {
        await axios.delete(`/api/tasks/${id}`);
        setTasks(tasks.filter(t => t._id !== id));
        setMessage('Task deleted');
      } catch (err) {
        setMessage('Failed to delete task');
      }
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-600">Welcome, {user.username} ({user.role})</p>
        </div>
        <button onClick={logout} className="btn btn-secondary">Logout</button>
      </div>

      {message && (
        <div className={`alert ${message.includes('success') || message.includes('saved') || message.includes('deleted') ? 'alert-success' : 'alert-error'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4">{editingId ? 'Edit Task' : 'Add New Task'}</h2>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="form-group input"
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            className="form-group input"
          />
        </div>
        <div className="flex gap-2">
          <button type="submit" disabled={loading} className="btn btn-primary flex-1">
            {loading ? 'Saving...' : (editingId ? 'Update' : 'Add')}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setFormData({ title: '', description: '' }); }} className="btn btn-secondary">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold p-6 border-b">Tasks ({tasks.length})</h2>
        <div className="divide-y">
          {tasks.map(task => (
            <div key={task._id} className="task-item p-6 flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-xl font-semibold">{task.title}</h3>
                <p className="text-gray-600 mt-1">{task.description}</p>
                <p className="text-sm text-gray-500 mt-2">
                  {task.completed ? 'Completed' : 'Pending'} • By {task.user?.username} • {new Date(task.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-2 ml-4">
                <button onClick={() => editTask(task)} className="btn btn-primary text-sm px-4 py-2">Edit</button>
                <button onClick={() => deleteTask(task._id)} className="btn bg-red-600 hover:bg-red-700 text-sm px-4 py-2">Delete</button>
              </div>
            </div>
          ))}
        </div>
        {tasks.length === 0 && (
          <p className="text-center text-gray-500 py-8">No tasks yet. Add one above!</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;

