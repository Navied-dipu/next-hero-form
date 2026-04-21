import { revalidatePath } from "next/cache";
import { postTask } from "./task";

export const createATask = async (fromData) => {
  "use server";
//   const name = fromData.get("name");
  const newTask = Object.fromEntries(fromData.entries());
  console.log(newTask);
 const res= await postTask(newTask)
 if(res.ok){
    revalidatePath('/tasks')
 }
 return res
};

