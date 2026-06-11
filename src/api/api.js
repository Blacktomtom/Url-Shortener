import axios from "axios";

const api = axios.create({
  baseURL: "https://nest-url-shortner-production.up.railway.app/api/v1",
  headers: {
    Authorization: `Bearer ${localStorage.getItem("access_token")}`,
  },
});

export { api };
