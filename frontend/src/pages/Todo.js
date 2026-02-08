import {useState,useEffect} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";

function Todo(){

const username = localStorage.getItem("username");
const nav = useNavigate();

const [todos,setTodos]=useState([]);
const [title,setTitle]=useState("");
const [editingId,setEditingId]=useState(null);
const [editText,setEditText]=useState("");
const [activeTab,setActiveTab]=useState("today");
const [showAddForm,setShowAddForm]=useState(false);

const loadTodos = async()=>{
 const res = await axios.get(`http://localhost:8081/todo/${username}`);
 setTodos(res.data);
}

useEffect(()=>{
 loadTodos();
},[]);

const addTodo = async()=>{
 if(!title.trim()) return;
 await axios.post("http://localhost:8081/todo/add",{
  title,
  completed:false,
  username
 });
 setTitle("");
 setShowAddForm(false);
 loadTodos();
}

const deleteTodo = async(id)=>{
 await axios.delete(`http://localhost:8081/todo/${id}`);
 loadTodos();
}

const startEdit = (todo)=>{
 setEditingId(todo.id);
 setEditText(todo.title);
}

const cancelEdit = ()=>{
 setEditingId(null);
 setEditText("");
}

const saveEdit = async(id)=>{
 if(!editText.trim()) return;
 await axios.put(`http://localhost:8081/todo/${id}`,{
  title:editText,
  completed:false,
  username
 });
 setEditingId(null);
 setEditText("");
 loadTodos();
}

const logout = ()=>{
 localStorage.removeItem("username");
 nav("/");
}

const getPriorityColor = (index) => {
  if(index === 0) return '#e74c3c';
  return '#f1c40f';
}

return(
<div className="container">
<div className="header">
  <h2>Todo App</h2>
  <div className="user-section">
    <span className="username">{username}</span>
    <button className="logout-btn" onClick={logout}>Logout</button>
  </div>
</div>

<div className="tabs">
  <button 
    className={`tab ${activeTab==='today'?'active':''}`}
    onClick={()=>setActiveTab('today')}
  >
    Today
  </button>
  <button 
    className={`tab ${activeTab==='pending'?'active':''}`}
    onClick={()=>setActiveTab('pending')}
  >
    Pending
  </button>
  <button 
    className={`tab ${activeTab==='finished'?'active':''}`}
    onClick={()=>setActiveTab('finished')}
  >
    Finished
  </button>
</div>

<div className="content">
  <div className="section-header">
    <h3 className="section-title">Tasks</h3>
    <button className="add-btn" onClick={()=>setShowAddForm(!showAddForm)}>
      + Add Task
    </button>
  </div>

  {showAddForm && (
    <div className="add-todo-form show">
      <input 
        placeholder="Enter task title..."
        value={title} 
        onChange={(e)=>setTitle(e.target.value)}
        onKeyPress={(e)=>e.key==='Enter' && addTodo()}
      />
      <div className="form-actions">
        <button onClick={addTodo}>Add</button>
        <button className="cancel-btn" onClick={()=>{setShowAddForm(false);setTitle("");}}>Cancel</button>
      </div>
    </div>
  )}

  {todos.length === 0 ? (
    <div className="empty-state">
      No tasks yet. Click "+ Add Task" to get started.
    </div>
  ) : (
    <ul>
    {todos.map((t,index)=>(
     <li key={t.id}>
      {editingId === t.id ? (
        <>
          <div className="task-left">
            <input 
              className="edit-input"
              value={editText}
              onChange={(e)=>setEditText(e.target.value)}
              onKeyPress={(e)=>e.key==='Enter' && saveEdit(t.id)}
              autoFocus
            />
          </div>
          <div className="task-right">
            <button className="save-btn" onClick={()=>saveEdit(t.id)}>Save</button>
            <button className="cancel-btn" onClick={cancelEdit}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          <div className="task-left">
            <span className="task-title">{t.title}</span>
            <span className="task-date">Created: {new Date().toLocaleDateString()}</span>
          </div>
          <div className="task-right">
            <button className="icon-btn edit" onClick={()=>startEdit(t)}>✏️</button>
            <button className="icon-btn delete" onClick={()=>deleteTodo(t.id)}>🗑️</button>
            <div className="priority-dot" style={{backgroundColor: getPriorityColor(index)}}></div>
          </div>
        </>
      )}
     </li>
    ))}
    </ul>
  )}

  <div className="completed-section">
    <h3 className="section-title">Completed</h3>
  </div>
</div>

</div>
)
}

export default Todo;
