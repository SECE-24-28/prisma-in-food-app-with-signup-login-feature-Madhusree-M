import { cookies } from "next/headers";
import { getMenuItems } from "./actions/getMenuItems";
import FoodParent from "./components/FoodParent";
import { redirect } from "next/navigation";

export default async function Home()
{

  const cookieStore = await cookies();
  const userId = cookieStore.get("user")?.value;

  console.log(userId);
  const food_items = await getMenuItems();

  if(!userId)
  {
    redirect('/login')
  }
  return(
    <>
      <FoodParent food_items={food_items} />
    </>
  )
}