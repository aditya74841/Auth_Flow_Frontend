"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";

interface FormType {
  name: string;
  email: string;
  password: string;
}

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const [form, setForm] = useState<FormType>({
    name: "Aditya Ranjan",
    email: "a@gmail.com",
    password: "dksfkjfsd",
  });
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    // console.log("the id is ", id);
    // console.log("The value is ", value);
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await axios.post(
        "http://localhost:8080/api/v1/users/register",
        form
      );
      toast.success("Form submitted successfully");
      console.log("Form submitted successfully", data);
    } catch (error: any) {
      toast.error(error.response.data.message);
      // "Something went wrong",
      console.log("The Error is ", error.response.data.message);
    }
  };

  const changeVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Full Name</FieldLabel>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                required
                onChange={handleChange}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                onChange={handleChange}
              />
              <FieldDescription>
                We&apos;ll use this to contact you. We will not share your email
                with anyone else.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <div className="flex items-center justify-between space-x-4 ">
                <Input
                  id="password"
                  type={!showPassword ? "password" : "text "}
                  required
                  onChange={handleChange}
                />
                {!showPassword ? (
                  <Eye onClick={changeVisibility} />
                ) : (
                  <EyeOff onClick={changeVisibility} />
                )}
              </div>

              <FieldDescription>
                Must be at least 8 characters long.
              </FieldDescription>
            </Field>
            {/* <Field>
              <FieldLabel htmlFor="confirm-password">
                Confirm Password
              </FieldLabel>
              <Input id="confirm-password" type="password" required />
              <FieldDescription>Please confirm your password.</FieldDescription>
            </Field> */}
            <FieldGroup>
              <Field>
                <Button type="submit" className="bg-blue-500 text-white">
                  Create Account
                </Button>

                <Button variant="outline" type="button">
                  Sign up with Google
                </Button>
                <FieldDescription className="px-6 text-center">
                  Already have an account? <a href="/login">Sign in</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
