import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Button } from "antd";
import { toast } from "react-toastify";
import "./Auth.css";

const Login = () => {
  const schema = Yup.object().shape({
    email: Yup.string().email().required("Email required"),
    password: Yup.string().required("Password required"),
  });

  const handleLogin = (values) => {
    if (values.email === "demo@user.com" && values.password === "123456") {
      toast.success("Login successful 🎉");
    } else {
      toast.error("Invalid credentials");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={schema}
        onSubmit={handleLogin}
      >
        {() => (
          <Form>
            <div className="form-group mb-3">
              <Field name="email" type="email" placeholder="Email" className="form-control" />
              <ErrorMessage name="email" component="div" className="error" />
            </div>
            <div className="form-group mb-3">
              <Field name="password" type="password" placeholder="Password" className="form-control" />
              <ErrorMessage name="password" component="div" className="error" />
            </div>
            <Button type="primary" htmlType="submit" block>Login</Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Login;
