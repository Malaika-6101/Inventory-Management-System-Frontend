import React from 'react'
import { Link ,useNavigate} from 'react-router-dom'

const NavBar = () => {
  let navigate = useNavigate()
  let handleLogOut = ()=>{
     localStorage.removeItem("activeUser");
     navigate("/login")

  }
  return (
    <div>
       <nav>
       <div className="nav-left">
          <h4 >INVENTARY MANAGEMENT SYSTEM</h4>
         
        </div>
        <div className="elements">
          <ul>
            <li><Link to={"/dashboard"}>Dashboard</Link></li>
            <li><Link to={"/productslist"}>Products</Link></li>
            <li><Link to={"/categories"}>Categories</Link></li>
            <li><Link to={"/orders"}>Orders</Link> </li>
            <li><Link to={"/suppliers"}>Suppliers</Link></li>
            <li><Link to={"/users"}>Users</Link></li>
            <li><Link to={"/profile"}> Profile</Link></li>
            
          </ul>
        </div>
        <div className='dash-right' >
          <button className="dash-btn" onClick={handleLogOut}>LogOut</button>
        </div>
      </nav>


    </div>
  )
}

export default NavBar
