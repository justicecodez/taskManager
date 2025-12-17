import * as yup from "yup";

const TaskFormValidation = yup.object({
  title: yup.string().max(100,"Maximum of 100 characters").required('title required'),
  description:yup.string().max(500, "Maximum of 500 words").required('description required'),
  status:yup.string().required('status required'),
});

export default TaskFormValidation;