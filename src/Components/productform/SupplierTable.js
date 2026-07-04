import React from 'react'
import Table from 'react-bootstrap/Table';
// import { useSupplier } from '../../context/SupplierContext';
import { useSupplier } from '../Context/SupplierContext';
import GenericButtons from '../productform/GenericButtons'
import {useState} from 'react'
import AddNewSupplier from '../productform/AddNewSupplier'


const SupplierTable = () => {
   const { suppliers, deleteSupplier } = useSupplier();
    const [editSupplierData, setEditSupplierData] = useState(null);


    


    

const handleEdit = (supplier) => {
    setEditSupplierData(supplier);
};

       

      const handleDelete = (supplierId) => {
    deleteSupplier(supplierId);
  };

  return (
    <div>
       {/* Only render modal for editing */}
      {editSupplierData && (
        <AddNewSupplier 
          editSupplierData={editSupplierData} 
          setEditSupplierData={setEditSupplierData} 
        />
      )}
        
         <Table striped bordered hover variant="dark">
      <thead>
        <tr>
          <th>ID</th>
          <th> Name</th>
          <th>Email</th>
          <th>Phone No</th>
          <th>Address</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
       {suppliers.map((sup,index)=>(
        <tr key={index}>

            <td>{sup.supplierId}</td>
            <td>{sup.name}</td>
            <td>{sup.email}</td>
            <td>{sup.phone}</td>
            <td>{sup.address}</td>
            <td>
                 <GenericButtons
                  item={{ ...sup, index }} // pass index too
                  onEdit={() => handleEdit(sup)}

                  onDelete={() => handleDelete(sup.supplierId)}
                />
            </td>
        </tr>
       ))}
      </tbody>
    </Table>
      
    </div>
  )
}

export default SupplierTable
