import React, { useContext } from 'react'

import { useState ,useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
// import  { useSupplier } from '../Context/SupplierContext'
import { useSupplier } from '../Context/SupplierContext';



const AddNewSupplier = ({editSupplierData}) => {


let {addSupplier,editSupplier , generateSupplierId} = useSupplier()


     const [show, setShow] = useState(false);

 const [supplier, setSupplier] = useState({
  supplierId: "",
  name: "",
  email: "",
  phone: "",
  address: ""
});


  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);


 let handleChange = (e)=>{
    setSupplier({...supplier,[e.target.name] :e.target.value})
 }

  useEffect(() => {
        if (editSupplierData) {
            setSupplier(editSupplierData);
            handleShow();
        }
    }, [editSupplierData]);

 
 

 let handleSave = ()=>{
    if(!supplier.name || !supplier.email ||! supplier.phone || !supplier.address )
    {
        alert("Please fill all fields!")
        return
    }
    if (supplier.supplierId) {
            // edit mode
            editSupplier(supplier.supplierId, supplier);
        } else {
            // add mode
            addSupplier({ ...supplier, supplierId: generateSupplierId() });
        }

        setSupplier({ supplierId: "", name: "", email: "", phone: "", address: "" });
        handleClose();
 }







  return (
    <div>
     {!editSupplierData && (
  <Button variant="primary" onClick={handleShow}>
    Add New Supplier
  </Button>
)}



      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>  {editSupplierData ? "Edit Supplier" : "Add Supplier"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Supplier's name"
                name='name'
                onChange={handleChange}
                value={supplier.name}
                autoFocus
              />
            </Form.Group>
             <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Supplier's Email"
                onChange={handleChange}
                value={supplier.email}
                name='email'
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Phone NO</Form.Label>
              <Form.Control
                type="tel"
                placeholder="Supplier's Ph"
                name='phone'
                value={supplier.phone}
                onChange={handleChange}
                autoFocus
              />
            </Form.Group>
             <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Address</Form.Label>
              <Form.Control
                type="text"
                placeholder="Supplier's Address"
                name='address'
                value={supplier.address}
                onChange={handleChange}
                autoFocus
              />
            </Form.Group>
            
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSave}>
            {editSupplierData ? "Save Changes" : "Add"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default AddNewSupplier
