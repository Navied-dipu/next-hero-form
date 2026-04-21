import tasks from "../data/task.json";
export const getTask = async () => {
  return tasks;
};
export const postTask = async (newTask) => {
  newTask.id = tasks.length + 1;
  tasks.unshift(newTask);
  return { ok: true, massege: "task add successfuly" };
};
