"use client";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
import { MAINURL } from "@/lib/constant";
import { Mail, ArrowLeft, CheckCircle, Send } from "lucide-react";
import { useRouter } from "next/navigation";

interface FormType {
  email: string;
}

export function ForgetForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const [form, setForm] = useState<FormType>({
    email: "",
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [emailSent, setEmailSent] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await axios.post(`${MAINURL}/users/forgot-password`, form);
      toast.success("Reset link sent to your email!");
      setEmailSent(true);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to send reset link");
    } finally {
      setIsLoading(false);
    }
  };

  if (emailSent) {
    return (
      <div className={cn("w-full", className)} {...props}>
        {/* Success State */}
        <div className="text-center space-y-6">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
            </div>
          </div>

          {/* Success Message */}
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Check your email
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              We've sent a password reset link to
            </p>
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              {form.email}
            </p>
          </div>

          {/* Instructions */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-2">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Click the link in the email to reset your password. If you don't see
              the email, check your spam folder.
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={() => setEmailSent(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg font-medium text-gray-700 dark:text-gray-300 transition-colors"
            >
              <Send className="h-4 w-4" />
              Resend email
            </button>

            <a
              href="/login"
              className="block text-center text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
            >
              Back to sign in
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("w-full", className)} {...props}>
      {/* Header Section */}
      <div className="mb-8 space-y-2">
        <button
          onClick={() => router.push("/login")}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm font-medium">Back to login</span>
        </button>

        <h1 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">
          Forgot password?
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          No worries, we'll send you reset instructions
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleEmailSubmit} className="space-y-6">
        {/* Email Field */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Email
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              required
              value={form.email}
              onChange={handleChange}
              className="pl-10 h-11 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 focus:border-blue-500 focus:ring-blue-500 transition-colors"
            />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Enter the email address associated with your account
          </p>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-200"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              Sending...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Send className="h-4 w-4" />
              Reset password
            </span>
          )}
        </Button>

        {/* Sign In Link */}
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

// interface FormType {
//   email: string;
// }
// export function ForgetForm({
//   className,
//   ...props
// }: React.ComponentProps<"div">) {
//   const [form, setForm] = useState<FormType>({
//     email: "",
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { id, value } = e.target;
//     setForm((prev) => ({ ...prev, [id]: value }));
//   };

//   const handleEmailSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const data = await axios.post(
//         `${MAINURL}/users/forgot-password`,
//         form
//       );
//       // toast(CheckModal)
//       toast.success("Reset Link send to the email");
//     } catch (error: any) {
//       toast.error(error.response.data.message);
//     }
//   };

//   return (
//     <div className={cn("flex flex-col gap-6", className)} {...props}>
//       <Card>
//         <CardHeader>
//           <CardTitle>Forget Password</CardTitle>
//           <CardDescription>Enter your email to get the Link</CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleEmailSubmit}>
//             <FieldGroup>
//               <Field>
//                 <FieldLabel htmlFor="email">Email</FieldLabel>
//                 <Input
//                   id="email"
//                   type="email"
//                   placeholder="m@example.com"
//                   required
//                   onChange={handleChange}
//                 />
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
