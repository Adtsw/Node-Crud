import pool from "../config/db.js";

export const getUserService = async () => {
  const result = await pool.query("SELECT * FROM users");
  return result.rows;
};

export const getUserByIdService = async (id) => {
  const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
  return result.rows[0];
};

export const createUserService = async (email, name) => {
  const result = await pool.query(
    "INSERT INTO users (email, name) VALUES ($1, $2) RETURNING *",
    [email, name],
  );
  return result.rows[0];
};

export const updateUserService = async (id, email, name) => {
  const result = await pool.query(
    "UPDATE users SET email = $1, name = $2 WHERE id = $3 RETURNING *",
    [email, name, id],
  );
  return result.rows[0];
};

export const deleteUserService = async (id) => {
  const result = await pool.query(
    "DELETE FROM users WHERE id = $1 RETURNING *",
    [id],
  );
  return result.rows[0];
};
