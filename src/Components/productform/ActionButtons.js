import React from 'react'

const ActionButtons = ({onEdit,onDelete,product}) => {
  return (
    <div className="d-flex gap-2">
      <button className="btn btn-sm btn-success" onClick={()=>{
        onEdit(product)
      }}>
        Edit 
      </button>
      <button className="btn btn-sm btn-danger" onClick={()=>{
        onDelete(product.id)
      }}>
        Delete
      </button>
    </div>
  )
}

export default ActionButtons
