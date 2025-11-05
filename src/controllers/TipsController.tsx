import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { API } from "../utils";

export const getTips = async (role) => {
    const config = {
        headers: {
            // Authorization: `Bearer ${token}`,
            "Content-type": "application/json",
        },
    };
    return await API.get(`/admin/articel/tips/${role}`, config);
};
