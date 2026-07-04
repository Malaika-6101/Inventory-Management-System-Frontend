import Table from 'react-bootstrap/Table';

const TotalUsers = () => {

  const users =  JSON.parse(localStorage.getItem("users"))||[]
  return (
    <div>
      <Table striped bordered hover variant="dark">
      <thead>
        <tr>
          <th>#</th>
          <th>User Names</th>
          <th>Email</th>
         
        </tr>
      </thead>
      <tbody>
        {users.map((u,index)=>{
        return(
           <tr key={index}>
          <td>{index+1}</td>
          <td>{u.name}</td>
          <td>{u.email}</td>

          </tr>
        )
         
        })}
       
      </tbody>
    </Table>
    </div>
  )
}

export default TotalUsers
