
import NavBar from '../Components/NavBar'
import CategoriesTable from '../Components/productform/CategoriesTable'
import AddNewCategory from '../Components/productform/AddNewCategory'
import {useRef} from 'react'

const Categories = () => {
  const addCatRef = useRef();
  return (
    <div className='cat-main'>
     <NavBar/>
     <div className="cat-head">
       <h2>Categories of Products</h2>
      </div>
     <div className="add-new-cat">
      <AddNewCategory ref={addCatRef}/>
      </div>
     <div className="cat-tab">
      <CategoriesTable onEdit={(item)=>addCatRef.current.openEdit(item)}/>
      </div>
     
     
    </div>
  )
}

export default Categories
