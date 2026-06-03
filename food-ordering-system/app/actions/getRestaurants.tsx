import { prisma } from "@/lib/prisma";

// Old pg pool import:
// import pool from "../lib/db";

export async function getRestaurants() {
    // Old SQL query:
    // const result = await pool.query(`
    //     SELECT
    //         restaurant_id,
    //         restaurant_name,
    //         location,
    //         opening_hours,
    //         closing_hours
    //     FROM restaurants
    //     ORDER BY restaurant_name
    // `);
    // return result.rows;

    const restaurants = await prisma.restaurants.findMany({
        select: {
            restaurant_id: true,
            restaurant_name: true,
            location: true,
            opening_hours: true,
            closing_hours: true,
        },
        orderBy: {
            restaurant_name: "asc",
        },
    });

    return restaurants.map((restaurant) => ({
        ...restaurant,
        opening_hours: restaurant.opening_hours.toLocaleTimeString(),
        closing_hours: restaurant.closing_hours.toLocaleTimeString(),
    }));
}
