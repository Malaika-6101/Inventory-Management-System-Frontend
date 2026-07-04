import React, { useState } from 'react'
import NavBar from '../Components/NavBar'
import Tables from '../Components/productform/Tables'
import AddNewProduct from '../Components/productform/AddNewProduct'


const Productslist = () => {


  const [editProduct, setEditProduct] = useState(null);
const [showModal, setShowModal] = useState(false);


 let [products,setproducts] = useState(()=>{


  const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : [];
 })

 let closeModal=()=>{
  setShowModal(false)
  setEditProduct(null)
 }




let HandleAddProduct = (product) => {
  // Always ensure product has an id
  const id = product.id && product.id !== "" ? product.id : Date.now();
  const productWithId = { ...product, id };

  // If product exists, update it; else, add new
  let updatedProducts = products.some(p => p.id === id)
    ? products.map(p => p.id === id ? productWithId : p)
    : [...products, productWithId];

  setproducts(updatedProducts);
  localStorage.setItem("products", JSON.stringify(updatedProducts));
  closeModal();
};






 let onDelete = (id)=>{
 let updatedProducts = products.filter((p)=> p.id !==id)

 setproducts(updatedProducts)
 localStorage.setItem("products" , JSON.stringify(updatedProducts))
 }



const onEdit = (product) => {
   setEditProduct(product)
   setShowModal(true)
  };




  return (

    <div className='prod-main'>
      <NavBar/>
      <div className="prod-head">
        <h2>ALL PRODUCTS LIST</h2>
      </div>
      <div className="add-item">
        <AddNewProduct onAdd = {HandleAddProduct}
        editProduct = {editProduct}
        closeModal={closeModal}
        showModal = {showModal}
        
        />
      </div>
      <div className="prod-list"> <Tables
      onDelete={onDelete}
      onEdit={onEdit}
      products={products}/></div>
     
      
    </div>

  )
}

export default Productslist