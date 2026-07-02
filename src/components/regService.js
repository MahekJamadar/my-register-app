import axios from "axios";

const URL = "http://localhost:8080/users";

export const showUsers = () => axios.get(URL);

export const addUsers = (user) => axios.post(URL, user);

export const deleteUsers = (id) => axios.delete(`${URL}/${id}`);