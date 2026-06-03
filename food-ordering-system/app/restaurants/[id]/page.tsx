import { prisma } from "@/lib/prisma";
import CartMenu from "./CartMenu";

// Old pg pool import:
// import pool from "@/app/lib/db";

export default async function RestaurantPage({params} : {
    params : Promise<{id : string}>
}) {
    const { id } = await params;

    // Old SQL query:
    // const result = await pool.query(
    //     `
    //     SELECT *
    //     FROM restaurants
    //     WHERE restaurant_id = ${id}
    //     `
    // );
    //
    // const restaurant = result.rows[0];

    const restaurant = await prisma.restaurants.findUnique({
        where: {
            restaurant_id: Number(id),
        },
        include: {
            menu_items: true,
        },
    });

    if (!restaurant) {
        return <h1>Restaurant Not Found</h1>;
    }

    return (
        <div className="p-5">
            <h1 className="text-3xl font-bold">
                {restaurant.restaurant_name}
            </h1>

            <p>Location: {restaurant.location}</p>
            <p>Opening: {restaurant.opening_hours.toLocaleTimeString()}</p>
            <p>Closing: {restaurant.closing_hours.toLocaleTimeString()}</p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Menu Items</h2>

            <CartMenu menuItems={restaurant.menu_items} />
        </div>
    );
}
