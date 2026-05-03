import axios from "axios";

const API_URL = "https://69f07865c1533dbedc9cfc44.mockapi.io/api/employees";

export default {
  getEmployees() {
    return axios.get(API_URL);
  },
  addEmployee(data) {
    return axios.post(API_URL, data);
  },
  updateEmployee(id, data) {
    return axios.put(`${API_URL}/${id}`, data);
  },
  deleteEmployee(id) {
    return axios.delete(`${API_URL}/${id}`);
  }
};