import {useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";

function Signup(){

const [user,setUser]=useState({username:"",password:""});
const nav = useNavigate();

const handleSubmit = async(e)=>{
 e.preventDefault();
 await axios.post("http://localhost:8081/user/signup",user);
 nav("/");
}

return(
<div className="container">
<h2>Create Account</h2>
<form onSubmit={handleSubmit}>
<input 
  placeholder="Username"
  onChange={(e)=>setUser({...user,username:e.target.value})}
  autoComplete="username"
/>

<input 
  type="password" 
  placeholder="Password"
  onChange={(e)=>setUser({...user,password:e.target.value})}
  autoComplete="new-password"
/>

<button type="submit">Sign Up</button>
</form>
<button className="link-btn" onClick={()=>nav("/")}>
  Already have an account? Login
</button>
</div>
)
}

export default Signup;
