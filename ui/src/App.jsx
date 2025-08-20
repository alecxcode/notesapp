import { useState, useEffect } from 'react'
import axios from 'axios';
import './App.css'

const API_BASE_URL = '/api/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  // Read notes func:
  const fetchNotes = async () => {
    try {
      const response = await axios.get(API_BASE_URL);
      setNotes(response.data);
    } catch (err) {
      console.error('Error fetching notes:', err);
    }
  };

  // Create:
  const addNote = async () => {
    if (!title || !content) {
      setError('Title and content are required');
      return;
    }
    setError('');
    try {
      const response = await axios.post(`${API_BASE_URL}/new`, { title, content });
      setNotes([...notes, response.data]);
      setTitle('');
      setContent('');
      const textarea = document.getElementById('content');
      if (textarea) {
        textarea.style.height = '3rem';
      }
    } catch (err) {
      console.error('Error creating note:', err);
    }
  };

  // Delete by ID:
  const deleteNote = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/${id}`);
      setNotes(notes.filter((note) => note._id !== id));
    } catch (err) {
      console.error('Error deleting note:', err);
    }
  };

  // Read notes:
  useEffect(() => {
    fetchNotes();
  }, []);

  // Dark theme:
  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
    if (!isDarkTheme) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  };
   
  // Render:
  return (
    <div className={`container ${isDarkTheme ? 'dark-theme' : ''}`}>
      <h1 className="center-align">Notes App</h1>

      {/* Theme Toggle */}
      <div className="row">
        <div className="col s12">
          <div className="right-align">
            <button
              className="btn waves-effect waves-light"
              onClick={toggleTheme}
            >
              {isDarkTheme ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            </button>
          </div>
        </div>
      </div>

      {/* Add Note Form */}
      <div className="row">
        <div className="col s12">
          <div className="card">
            <div className="card-content">
              <span className="card-title">Add a New Note</span>
              <div className="input-field">
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <label htmlFor="title">Title</label>
              </div>
              <div className="input-field">
                <textarea
                  id="content"
                  className="materialize-textarea"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                ></textarea>
                <label htmlFor="content">Content</label>
              </div>
              {error && <p className="red-text">{error}</p>}
              <button
                className="btn waves-effect waves-light"
                onClick={addNote}
              >
                Add Note
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Notes List */}
      <div className="row">
        {notes.map((note) => (
          <div className="col s12 m6 l4" key={note._id}>
            <div className="card">
              <div className="card-content">
                <span className="card-title">{note.title}</span>
                <p style={{ whiteSpace: 'pre-wrap' }}>{note.content}</p>
              </div>
              <div className="card-action">
                <button
                  className="btn red lighten-1 waves-effect waves-light"
                  onClick={() => deleteNote(note._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;