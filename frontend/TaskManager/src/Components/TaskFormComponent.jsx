import { Form, Formik } from "formik";
import TaskFormValidation from "../Utils/Auth/TaskFormValidation";
import FieldComponent from "./FieldComponent";
import SelectComponent from "./SelectComponent";
import ButtonComponent from "./ButtonComponent";
import { useState } from "react";
import { createTask, updateTask } from "../Services/Task";
import ErrorStatusCode from "../Utils/StatusCode/ErrorStatusCode";

export default function TaskFormComponent({
  taskFormInitial,
  setTaskFormInitial,
  isEditing,
  setIsEditing,
  reload,
  setReload,
  editTaskId,
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Task Form</h2>
      <Formik
        enableReinitialize
        validationSchema={TaskFormValidation}
        initialValues={taskFormInitial}
        onSubmit={async (value, { resetForm }) => {
          setIsSubmitting(true);
          if (isEditing) {
            try {
              const response = await updateTask(editTaskId, value);
              if (response.status) {
                setIsEditing(false);
                setIsSubmitting(false);
                setReload(!reload);
                setTaskFormInitial((prev)=>({
                  ...prev,
                  title: '',
                  description: "",
                  status: ""
                }))
                alert(response.message);
              }
            } catch (error) {
              if (error.status == 422) {
                alert(error.message);
              } else {
                alert(ErrorStatusCode[error.status] || "Unexpected Error");
              }
            }
          } else {
            try {
              const response=await createTask(value);
              console.log(response)
              if (response.status) {
                console.log('hi')
                setReload(!reload)
                alert(response.message)
              }
            } catch (error) {
              if (error.status == 422) {
                alert(error.message);
              } else {
                alert(ErrorStatusCode[error.status] || "Unexpected Error");
              }
            }
          }
        }}
      >
        <Form className="p-4 shadow-gray-800">
          <FieldComponent label="Title" name="title" />
          <FieldComponent
            label="Description"
            as="textarea"
            name="description"
          />
          <SelectComponent
            label="Status"
            name="status"
            options={["in-progress", "pending", "completed"]}
          />
          <ButtonComponent
            name={
              isSubmitting
                ? "Processing..."
                : isEditing
                ? "Update Task"
                : "Create Task"
            }
            type="submit"
            submit={isSubmitting}
          />
        </Form>
      </Formik>
    </div>
  );
}
