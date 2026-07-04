import  { useState } from 'react'
import {Link} from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const LogIn = () => {

 let [name, setname] =useState("")
 let [password,setpassword] = useState("")

 let navigate = useNavigate()
 
 let loginHandle  = () =>{
 
 let users  = JSON.parse(localStorage.getItem("users"))||[]

 let user = users.find(e=>
  e.name === name && e.password === password
 )
 if(user){
  localStorage.setItem("activeUser", JSON.stringify(user));
  alert(`Login successful! Welcome ${user.name}`)

 // navigate to dashboard here
 navigate("/dashboard")

 }
 else{
  alert("Invalid email or password")
  return;
 }


 }



  return (
    <div className='log-in-main'>
      <div className="login-inner">
        <div className="attributes">
            <input type="text" placeholder='Enter Name' 
            value={name}
            onChange={(e)=>{
             setname( e.target.value)
            }}
            />
            <input type="password"  placeholder='Enter Password'
            value={password}
            onChange={(e)=>{
              setpassword(e.target.value)
            }}
            />
            <button className='log-in' type='button' onClick={loginHandle}>Log-In</button>
             <div className="inner-log-in">
          <p>Don't have account ! Click here to <Link to="/">Sign In</Link></p>
        </div>
        </div>
      </div>
       


    </div>
  )
}

export default LogIn
