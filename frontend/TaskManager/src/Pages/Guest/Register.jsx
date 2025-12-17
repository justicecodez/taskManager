import FieldComponent from "../../Components/FieldComponent";
import ButtonComponent from "../../Components/ButtonComponent";
import { Link, useNavigate } from "react-router-dom";
import { FRONTEND_LOGIN } from "../../Routes/Route";
import { Formik, Form } from "formik";
import {
  registerInitialValues,
  registerValidation,
} from "../../Utils/Guest/Validation";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { registerService } from "../../Services/Auth";
import ErrorStatusCode from "../../Utils/StatusCode/ErrorStatusCode";

export default function Register() {
  const [errMsg, setErrMsg] = useState("");
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting]=useState(false)

  useEffect(() => {
    if (user) {
      navigate(FRONTEND_TASK);
    }
  }, [user]);

  return (
    <div className="bg-gray-500 min-w-screen min-h-screen flex items-center justify-center max-w-xs">
      <Formik
        initialValues={registerInitialValues}
        validationSchema={registerValidation}
        onSubmit={async (value, { resetForm }) => {
          setIsSubmitting(true)
          try {
            const response = await registerService(value);
            if (response.status) {
              setIsSubmitting(false)
              navigate(FRONTEND_LOGIN,{
                state: {
                  message: "Registration successful! Please log in."
                }
              });
              resetForm();
            } else {
              setIsSubmitting(false)
              setErrMsg(response.message);
            }
          } catch (error) {
            if (error.status === 422) {
              setIsSubmitting(false)
              setErrMsg(error.message);
            } else {
              setIsSubmitting(false)
              setErrMsg(
                ErrorStatusCode[error.status] ||
                  ErrorStatusCode[response.status] ||
                  "Unexpected Error"
              );
            }
          }
        }}
      >
        <Form className="bg-white w-1/2 shadow-md rounded px-8 pt-6 pb-8 mb-4">
          <h3 className="text-center uppercase text-black font-extrabold">Register</h3>
          {errMsg && <p className="text-red-500 text-center text-sm ">{errMsg}</p>}
          <FieldComponent label="Name" name="name" />
          <FieldComponent label="Email" type="email" name="email" />
          <FieldComponent label="Password" type="password" name="password" />
          <FieldComponent
            label="Confirm Password"
            type="password"
            name="password_confirmation"
          />
          <ButtonComponent submit={isSubmitting} name={isSubmitting?'Processing...':"Register"} type="submit" />
          <p className="text-center">
            I already have an account?{" "}
            <Link className="text-blue-500" to={FRONTEND_LOGIN}>
              login
            </Link>{" "}
          </p>
        </Form>
      </Formik>
    </div>
  );
}
