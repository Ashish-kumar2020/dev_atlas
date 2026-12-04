
import type { PoolClient } from "pg";
import pool from "../config/db.js";

export const createBookmarkCategoryService = async (
  user_id: string,
  category_name: string,
) => {
  const result = await pool.query(
    `INSERT INTO BOOKMARK_CATEGORY (user_id, category_name)
     VALUES ($1, $2)
     RETURNING *`,
    [user_id, category_name],
  );

  return result.rows[0];
};

// Find an existing category or create a new one.
export const findOrCreateBookmarkCategoryService = async (
  client: PoolClient,
  user_id: string,
  category_name: string,
) => {
  const normalizedName = category_name.trim();

  const existingCategory = await client.query(
    `SELECT *
     FROM BOOKMARK_CATEGORY
     WHERE user_id = $1
       AND LOWER(TRIM(category_name)) = LOWER($2)
     LIMIT 1`,
    [user_id, normalizedName],
  );

  if (existingCategory.rows.length > 0) {
    return existingCategory.rows[0];
  }

  const result = await client.query(
    `INSERT INTO BOOKMARK_CATEGORY (user_id, category_name)
     VALUES ($1, $2)
     RETURNING *`,
    [user_id, normalizedName],
  );

  return result.rows[0];
};

export const fetchAllBookmarkCategoryService = async (
  user_id: string,
) => {
  const result = await pool.query(
    `SELECT *
     FROM BOOKMARK_CATEGORY
     WHERE user_id = $1`,
    [user_id],
  );

  return result.rows;
};

export const updateBookmarkCategoryService = async (
  user_id: string,
  id: string,
  category_name?: string,
) => {
  const result = await pool.query(
    `UPDATE BOOKMARK_CATEGORY
     SET category_name = COALESCE($1, category_name)
     WHERE user_id = $2 AND id = $3
     RETURNING *`,
    [category_name, user_id, id],
  );

  return result.rows[0];
};

export const deleteBookmarkCategoryService = async (
  user_id: string,
  id: string,
) => {
  const result = await pool.query(
    `DELETE FROM BOOKMARK_CATEGORY
     WHERE id = $1 AND user_id = $2
     RETURNING *`,
    [id, user_id],
  );

  return result.rows[0];
};
