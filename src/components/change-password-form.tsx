"use client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
import { MAINURL } from "@/lib/constant";
import { Eye, EyeOff, Lock, CheckCircle, Shield, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface FormType {
  newPassword: string;
  oldPassword: string;
}

export default function ChangePasswordForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const [form, setForm] = useState<FormType>({
    newPassword: "",
    oldPassword: "",
  });
  const [showOldPassword, setShowOldPassword] = useState<boolean>(false);
  const [showNewPassword, setShowNewPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await axios.post(`${MAINURL}/users/change-password`, form, {
        withCredentials: true,
      });
      toast.success("Password changed successfully");
      setForm({ newPassword: "", oldPassword: "" });
      
      // Optional: redirect after success
      setTimeout(() => {
        router.push("/profile");
      }, 1500);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to change password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("w-full", className)} {...props}>
      {/* Header Section */}
      <div className="mb-8 space-y-2">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm font-medium">Back</span>
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">
          Change Password
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Update your password to keep your account secure
        </p>
      </div>

      {/* Security Notice */}
      <div className="mb-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex gap-3">
          <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-1">
              Security Tip
            </p>
            <p className="text-xs text-blue-700 dark:text-blue-200">
              Choose a strong password with at least 8 characters, including uppercase, lowercase, numbers, and special characters.
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleChangePassword} className="space-y-5">
        {/* Current Password Field */}
        <div className="space-y-2">
          <label
            htmlFor="oldPassword"
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Current Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              id="oldPassword"
              type={showOldPassword ? "text" : "password"}
              placeholder="Enter current password"
              required
              value={form.oldPassword}
              onChange={handleChange}
              className="pl-10 pr-10 h-11 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 focus:border-blue-500 focus:ring-blue-500 transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowOldPassword(!showOldPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              {showOldPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* New Password Field */}
        <div className="space-y-2">
          <label
            htmlFor="newPassword"
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            New Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              id="newPassword"
              type={showNewPassword ? "text" : "password"}
              placeholder="Enter new password"
              required
              value={form.newPassword}
              onChange={handleChange}
              className="pl-10 pr-10 h-11 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 focus:border-blue-500 focus:ring-blue-500 transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              {showNewPassword ? (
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

        {/* Password Requirements */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-2">
          <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
            Password must contain:
          </p>
          <div className="space-y-2">
            {[
              "At least 8 characters",
              "One uppercase letter",
              "One lowercase letter",
              "One number",
            ].map((req, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full border-2 border-gray-300 dark:border-gray-600 flex-shrink-0" />
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {req}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            className="flex-1 h-11 border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isLoading}
            className="flex-1 h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-200"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                Updating...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4" />
                Update Password
              </span>
            )}
          </Button>
        </div>
      </form>

      {/* Forgot Password Link */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Forgot your current password?{" "}
          <a
            href="/forgot-password"
            className="font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
          >
            Reset it here
          </a>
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
//   newPassword: string;
//   oldPassword: string;
// }
// export default function ChangePasswordForm({
//   className,
//   ...props
// }: React.ComponentProps<"div">) {
//   const [form, setForm] = useState<FormType>({
  
//     newPassword: "",
//     oldPassword: "",
//   });
//   const [showPassword, setShowPassword] = useState<boolean>(false);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { id, value } = e.target;
//     setForm((prev) => ({ ...prev, [id]: value }));
//   };

//   const handleChangePassword = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {

//         console.log("The form is ",form)
//       const data = await axios.post(`${MAINURL}/users/change-password`, form, {
//         withCredentials: true,
//       });
//       //   console.log("The data changed successfully", data);

//       // toast(CheckModal)
//       toast.success("Password changed successfully");
//     } catch (error: any) {
//       toast.error(error.response.data.message);
//     }
//   };
//   const changeVisibility = () => {
//     setShowPassword((prev) => !prev);
//   };

// //   console.log(form)
//   return (
//     <div
//       className={cn("flex flex-col gap-6  w-1/4 mx-auto mt-12", className)}
//       {...props}
//     >
//       <Card>
//         <CardHeader>
//           <CardTitle>Change Password</CardTitle>
//           <CardDescription>Enter your password </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleChangePassword}>
//             <FieldGroup>
//               <Field>
//                 <div className="flex items-center">
//                   <FieldLabel htmlFor="password">Old Password</FieldLabel>
//                 </div>
//                 <div className="flex items-center justify-between space-x-4 ">
//                   <Input
//                     id="oldPassword"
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
//                 <div className="flex items-center">
//                   <FieldLabel htmlFor="password">New Password</FieldLabel>
//                 </div>
//                 <div className="flex items-center justify-between space-x-4 ">
//                   <Input
//                     id="newPassword"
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
