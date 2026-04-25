//generate the api calls code for this project
import axios from 'axios';
const api = axios.create({
  baseURL: 'http://localhost:8080/api/bank'
});
export default api;
