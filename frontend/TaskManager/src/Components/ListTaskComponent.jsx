import { deleteTask, getTaskByIdService } from "../Services/Task";
import ErrorStatusCode from "../Utils/StatusCode/ErrorStatusCode";
const statusMap = {
  "in-progress": "bg-yellow-200 text-yellow-800",
  pending: "bg-blue-200 text-blue-800",
  completed: "bg-green-200 text-green-800",
};

export default function ListTaskComponent({
  reload,
  setReload,
  tasks,
  setIsEditing,
  setTaskFormInitial,
  setEditTaskId,
}) {
  async function handleDelete(id) {
    try {
      const response = await deleteTask(id);
      if (response.status) {
        alert(response.message)
        setReload(!reload);
      }
    } catch (error) {
      if (error.status == 422) {
        alert(error.message);
      } else {
        alert(ErrorStatusCode[error.status] || "Unexpected Error");
      }
    }
  }

  async function showTask(id) {
    try {
      const response = await getTaskByIdService(id);
      if (response.status) {
        const data = response.data;
        setTaskFormInitial((prev) => ({
          ...prev,
          title: data.title,
          description: data.description,
          status: data.status,
        }));
      }
    } catch (error) {
      if (error.status == 422) {
        alert(error.message);
      } else {
        alert(ErrorStatusCode[error.status] || "Unexpected Error");
      }
    }
  }
  return (
    <div className="space-y-4 max-h-[80vh] overflow-y-auto pl-4">
      {tasks.map((task) => {
        return (
          <div
            key={"task" + task.id}
            className="bg-white shadow-lg rounded-lg p-6 border border-gray-200"
          >
            <div className="mb-4">
              <span
                className={`${
                  statusMap[task.status]
                } inline-block text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider`}
              >
                {task.status}
              </span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">
              {task.title}
            </h3>
            <p className="mt-2 text-gray-600">{task.description}</p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => {
                  setIsEditing(true);
                  setEditTaskId(task.id)
                  showTask(task.id);
                }}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-150 ease-in-out"
              >
                Edit
              </button>

              <button
                onClick={() => {
                  handleDelete(task.id);
                }}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition duration-150 ease-in-out"
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
