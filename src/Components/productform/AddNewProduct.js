import { useState ,useEffect} from "react";
import { useContext } from "react";
import { CategoryContext } from "../Context/CategoryContext";



const AddNewProduct = ({onAdd,editProduct}) => {

let [formdata,setformdata] = useState({
   id:"",
   name: "",
    description: "",
    category: "",
    brand: "",
    quantity: "",
    costPrice: "",
    sellingPrice: "",
    supplierName: "",
    purchaseDate: "",
    image: ""
})
let { categories } = useContext(CategoryContext);





 let handlechange  = (e)=>{
  setformdata({
    ...formdata,[e.target.name]:e.target.value
  })
 }
 useEffect(()=>{
 if(editProduct){
  setformdata(editProduct)

  const modal = document.getElementById("exampleModal");
    const bsModal = new window.bootstrap.Modal(modal);
    bsModal.show();
 }

 

 },[editProduct])


const handlesubmit = (e) => {
  e.preventDefault();


  const { name, category, quantity, costPrice, sellingPrice } = formdata;

  if (!name || !category || !quantity || !costPrice || !sellingPrice) {
    alert("Please fill in all required fields!");
    return; 
  }



  onAdd(formdata);   // send data to parent

  setformdata({
    id:"",
    name: "",
    description: "",
    category: "",
    brand: "",
    quantity: "",
    costPrice: "",
    sellingPrice: "",
    supplierName: "",
    purchaseDate: "",
    image: ""
  });                // it will clear the form
};



  return (
    <div>
      <button
        type="button"
        className="btn btn-primary"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
      >
        Add New Product
      </button>

      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-md">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Add New Inventory Item
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="">
                  <label htmlFor="productName" className="col-form-label">
                    Product Name:
                  </label>
                  <input type="text" className="form-control" id="productName" name="name" onChange={handlechange} value={formdata.name} />
                </div>

                <div className="">
                  <label htmlFor="description" className="col-form-label">
                    Description:
                  </label>
                  <textarea className="form-control" id="description" name="description" onChange={handlechange} value={formdata.description}></textarea>
                </div>

                <div className="">
                  <label htmlFor="category" className="col-form-label">
                    Category:
                  </label>
                  {/* <input type="text" className="form-control" id="category" name="category" onChange={handlechange}  value={formdata.category}/> */}

                  <select
                    className="form-control"
                    name="category"
                     value={formdata.category}
                    onChange={handlechange}
                  >
               <option value=""> Select Category </option>

                  {categories.map((cat, i) => (
                    <option key={i} value={cat}>{cat}</option>
                  ))}
                </select>

                 <p className="text-muted mt-1" style={{fontSize:"13px"}}>
                   To add new categories, go to the Categories page.
                 </p>

                </div>

                <div className="mb-1">
                  <label htmlFor="brand" className="col-form-label">
                    Brand:
                  </label>
                  <input type="text" className="form-control" id="brand" name="brand" onChange={handlechange} value={formdata.brand} />
                </div>

                <div className="">
                  <label htmlFor="quantity" className="col-form-label">
                    Quantity:
                  </label>
                  <input type="number" className="form-control" id="quantity" name="quantity" onChange={handlechange} value={formdata.quantity} />
                </div>

                <div className="">
                  <label htmlFor="costPrice" className="col-form-label">
                    Cost Price:
                  </label>
                  <input type="number" className="form-control" id="costPrice" name="costPrice" onChange={handlechange} value={formdata.costPrice} />
                </div>

                <div className="">
                  <label htmlFor="sellingPrice" className="col-form-label" >
                    Selling Price:
                  </label>
                  <input type="number" className="form-control" id="sellingPrice" name="sellingPrice" onChange={handlechange} value={formdata.sellingPrice} />
                </div>

                <div className="">
                  <label htmlFor="supplierName" className="col-form-label">
                    Supplier Name:
                  </label>
                  <input type="text" className="form-control" id="supplierName" name="supplierName" onChange={handlechange} value={formdata.supplierName} />

                </div>

                <div className="">
                  <label htmlFor="purchaseDate" className="col-form-label">
                    Purchase Date:
                  </label>
                  <input type="date" className="form-control" id="purchaseDate" name="purchaseDate"  onChange={handlechange} value={formdata.purchaseDate}/>
                </div>

                <div className="">
                  <label htmlFor="image" className="col-form-label">
                    Upload Image:
                  </label>
                  <input type="file" className="form-control" id="image"  name="image" onChange={handlechange} />
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button type="button" className="btn btn-primary" onClick={handlesubmit}  >
                Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddNewProduct;