import React, { useState } from "react";
import { addUsers } from "./regService";

const Regi = () => {
  const [users, setUsers] = useState({
    id: "",
    name: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUsers({
      ...users,
      [name]: value,
    });
  };

  
  const handleSubmit = (e) => {
  e.preventDefault();

  addUsers(users)
    .then((res) => {
      console.log(res.data);

      window.location.reload();
      alert("User Added Successfully");

      setUsers({
        id: "",
        name: "",
        email: "",
      });
    })
    .catch((err) => console.log(err));
};
  return (
    <>
      <h3>Register Here</h3>

      <form onSubmit={handleSubmit}>
        ID:
        <input
          type="text"
          name="id"
          value={users.id}
          onChange={handleChange}
        />
        <br />

        Name:
        <input
          type="text"
          name="name"
          value={users.name}
          onChange={handleChange}
        />
        <br />

        Email:
        <input
          type="text"
          name="email"
          value={users.email}
          onChange={handleChange}
        />
        <br />

        <button type="submit">Add Employee</button>
      </form>
    </>
  );
};

export default Regi;