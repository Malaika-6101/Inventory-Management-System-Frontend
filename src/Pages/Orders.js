import NavBar from "../Components/NavBar"
import AddNewOrder from '../Components/productform/AddNewOrder'
import OrderTable from '../Components/productform/OrderTable'
import { useState } from "react"


const Orders = () => {
   const [editOrderData, setEditOrderData] = useState(null);

   const handleEdit = (order, index) => {
    setEditOrderData({ ...order, index }); // pass order + its index
  };
  return (
    <div className='cat-main'>
     <NavBar/>
     <div className="cat-head">
       <h2>Orders of Products</h2>
      </div>
      <div className="add-new-cat  add-new-order">
      <AddNewOrder  editOrderdata={editOrderData}/>
      </div>
      <div className="cat-tab  order-tab">
      <OrderTable    onEdit={handleEdit} />
      </div>
    </div>
  )
}

export default Orders
