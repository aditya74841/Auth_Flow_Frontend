"use client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
import { MAINURL } from "@/lib/constant";
import { Eye, EyeOff, Lock, ArrowLeft, CheckCircle } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

interface FormType {
  password: string;
}

export default function ResetForgetForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const { token } = useParams();
  const [form, setForm] = useState<FormType>({
    password: "",
  });
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const postData = {
        token: token,
        newPassword: form.password,
      };
      await axios.post(`${MAINURL}/users/reset-password`, postData);
      toast.success("Password changed successfully");
      setSuccess(true);

      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to reset password");
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className={cn("w-full", className)} {...props}>
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Password Reset Successful!
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Redirecting you to login...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600 text-white font-bold text-xl mb-4">
            L
          </div>
        </div>

        <div className="bg-white dark:bg-gray-950 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 p-8">
          <div className={cn("w-full", className)} {...props}>
            <div className="mb-8 space-y-2">
              <button
                onClick={() => router.push("/login")}
                className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors mb-6"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="text-sm font-medium">Back to login</span>
              </button>

              <h1 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">
                Reset your password
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Enter your new password below
              </p>
            </div>

            <form onSubmit={handlePasswordSubmit} className="space-y-6">
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  New Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    required
                    value={form.password}
                    onChange={handleChange}
                    className="pl-10 pr-10 h-11 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Must be at least 8 characters long
                </p>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-200"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Resetting...
                  </span>
                ) : (
                  "Reset Password"
                )}
              </Button>

              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                Remember your password?{" "}
                <a
                  href="/login"
                  className="font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                >
                  Sign in
                </a>
              </p>
            </form>
          </div>
        </div>

        <p className="text-center text-xs text-gray-500 mt-8">
          🔒 Your password is encrypted and secure
        </p>
      </div>
    </div>
  );
}

// "use client";
// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   Field,
//   FieldDescription,
//   FieldGroup,
//   FieldLabel,
// } from "@/components/ui/field";
// import { Input } from "@/components/ui/input";
// import axios from "axios";
// import { useState } from "react";
// import { toast } from "react-toastify";
// import { MAINURL } from "@/lib/constant";
// import { Eye, EyeOff } from "lucide-react";
// import { useParams } from "next/navigation";

// interface FormType {
//   //   token: string | undefined;
//   password: string;
// }
// export default function ResetForgetForm({
//   className,
//   ...props
// }: React.ComponentProps<"div">) {
//   const { token } = useParams(); // grabs the [token] from URL
//   console.log("The Token is ", token);
//   const [form, setForm] = useState<FormType>({
//     // token: token,
//     password: "",
//   });
//   const [showPassword, setShowPassword] = useState<boolean>(false);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { id, value } = e.target;
//     setForm((prev) => ({ ...prev, [id]: value }));
//   };

//   const handleEmailSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const postData = {
//         token: token,
//         newPassword: form.password,
//       };
//       const data = await axios.post(
//         `${MAINURL}/users/reset-password`,
//         postData
//       );
//       console.log("The data changed successfully", data);

//       // toast(CheckModal)
//       toast.success("Password changed successfully");
//     } catch (error: any) {
//       toast.error(error.response.data.message);
//     }
//   };
//   const changeVisibility = () => {
//     setShowPassword((prev) => !prev);
//   };

//   return (
//     <div
//       className={cn("flex flex-col gap-6  w-1/4 mx-auto mt-12", className)}
//       {...props}
//     >
//       <Card>
//         <CardHeader>
//           <CardTitle>Reset Password</CardTitle>
//           <CardDescription>Enter your password </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleEmailSubmit}>
//             <FieldGroup>
//               <Field>
//                 <div className="flex items-center">
//                   <FieldLabel htmlFor="password">Password</FieldLabel>
//                 </div>
//                 <div className="flex items-center justify-between space-x-4 ">
//                   <Input
//                     id="password"
//                     type={!showPassword ? "password" : "text "}
//                     required
//                     onChange={handleChange}
//                   />
//                   {!showPassword ? (
//                     <Eye onClick={changeVisibility} />
//                   ) : (
//                     <EyeOff onClick={changeVisibility} />
//                   )}
//                 </div>
//               </Field>
//               <Field>
//                 <Button type="submit" className="bg-blue-600 text-white">
//                   Submit
//                 </Button>

//                 <FieldDescription className="text-center">
//                   Already have an account? <a href="/login">Sign in</a>
//                 </FieldDescription>
//               </Field>
//             </FieldGroup>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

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
