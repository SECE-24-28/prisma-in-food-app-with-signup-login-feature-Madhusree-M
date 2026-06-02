import pool from "../lib/db";

export async function getRestaurants() {
    const result = await pool.query(`
        SELECT
            restaurant_id,
            restaurant_name,
            location,
            opening_hours,
            closing_hours
        FROM restaurants
        ORDER BY restaurant_name
    `);
    return result.rows;
}