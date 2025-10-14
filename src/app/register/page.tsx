"use client";
import React, { useState } from "react";

interface FormType {
  name: string;
  email: string;
  password: string;
}
const Register = () => {
  const [form, setForm] = useState<FormType>({
    name: "Aditya Ranjan",
    email: "a@gmail.com",
    password: "dksfkjfsd",
  });
  return (
    <div>
      {form.name}
      {form.email}
      {form.password}
      
    </div>
  );
};

export default Register;
