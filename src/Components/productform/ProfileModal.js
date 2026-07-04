
import Modal from 'react-bootstrap/Modal';

const ProfileModal = () => {
     const activeUser = JSON.parse(localStorage.getItem("activeUser")) || { name: "Guest" }
  return (


    <div
      className="modal show"
      style={{ display: 'block', position: 'initial' }}
    >
      <Modal.Dialog  >
        <div className='modal-content prof-content'>
        
        <Modal.Header className='prof-head' >
          <Modal.Title><h2 style={{color:"white"}}>{activeUser.name.toUpperCase()}</h2></Modal.Title>
        </Modal.Header>

        <Modal.Body className='prof-body'>
          <h3>Hey {activeUser.name}! You have logged in.</h3>
        </Modal.Body>
        </div>
       
      </Modal.Dialog>
    </div>
  )
}

export default ProfileModal
