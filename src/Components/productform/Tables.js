import Table from 'react-bootstrap/Table';
import ActionButtons from './ActionButtons';

function Tables({products,onDelete,onEdit}) {
  return (
    <Table striped bordered hover variant="dark">
      <thead>
        <tr>
          <th>#</th>
          <th>Image</th>
          <th>Name</th>
          <th>Qty</th>
          <th>Category</th>
          <th>Cost</th>
          <th>Sell</th>
          <th>Supplier</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
      {products.map((p,i)=>{
  return (
    <tr key={p.id}>
      <td>{i+1}</td>
      <td>{p.image}</td>
      <td>{p.name}</td>
      <td>{p.quantity}</td>
      <td>{p.category}</td>
      <td>{p.costPrice}</td>
      <td>{p.sellingPrice}</td>
      <td>{p.supplierName}</td>
      <td>
        <ActionButtons onEdit={()=>
          onEdit(p)} onDelete={()=> onDelete(p.id)}
           product={p}  />
      </td>
    </tr>
  )
})}

       
      </tbody>
    </Table>
  );
}

export default Tables;