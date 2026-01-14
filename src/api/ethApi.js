import axios from "axios";

const API_BASE_URL = "http://localhost:8080"; 

export const getEthBalance = async (address) => {
  return axios.post(`${API_BASE_URL}/api/eth/balance`, {
    address: address
  });
};

export const getRecentTransactions = (address) =>
  axios.get(`${API_BASE_URL}/api/eth/transactions/${address}`);
