import Link from "next/link";
import { getRestaurants } from "../actions/getRestaurants";

const restaurants = async() => {
    const restaurants = await getRestaurants();
    return(
        <>
        <div className="p-5 ml-5">
            <h1 className="text-3xl font-bold mb-5">
                Restaurants : 
            </h1>

            <div className="flex flex-wrap gap-10 ">
                {restaurants.map((restaurant) => (
                    <Link key={restaurant.restaurant_id}
                        href={`/restaurants/${restaurant.restaurant_id}`}
                    >
                    <div
                        key={restaurant.restaurant_id}
                        className="border rounded-md p-5 w-80  bg-slate-100"
                    >
                        <h2 className="font-bold text-xl ">
                            {restaurant.restaurant_name}
                        </h2>

                        <p>
                            {restaurant.location}
                        </p>

                        <p>
                            Opens: {restaurant.opening_hours}
                        </p>

                        <p>
                            Closes: {restaurant.closing_hours}
                        </p>
                    </div>
                    </Link>
                ))}
            </div>
        </div>
        </>
    )
}

export default restaurants;