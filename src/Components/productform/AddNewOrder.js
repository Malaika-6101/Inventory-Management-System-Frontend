import React from 'react'
import { useState,useContext,useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import {OrderContext} from '../Context/OrderContext'


const AddNewOrder = ({editOrderdata}) => {
    const { addOrder, editOrder,generateOrderId } = useContext(OrderContext);
    const [order, setOrder] = useState({
    productId: "",
    productName: "",
    quantity: "",
    totalPrice: "",
    status: ""
  });


     const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

    useEffect(() => {
    if (editOrderdata) {
      setOrder(editOrderdata);
      handleShow();
    }
  }, [editOrderdata]);

 const handleChange = (e) => {
    setOrder({ ...order, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!order.productName || !order.quantity || !order.totalPrice || !order.status) {
      alert("Please fill in all fields!");
      return;
    }

    if (order.index !== undefined) {
      editOrder(order.index, order); // edit mode
    } else {
      addOrder({ ...order, productId: generateOrderId() }); // add mode using context ID
    }

    setOrder({
    productId: "",
    productName: "",
    quantity: "",
    totalPrice: "",
    status: ""
  });

    handleClose();
  };

  return (
    <div>
       <Button variant="primary" onClick={handleShow}>
        Add New Order
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add or Edit Order</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            {/* <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Product ID</Form.Label>
              <Form.Control
                type="text"
                placeholder="Product ID"
                autoFocus
              />
            </Form.Group> */}
             <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Product Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Product Name Here"
                name='productName'
                value={order.productName}
                onChange={handleChange}
                autoFocus
              />
            </Form.Group>


              <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Quantity</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Product Quntity Here"
                name="quantity"
                value={order.quantity}
                onChange={handleChange}
                autoFocus
              />
            </Form.Group>


            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Total Price</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Price Here"
                name="totalPrice"
                value={order.totalPrice}
                onChange={handleChange}
                autoFocus
              />
            </Form.Group>
            

             <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Status</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Product Status Here"
                name="status"
                value={order.status}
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
            {editOrderdata ? "Save Changes" : "Add Order"}
          </Button>
         
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default AddNewOrder
