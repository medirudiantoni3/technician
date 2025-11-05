import { API } from "../utils";

export const createOtp = async (phone, type) => {
  const config = {
    headers: {
      "Content-type": "application/json",
    },
  };
  return await API.post(`/otp/create`, { phone: phone, type: type }, config);
};
export const verifyOtp = async (phone, otp) => {
  const config = {
    headers: {
      "Content-type": "application/json",
    },
  };
  return await API.post(`/otp/verify`, { phone: phone, otp: otp }, config);
};
export const sendEmail = async (data) => {
  const config = {
    headers: {
      "Content-type": "application/json",
    },
  };
  return await API.post(`/engineer/auth/email-otp`, data, config);
};
export const sendSms = async (data) => {
  const config = {
    headers: {
      "Content-type": "application/json",
    },
  };
  return await API.post(`/engineer/auth/sms-otp`, data, config);
};
export const sendWhatsapp = async (data) => {
  const config = {
    headers: {
      "Content-type": "application/json",
    },
  };
  return await API.post(`/engineer/auth/whatsapp-otp`, data, config);
};
