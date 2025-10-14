"use client";
import { cn } from "@/lib/utils";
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
import { useState } from "react";
import { toast } from "react-toastify";
import { MAINURL } from "@/lib/constant";
import { Eye, EyeOff } from "lucide-react";
import { useParams } from "next/navigation";

interface FormType {
  //   token: string | undefined;
  password: string;
}
export default function ResetForgetForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { token } = useParams(); // grabs the [token] from URL
  console.log("The Token is ", token);
  const [form, setForm] = useState<FormType>({
    // token: token,
    password: "",
  });
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const postData = {
        token: token,
        newPassword: form.password,
      };
      const data = await axios.post(
        `${MAINURL}/users/reset-password`,
        postData
      );
      console.log("The data changed successfully", data);

      // toast(CheckModal)
      toast.success("Password changed successfully");
    } catch (error: any) {
      toast.error(error.response.data.message);
    }
  };
  const changeVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div
      className={cn("flex flex-col gap-6  w-1/4 mx-auto mt-12", className)}
      {...props}
    >
      <Card>
        <CardHeader>
          <CardTitle>Reset Password</CardTitle>
          <CardDescription>Enter your password </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleEmailSubmit}>
            <FieldGroup>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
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
              </Field>
              <Field>
                <Button type="submit" className="bg-blue-600 text-white">
                  Submit
                </Button>

                <FieldDescription className="text-center">
                  Already have an account? <a href="/login">Sign in</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

// "use client";
// import { useParams } from "next/navigation";

// export default function ResetPasswordPage() {
//   const { token } = useParams();
//   console.log("The Token is ", token);
//   return (
//     <main style={{ padding: 40 }}>
//       <h1>Reset Password</h1>
//       <p>Token from URL: {token}</p>
//     </main>
//   );
// }
