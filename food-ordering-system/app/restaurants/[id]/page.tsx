import pool from "@/app/lib/db";

export default async function RestaurantPage({params} : {
    params : {id : number}
}) {
    const { id } = await params;

    const result = await pool.query(
        `
        SELECT *
        FROM restaurants
        WHERE restaurant_id = ${id}
        `
    );

    const restaurant = result.rows[0];

    if (!restaurant) {
        return <h1>Restaurant Not Found</h1>;
    }

    return (
        <div className="p-5">
            <h1 className="text-3xl font-bold">
                {restaurant.restaurant_name}
            </h1>

            <p>Location: {restaurant.location}</p>
            <p>Opening: {restaurant.opening_hours}</p>
            <p>Closing: {restaurant.closing_hours}</p>
        </div>
    );
}