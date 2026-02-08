import {useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";

function Login(){

const [user,setUser]=useState({username:"",password:""});
const nav = useNavigate();

const login = async(e)=>{
 e.preventDefault();

 const res = await axios.post("http://localhost:8081/user/login",user);

 if(res.data){
   localStorage.setItem("username",user.username);
   nav("/todo");
 }
 else alert("Invalid login");
}

return(
<div className="container">
<h2>Welcome Back</h2>
<form onSubmit={login}>
<input 
  placeholder="Username"
  onChange={(e)=>setUser({...user,username:e.target.value})}
  autoComplete="username"
/>

<input 
  type="password" 
  placeholder="Password"
  onChange={(e)=>setUser({...user,password:e.target.value})}
  autoComplete="current-password"
/>

<button type="submit">Login</button>
</form>
<button className="link-btn" onClick={()=>nav("/signup")}>
  Don't have an account? Sign up
</button>
</div>
)
}

export default Login;
