// src/pages/Auth/Register.jsx
import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Button } from "antd";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginSuccess } from "../../redux/slices/authSlice";
import "./Auth.css";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const schema = Yup.object().shape({
    name: Yup.string().min(2, "Too short").required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string()
      .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile")
      .required("Phone is required"),
    role: Yup.string().oneOf(["user", "brahman"], "Select a role").required("Role is required"),
    password: Yup.string().min(6, "Min 6 characters").required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm your password"),
    address: Yup.string().max(200, "Too long"),
    terms: Yup.boolean().isTrue("Please accept Terms & Privacy"),
  });

  const initialValues = {
    name: "",
    email: "",
    phone: "",
    role: "user",
    password: "",
    confirmPassword: "",
    address: "",
    terms: false,
  };

  const handleRegister = (values, { setSubmitting, resetForm }) => {
    // DEMO: Pretend registration succeeded
    setTimeout(() => {
      // Auto-login demo user right after register
      dispatch(
        loginSuccess({
          name: values.name,
          email: values.email,
          role: values.role, // "user" or "brahman"
        })
      );
      toast.success("Registration successful 🎉 You are now logged in.");
      resetForm();
      // Redirect based on role
      if (values.role === "brahman") {
        navigate("/brahman/enroll");
      } else {
        navigate("/profile");
      }
      setSubmitting(false);
    }, 500);
  };

  return (
    <div className="auth-container">
      <h2>Create Account</h2>
      <p className="text-muted text-center mb-4">
        Welcome to <span style={{ color: "var(--primary-color)", fontWeight: 600 }}>Divya Pujan</span>
      </p>

      <Formik initialValues={initialValues} validationSchema={schema} onSubmit={handleRegister}>
        {({ isSubmitting }) => (
          <Form>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Full Name</label>
                <Field name="name" className="form-control" placeholder="e.g. Abhishek Sharma" />
                <ErrorMessage name="name" component="div" className="error" />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <Field name="email" type="email" className="form-control" placeholder="demo@user.com" />
                <ErrorMessage name="email" component="div" className="error" />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Phone</label>
                <Field name="phone" className="form-control" placeholder="10-digit mobile" />
                <ErrorMessage name="phone" component="div" className="error" />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Role</label>
                <Field as="select" name="role" className="form-select">
                  <option value="user">User</option>
                  <option value="brahman">Brahman</option>
                </Field>
                <ErrorMessage name="role" component="div" className="error" />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Password</label>
                <Field name="password" type="password" className="form-control" placeholder="Min 6 characters" />
                <ErrorMessage name="password" component="div" className="error" />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Confirm Password</label>
                <Field name="confirmPassword" type="password" className="form-control" placeholder="Re-enter password" />
                <ErrorMessage name="confirmPassword" component="div" className="error" />
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">Address (optional)</label>
                <Field as="textarea" name="address" className="form-control" rows="3" placeholder="Flat/Street, City, PIN" />
                <ErrorMessage name="address" component="div" className="error" />
              </div>

              <div className="col-12 mb-3 form-check">
                <Field type="checkbox" name="terms" id="terms" className="form-check-input" />
                <label htmlFor="terms" className="form-check-label">
                  I agree to the <a href="#" className="text-decoration-none">Terms</a> &{" "}
                  <a href="#" className="text-decoration-none">Privacy</a>
                </label>
                <ErrorMessage name="terms" component="div" className="error mt-1" />
              </div>

              <div className="col-12">
                <Button type="primary" htmlType="submit" block loading={isSubmitting}>
                  Create Account
                </Button>
              </div>
            </div>
          </Form>
        )}
      </Formik>

      <div className="text-center mt-3">
        <small>
          Already have an account? <Link to="/login">Login</Link>
        </small>
      </div>
    </div>
  );
};

export default Register;
