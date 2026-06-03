import { prisma } from "@/lib/prisma";

// Old pg pool import:
// import pool from "../lib/db";

export async function getMenuItems() {
    // Old SQL query:
    // const result = await pool.query(`
    //     SELECT
    //         m.item_id,
    //         m.item_name,
    //         m.price,
    //         m.category,
    //         m.restaurant_id,
    //         r.restaurant_name
    //     FROM menu_items m
    //     JOIN restaurants r
    //     ON m.restaurant_id = r.restaurant_id
    // `);
    //
    // return result.rows;

    const menuItems = await prisma.menu_items.findMany({
        select: {
            item_id: true,
            item_name: true,
            price: true,
            category: true,
            restaurant_id: true,
            restaurants: {
                select: {
                    restaurant_name: true,
                },
            },
        },
    });

    return menuItems.map((item) => ({
        item_id: item.item_id,
        item_name: item.item_name ?? "",
        price: item.price,
        category: item.category ?? "",
        restaurant_id: item.restaurant_id,
        restaurant_name: item.restaurants.restaurant_name,
    }));
}
