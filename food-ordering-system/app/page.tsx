import { getMenuItems } from "./actions/getMenuItems";
import FoodParent from "./components/FoodParent";

export default async function Home()
{
  const food_items = await getMenuItems();
  return(
    <>
      <FoodParent food_items={food_items} />
    </>
  )
}