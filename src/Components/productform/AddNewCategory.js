// import { useState,useContext } from 'react';
// import Button from 'react-bootstrap/Button';
// import Form from 'react-bootstrap/Form';
// import Modal from 'react-bootstrap/Modal';
// import {CategoryContext } from '../Context/CategoryContext'

// function AddNewCategory() {

// let {addCategory,editCategory} = useContext(CategoryContext)

// let [cat,setcat] = useState("")
// let[editindex,seteditIndex] = useState()


//   const [show, setShow] = useState(false);
  

//   const handleClose = () => {
//     setShow(false)
//     setcat("")
// };
//   const handleShow = () => setShow(true);


//    let handleAdd=()=>{
//     if(!cat.trim())
//         return;
//  let category = JSON.parse(localStorage.getItem("categories"))||[]
//  if(category.some(c=> c.toLowerCase()===cat.toLowerCase())){
//     alert("Category already exists!")

//    return
//  }
   
//    addCategory(cat)
//     handleClose()
   

//    }

//   return (
//     <>
//       <Button variant="primary" onClick={handleShow}>
//         Add New Category
//       </Button>

//       <Modal show={show} onHide={handleClose}>
//         <Modal.Header closeButton>
//           <Modal.Title>Add category</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <Form>
//             <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          
//               <Form.Control
//                 type="text"
//                 placeholder="Add product Category"
//                 value={cat}
//                 onChange={(e)=> setcat(e.target.value)}
//                 autoFocus
//               />
//             </Form.Group>
            
            
//           </Form>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleClose}>
//             Close
//           </Button>
//           <Button variant="primary" onClick={handleAdd}>
//            Add
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </>
//   );
// }

// export default AddNewCategory;










import { useState, useContext, forwardRef, useImperativeHandle } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { CategoryContext } from '../Context/CategoryContext';

const AddNewCategory = forwardRef((props, ref) => {

  let { addCategory, editCategory } = useContext(CategoryContext);

  let [cat, setcat] = useState("");
  let [editIndex, setEditIndex] = useState(null);

  const [show, setShow] = useState(false);

  const handleClose = () => {
    setShow(false);
    setcat("");
    setEditIndex(null);
  };

  // Allow parent to open modal for edit
  useImperativeHandle(ref, () => ({
    openEdit(data) {
      setcat(data.name);       // fill old name
      setEditIndex(data.index);
      setShow(true);
    }
  }));

  const handleShowAdd = () => setShow(true);

  const handleSave = () => {
    if (!cat.trim()) return;

    let saved = JSON.parse(localStorage.getItem("categories")) || [];
    if (saved.some((c, i) => c.toLowerCase() === cat.toLowerCase() && i !== editIndex)) {
      alert("Category already exists!");
      return;
    }

    if (editIndex !== null) {
      editCategory(editIndex, cat);
    } else {
      addCategory(cat);
    }

    handleClose();
  };

  return (
    <>
      <Button variant="primary" onClick={handleShowAdd}>
        Add New Category
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{editIndex !== null ? "Edit Category" : "Add Category"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Category"
                value={cat}
                onChange={(e) => setcat(e.target.value)}
                autoFocus
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Close</Button>
          <Button variant="primary" onClick={handleSave}>
            {editIndex !== null ? "Update" : "Add"}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
});

export default AddNewCategory;
