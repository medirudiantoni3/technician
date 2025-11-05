import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API } from "../utils";

export const getOrders = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "application/json",
    },
  };
  return await API.get("/engineer/getOrders", config);
};
export const getOrderById = async ({ id, token }) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "application/json",
    },
  };
  return await API.get(`/engineer/getOrderById/${id}`, config);
};
export const updateStatusOrder = async ({ dat, token }) => {
  console.log("DATAAA", dat);
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "application/json",
    },
  };
  return await API.patch("/engineer/updateStatusOrder", dat, config);
};
export const refundBalance = async ({ data, token }) => {
  console.log("DATA ORDERRRR", data);
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "application/json",
    },
  };
  const { _id, fullName, mainPhone } = JSON.parse(
    await AsyncStorage.getItem("engineer")
  );

  return await API.post(
    "/bpay/debit",
    JSON.stringify({
      detail: {
        notes: "Refund",
        cash:
          data.type == "service"
            ? data.detail[0].pricing.admin_price +
              data.detail[0].pricing.distance_price +
              data.detail[0].pricing.service_price
            : data.total_price,
        other_price: data.detail[0].pricing.payment_price || 0,
        order_id: (() => {
          switch (data.payment.type) {
            case "bpay":
              return data.payment.detail.transaction_id;
            default:
              return data.order_id;
          }
        })(),
        type_order: (() => {
          switch (data.payment.type) {
            case "bpay":
              return "bpay";
            default:
              return "order";
          }
        })(),
        transaction_detail: {
          id: _id,
          name: fullName,
          role: "engineer",
          phone: mainPhone,
        },
      },
      phone: data.customer.phone,
      fullName: data.customer.fullName,
      role: "customer",
      account_id: data.customer._id,
    }),
    config
  );
};
export const updateImageOrderStatus = async ({ dat, token, type }) => {
  const formData: any = new FormData();

  // console.log('data::', dat);

  const file = dat.beforeWorkPhotos || dat.afterWorkPhotos;
  const format = file.split(".").filter((d, i, a) => i == a.length - 1)[0];
  const filename = file.split("/").filter((d, i, a) => i == a.length - 1)[0];

  const doc = {
    name: filename,
    uri: file,
    type: `application/${format}`,
  };

  console.log("file::", file, doc);

  formData.append("order_id", dat.order_id);
  formData.append("type", type);
  formData.append("images", doc);
  console.log("TOKEEENN", token);
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "multipart/form-data",
    },
  };

  return await API.patch("/engineer/updateImage", formData, config);
};
export const getOrdersByStatus = async (status, token) => {
  // console.log('SETATUS', token);
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "application/json",
    },
  };
  return await API.get(`/engineer/getOrdersByStatus/${status}`, config);
};
