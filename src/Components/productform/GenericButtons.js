import React from 'react'

const GenericButtons = ({item,onEdit,onDelete}) => {
 
   const handledelete = () => {
    if(onDelete) onDelete(item.index); // use context delete function
  };
    
  return (
    <div className="d-flex justify-content-center gap-2">
      <button
        className="btn btn-success me-2 btn-sm"
        onClick={() => onEdit(item)}
      >
        Edit
      </button>

      <button
        className="btn btn-danger btn-sm"
        onClick={handledelete}
      >
        Delete
      </button>
    </div>
  )
}

export default GenericButtons
