// Standardize response structure

import {
  createUserService,
  getUserByIdService,
  getUserService,
  updateUserService,
} from "../models/userModel.js";

const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({
    status,
    message,
    data,
  });
};

export const createUser = async (req, res, next) => {
  const { email, name } = req.body;

  try {
    const user = await createUserService(email, name);
    handleResponse(res, 201, "User created successfully", user);
  } catch (error) {
    next(error);
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await getUserService();
    handleResponse(res, 200, "Users retrieved successfully", users);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await getUserByIdService(req.params.id);
    if (!user) handleResponse(res, 404, "User not found");
    handleResponse(res, 200, "User retrieved successfully", user);
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  const { name, email } = req.body;
  try {
    const user = await getUserByIdService(req.params.id);
    if (!user) handleResponse(res, 404, "User not found");
    const updatedUser = await updateUserService(req.params.id, email, name);
    if (!updatedUser) handleResponse(res, 404, "User not found");
    handleResponse(res, 200, "User updated successfully", updatedUser);
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const user = await getUserByIdService(req.params.id);
    if (!user) handleResponse(res, 404, "User not found");
    handleResponse(res, 200, "User deleted successfully", user);
  } catch (error) {
    next(error);
  }
};
