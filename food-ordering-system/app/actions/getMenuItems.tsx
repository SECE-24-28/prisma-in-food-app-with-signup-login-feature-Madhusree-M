import pool from "../lib/db";

export async function getMenuItems() {
    const result = await pool.query(`
        SELECT
            m.item_id,
            m.item_name,
            m.price,
            m.category,
            m.restaurant_id,
            r.restaurant_name
        FROM menu_items m
        JOIN restaurants r
        ON m.restaurant_id = r.restaurant_id
    `);

    return result.rows;
}