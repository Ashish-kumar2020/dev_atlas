
import pool from "../config/db.js";

import {
  findOrCreateBookmarkCategoryService,
} from "./bookmark_category.service.js";

export const createBookmarkService = async (
  user_id: string,
  title: string,
  bookmark_link: string,
  category_name: string,
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    const category = await findOrCreateBookmarkCategoryService(
      client,
      user_id,
      category_name,
    );
    const result = await client.query(
      `INSERT INTO BOOKMARK
        (user_id, title, bookmark_link, category_id)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [user_id, title, bookmark_link, category.id],
    );

    await client.query("COMMIT");

    return {
      ...result.rows[0],
      category_name: category.category_name,
    };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const fetchUserBookmarkService = async (user_id: string) => {
  const result = await pool.query(
    `SELECT
       b.*,
       bc.category_name
     FROM BOOKMARK b
     LEFT JOIN BOOKMARK_CATEGORY bc
       ON bc.id = b.category_id
     WHERE b.user_id = $1
     ORDER BY b.id DESC`,
    [user_id],
  );

  return result.rows;
};


export const deleteBookmarkService = async (
  user_id: string,
  bookmark_id: string,
) => {
  const result = await pool.query(
    `DELETE FROM BOOKMARK
     WHERE id = $1 AND user_id = $2
     RETURNING *`,
    [bookmark_id, user_id],
  );

  return result.rows[0];
};

