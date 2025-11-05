import { API } from "../utils";

export const getBalance = async (balance: any, token) => {
  const data = JSON.stringify({
    role: balance.role,
    account_id: balance.account_id,
  });
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "application/json",
    },
  };
  console.log("balance", data);
  return await API.post("/bpay/balance", data, config);
};
export const getOrdersByStatus = async (status, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "application/json",
    },
  };
  return await API.get(`/engineer/getOrdersByStatus/${status}`, config);
};
export const getOrders = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "application/json",
    },
  };
  return await API.get(`/engineer/getOrders`, config);
};
export const getLastTicket = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "application/json",
    },
  };
  return await API.get(`/engineer/getLastTicket`, config);
};
