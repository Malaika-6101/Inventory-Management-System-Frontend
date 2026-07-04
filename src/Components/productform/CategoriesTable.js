import Table from 'react-bootstrap/Table';
// import ActionButtons from './ActionButtons';
import React, { useContext } from 'react'
import {CategoryContext } from '../Context/CategoryContext'
import GenericButtons from '../productform/GenericButtons'


function DarkExample({onEdit}) {
 const { categories } = useContext(CategoryContext);

  const { category, deleteCategory } = useContext(CategoryContext);


  return (
   <Table striped bordered hover variant="dark">
      <thead>
        <tr>
          <th>#</th>
          <th>Category</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>

     {categories.map((c, i) => (
          <tr key={i}>
            <td>{i + 1}</td>
            <td>{c}</td>

            <td>
              <GenericButtons
                item={{ name: c, index: i }}   // pass data
                onEdit={onEdit}
                onDelete={deleteCategory}
              />
            </td>

          </tr>
        ))}
     


       
      </tbody>
    </Table>
  );
}

export default DarkExample;