import { Field, ErrorMessage } from "formik";

export default function FieldComponent({label, type = "text", name, as=""}) {
  return (
    <div className="my-4">
      <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor={name}>{label}</label>
      <Field as={as} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" name={name} type={type} />
      <ErrorMessage className="text-red-500 text-sm" component="p" name={name} />
    </div>
  );
}
