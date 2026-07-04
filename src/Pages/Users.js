import React from 'react'
import NavBar from '../Components/NavBar'
import TotalUsers from '../Components/productform/UsersTable'

const Users = () => {
  return (
    <div className='cat-main' >
     <NavBar/>

      <div className="cat-head">
       <h2>View Users </h2>
      </div> 

       <div className="cat-tab  order-tab use-view">
      <TotalUsers   />
      </div>
     
    </div>
  )
}

export default Users
