import React from 'react'
import Table from 'react-bootstrap/Table';
import {useContext,useState} from 'react'
import {OrderContext} from '../Context/OrderContext'
import GenericButtons from '../productform/GenericButtons'

const OrderTable = ({onEdit}) => {
     const { orders, deleteOrder } = useContext(OrderContext);

    let GetStatusColor  = (status)=>{
        if(!status)
            return ""
          status = status.toLowerCase();

        if(status === "pending")
            return "gold"
        if(status === "complete")
            return "lightgreen"
        if(status === "cancelled")
            return "tomato"

        return ""

    } 
  return (
    <div>
       <Table striped bordered hover variant="dark">
      <thead>
        <tr>
          <th>Order Number</th>
          <th>Product Name</th>
          <th>Quantity</th>
          <th>Total price</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((o,i)=>(
        <tr key={i}>
      <td>{o.productId}</td>
      <td>{o.productName}</td>
      <td>{o.quantity}</td>
      <td>{o.totalPrice}</td>

      <td style={{ fontWeight: "bold" }}>
        {o.status}
      </td>
        <td>
                <GenericButtons
                  item={{ index: i }}
                  onEdit={() => onEdit(o, i)}
                  onDelete={deleteOrder}
                />
              </td>
        


        </tr>
        ))}
      </tbody>
    </Table>
    </div>
  )
}

export default OrderTable
