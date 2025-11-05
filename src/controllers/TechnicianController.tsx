import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { API } from "../utils";

export const updateTechnician = async (data) => {
  const token = data.token;
  console.log("CONTROLLER", token);

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "multipart/form-data",
    },
    // maxContentLength: 10000000,
    // maxBodyLength: 10000000,
  };
  console.log("DATAAAA");

  const file1 = data.engineer.profilePicture;
  const getType1 = file1.split(".");
  const type1 = getType1[getType1.length - 1];
  const getName1 = file1.split("/");
  const name1 = getName1[getName1.length - 1];

  const file2 = data.engineer.idCard;
  const getType2 = file2.split(".");
  const type2 = getType2[getType2.length - 1];
  const getName2 = file2.split("/");
  const name2 = getName2[getName2.length - 1];

  // const file3 = data.engineer.certificateExpertise;
  // const getType3 = file3.split(".");
  // const type3 = getType3[getType3.length - 1];
  // const getName3 = file3.split("/");
  // const name3 = getName3[getName3.length - 1];

  // const file4 = data.engineer.drivingLicense;
  // const getType4 = file4.split(".");
  // const type4 = getType4[getType4.length - 1];
  // const getName4 = file4.split("/");
  // const name4 = getName4[getName4.length - 1];

  const companyName = data.engineer.workExperience[0].companyName;
  const workStart = data.engineer.workExperience[0].workStart;
  const workEnd = data.engineer.workExperience[0].workEnd;
  const yearExperience = data.engineer.workExperience[0].yearExperience;
  const skills = data.engineer.skills;
  console.log("SKILLLLSSS", skills);
  let photos = [
    {
      name: name1,
      uri: file1,
      type: `application/${type1}`,
    },
    {
      name: name2,
      uri: file2,
      type: `application/${type2}`,
    },
    {
      name: name2,
      uri: file2,
      type: `application/${type2}`,
    },
    // {
    // 	name: name4,
    // 	uri: file4,
    // 	type: `application/${type4}`,
    // },
  ];

  const formData: any = new FormData();

  formData.append("profilePicture", name1);
  formData.append("idCard", name2);
  // formData.append("drivingLicense", name3);
  formData.append("certificateExpertise", "");
  formData.append("companyName", companyName);
  formData.append("workStart", workStart);
  formData.append("workEnd", workEnd);
  formData.append("yearExperience", yearExperience);
  formData.append("step", "2");
  photos.map((d) => {
    formData.append("photos", d);
  });
  skills.map((s) => {
    formData.append("skills", s);
  });
  console.log("PREPARE UPLOAD");
  return await API.patch(`/engineer/upload`, formData, config);
};
export const updateLocation = async ({ token, data }) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "application/json",
    },
  };

  return await API.patch(
    "/engineer/updateLocation",
    JSON.stringify(data),
    config
  );
};
export const getPartner = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "application/json",
    },
  };

  return await API.get("/engineer/getPartner", config);
};
export const updatePartner = async ({ token, data, type }) => {
  console.log("DATA", data);
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-type": "application/json",
    },
  };
  const body = {
    idPartner: data,
    type: type.type,
  };
  return await API.patch("/engineer/updatePartner", body, config);
};
export const getBanks = async () => {
  return await API.get("/bank/listAll");
};

export const createBanks = async (data, token) => {
  const config = {
    headers: {
      Authorization: "Bearer " + token,
      "Content-type": "application/json",
    },
  };
  return await API.post("/bank/user/create", JSON.stringify(data), config);
};
export const getProductBySkills = async (data, token) => {
  const config = {
    headers: {
      Authorization: "Bearer " + token,
      "Content-type": "application/json",
    },
  };
  return await API.post("/engineer/user/create", JSON.stringify(data), config);
};
export const getRatings = async (token) => {};
