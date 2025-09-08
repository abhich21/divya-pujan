import React from "react";
import { Formik, Form, Field } from "formik";
import { Button } from "antd";
import { toast } from "react-toastify";

const BrahmanEnroll = () => {
  const handleSubmit = (values) => {
    toast.success("Enrollment submitted (demo).");
    console.log(values);
  };

  return (
    <div className="container py-5">
      <h2 className="text-orange mb-4">Brahman Enroll</h2>
      <Formik initialValues={{ name: "", phone: "" }} onSubmit={handleSubmit}>
        {() => (
          <Form>
            <div className="mb-3">
              <Field name="name" placeholder="Name" className="form-control" />
            </div>
            <div className="mb-3">
              <Field name="phone" placeholder="Phone" className="form-control" />
            </div>
            <Button type="primary" htmlType="submit">Submit</Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default BrahmanEnroll;
