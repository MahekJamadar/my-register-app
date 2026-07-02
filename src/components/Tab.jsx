import React, { useEffect, useState } from 'react'
import { deleteUsers, showUsers } from './regService';

const Tab = () => {
    
    let [allUsers, setAllUsers] = useState([])


  const loadAllUsers = () => {
    showUsers()
      .then((res) => setAllUsers(res.data))
      .catch((err) => console.log(err));
  };
    const handleDelete = (id) => {
    deleteUsers(id)
      .then(() => {
      
        loadAllUsers();
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadAllUsers();
  }, []);

  return (
    <>
     <h1>show Users</h1>
<table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
           
          </tr>
        </thead>

        <tbody>
          {allUsers.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              
              <td>
                <button onClick={() => handleDelete(emp.id)}> Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
  
       

    </>
  )
}

export default Tab