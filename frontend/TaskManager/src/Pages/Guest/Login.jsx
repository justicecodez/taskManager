import { Formik, Form } from "formik";
import {
  loginInitialValues,
  loginValidation,
} from "../../Utils/Guest/Validation";
import FieldComponent from "../../Components/FieldComponent";
import ButtonComponent from "../../Components/ButtonComponent";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { FRONTEND_REGISTER, FRONTEND_TASK } from "../../Routes/Route";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { loginService } from "../../Services/Auth";
import ErrorStatusCode from "../../Utils/StatusCode/ErrorStatusCode";

export default function Login() {
  const [errMsg, setErrMsg] = useState(false);
  const [isSubmitting, setIsSubmitting]=useState(false)
  const { user, setUser } = useContext(AuthContext);
  const location = useLocation();
  const successMessage = location.state?.message;
  const navigate = useNavigate();
  useEffect(() => {
    if (user) {
      navigate(FRONTEND_TASK);
    }
  }, [user]);
  return (
    <div className="bg-gray-500 min-w-screen min-h-screen flex items-center justify-center max-w-xs">
      <Formik
        initialValues={loginInitialValues}
        validationSchema={loginValidation}
        onSubmit={async (value, { resetForm }) => {
          setIsSubmitting(true)
          try {
            const response = await loginService(value);
            if (response.status) {
              setUser(response.user);
              setIsSubmitting(false)
              navigate(FRONTEND_TASK);
            } else {
              setErrMsg(response.message);
              setIsSubmitting(false)
            }
          } catch (error) {
            if (error.status == 422) {
              setIsSubmitting(false)
              setErrMsg(error.message);
            } else {
              setIsSubmitting(false)
              setErrMsg(ErrorStatusCode[error.status] || "Unexpected Error");
            }
          }
        }}
      >
        <Form className="bg-white w-1/2 shadow-md rounded px-8 pt-6 pb-8 mb-4">
          <h3 className="text-center uppercase text-black font-extrabold">login</h3>
          {errMsg && <p className="text-red-500 text-center text-sm ">{errMsg}</p>}
          {successMessage && (
            <p className="text-green-500 text-center text-sm ">{successMessage}</p>
          )}

          <FieldComponent label="Email" type="email" name="email" />
          <FieldComponent label="Password" type="password" name="password" />
          <ButtonComponent submit={isSubmitting} name={isSubmitting?'Processing...':"Login"} type="submit" />
          <p>
            I don't have an account?{" "}
            <Link className="text-blue-500" to={FRONTEND_REGISTER}>
              register
            </Link>{" "}
          </p>
        </Form>
      </Formik>
    </div>
  );
}
