import { ErrorMessage, Field } from "formik";

export default function SelectComponent({ label, name, options }) {
  return (
    <div className="my-2">
      <label
        className="block text-gray-700 text-sm font-bold mb-2"
        htmlFor={name}
      >
        {label}
      </label>

      <Field
        name={name}
        as="select"
        className="shadow my-select appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
      >
        <option value="" disabled>
          Choose Status...
        </option>
        {options.map((value) => {
          return (
            <option key={value} value={value}>
              {value}
            </option>
          );
        })}
      </Field>
    </div>
  );
}
