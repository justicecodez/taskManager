import { useState } from "react";
import HeaderComponent from "../../Components/HeaderComponent";
import TaskFormComponent from "../../Components/TaskFormComponent";
import ListTaskComponent from "../../Components/ListTaskComponent";
import { useEffect } from "react";
import { getAllTaskService } from "../../Services/Task";
import ErrorStatusCode from "../../Utils/StatusCode/ErrorStatusCode";

export default function Task() {
  const [taskFormInitial, setTaskFormInitial] = useState({
    title: "",
    description: "",
    status: "",
  });
  const [reload, setReload] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [isEditing, setIsEditing]=useState(false)
  const [editTaskId, setEditTaskId]=useState(null)

  useEffect(() => {
    const getAllTask = async () => {
      try {
        const response = await getAllTaskService();
        if (response.status) {
          setTasks(response.data);
        }
      } catch (error) {
        if (error.status == 422) {
          alert(error.message);
        } else {
          alert(ErrorStatusCode[error.status] || "Unexpected Error");
        }
      }
    };
    getAllTask();
  }, [reload]);
  return (
    <div className="">
      <HeaderComponent />
      <div className="grid grid-cols-2 divide-x divide-gray-300 min-h-screen gap-4 p-8">
        <TaskFormComponent
          reload={reload}
          setReload={setReload}
          taskFormInitial={taskFormInitial}
          setTaskFormInitial={setTaskFormInitial}
          setIsEditing={setIsEditing}
          isEditing={isEditing}
          editTaskId={editTaskId}
        />
        <ListTaskComponent
          reload={reload}
          setReload={setReload}
          tasks={tasks}
          setTaskFormInitial={setTaskFormInitial}
          setIsEditing={setIsEditing}
          setEditTaskId={setEditTaskId}
        />
      </div>
    </div>
  );
}
