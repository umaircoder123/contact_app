import axios from "axios";

export const nameUrl = axios.create({
  baseURL: "http://localhost:4000/api/contact",
});

export const registerUrl = axios.create({
  baseURL: "http://localhost:4000/api/user/register",
});

export const loginUrl = axios.create({
  baseURL: "http://localhost:4000/api/user/login",
});
