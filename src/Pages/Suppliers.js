import React from 'react'
import NavBar from '../Components/NavBar'
import SupplierTable from '../Components/productform/SupplierTable'
import AddNewSupplier from '../Components/productform/AddNewSupplier'
import  { useState } from 'react'


const Suppliers = () => {
   const [editSupplier, setEditSupplier] = useState(null);
  return (
    <div  className='cat-main'>
       <NavBar/>
          <div className="cat-head">
       <h2>Suppliers </h2>
      </div>
        <div className="add-new-cat  add-new-order">
        <AddNewSupplier editSupplierData={editSupplier} setEditSupplier={setEditSupplier}/>
      </div>
      <div className="cat-tab  order-tab">
      <SupplierTable   setEditSupplier={setEditSupplier} />
      </div>
     
    </div>
  )
}

export default Suppliers
