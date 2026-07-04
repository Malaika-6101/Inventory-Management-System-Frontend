import  { useState } from 'react'
import {Link} from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const SignIn = () => {

 let [name ,setname] = useState('')
 let [email,setemail] = useState('')
 let [password,setpassword] = useState('')

 let navigate = useNavigate()

 let handleInput = ()=>{

  if(!name||!email||!password){
    alert("Please fill all the fields")
    return;
  }

  let oldusers = JSON.parse(localStorage.getItem("users"))||[]

 let userExist = oldusers.some((e) => e.name === name && e.password === password);
 let emailExist = oldusers.some((e)=> e.email === email )
 if(userExist){
  alert("User with this Name and Password already exists. Try another one!")
 }
 else if (emailExist){
  alert("This email is already registered. Try another email!")
 }
 else {

  let newuser = {name,email,password}

  localStorage.setItem("users",JSON.stringify([...oldusers,newuser]))
  localStorage.setItem("activeUser", JSON.stringify(newuser))



  alert("User registered successfully")

  navigate("/dashboard")

 }

  

  setname("")
  setemail("")
  setpassword("")



  

 }


  return (
    <div className='sign-in-main'>
      <div className="inner">
        <div className="attributes">
          <input type="text" placeholder='User Name' 
          value={name}
          onChange={(e)=>
            {
              setname(e.target.value)
            }
          }
          
          />
          <input type="email"  placeholder='Email' 
          value={email}
          onChange={(e)=>{
            setemail(e.target.value)
          }}
          />
          <input type="password" placeholder=' Password' 
          value={password}
          onChange={(e)=>{
            setpassword(e.target.value)
          }}
           
          />
          <button type='submit' className='Sign-in' onClick={handleInput}>Sign In</button>
        <div className="inner-log-in">
          <p>Already have an account ! Click here to <Link to={"/login"}>Log-In</Link>  </p>
        </div>
        </div>
      </div>
      
    </div>
  )
}

export default SignIn
