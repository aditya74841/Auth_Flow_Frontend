"use client";

import { MAINURL } from "@/lib/constant";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  User,
  Mail,
  Shield,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Send,
  ArrowLeft,
  Edit2,
  LogOut,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  loginType: string;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

const ProfilePage = () => {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [resendingEmail, setResendingEmail] = useState<boolean>(false);

  useEffect(() => {
    const handleGetProfile = async () => {
      try {
        const { data } = await axios.get(`${MAINURL}/users/me`, {
          withCredentials: true,
        });

        setProfile(data.data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    handleGetProfile();
  }, []);

  const handleResendVerification = async () => {
    setResendingEmail(true);
    try {
      await axios.get(`${MAINURL}/users/resend-verification`, {
        withCredentials: true,
      });

      toast.success("Verification email sent successfully!");
    } catch (error) {
      toast.error("Failed to send verification email");
    } finally {
      setResendingEmail(false);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.get(`${MAINURL}/users/logout`, {
        withCredentials: true,
      });
      toast.success("Logged out successfully");
      router.push("/login");
    } catch (error) {
      toast.error("Failed to logout");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin mx-auto" />
          <p className="text-gray-600 dark:text-gray-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center space-y-4">
          <XCircle className="w-16 h-16 text-red-500 mx-auto" />
          <p className="text-red-600 dark:text-red-400 font-medium">
            Failed to load profile
          </p>
          <button
            onClick={() => router.push("/")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  // Get initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        {/* Profile Header Card */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
          {/* Cover Image */}
          <div className="h-32 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600" />

          {/* Profile Info */}
          <div className="px-6 pb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-16 mb-6">
              {/* Avatar */}
              <div className="relative">
                <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-3xl font-bold border-4 border-white dark:border-gray-900 shadow-xl">
                  {getInitials(profile.name)}
                </div>
                {profile.isEmailVerified && (
                  <div className="absolute bottom-2 right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-900">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>

              {/* Name and Role */}
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {profile.name}
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  {profile.email}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                    {profile.role}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                    {profile.loginType}
                  </span>
                </div>
              </div>

              {/* Edit Button */}
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <Edit2 className="h-4 w-4" />
                <span className="font-medium">Edit Profile</span>
              </button>
            </div>
          </div>
        </div>

        {/* Email Verification Alert */}
        {!profile.isEmailVerified && (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-yellow-100 dark:bg-yellow-900/40 rounded-lg flex items-center justify-center">
                <Mail className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-1">
                  Email Verification Required
                </h3>
                <p className="text-sm text-yellow-800 dark:text-yellow-200 mb-4">
                  Please verify your email address to unlock all features. Check your
                  inbox for the verification link.
                </p>
                <button
                  onClick={handleResendVerification}
                  disabled={resendingEmail}
                  className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {resendingEmail ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Resend Verification Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Account Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Personal Information
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                    Full Name
                  </p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {profile.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                    Email Address
                  </p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {profile.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                    Account Role
                  </p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                    {profile.role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Account Status */}
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Account Status
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    profile.isEmailVerified
                      ? "bg-green-50 dark:bg-green-900/20"
                      : "bg-red-50 dark:bg-red-900/20"
                  }`}
                >
                  {profile.isEmailVerified ? (
                    <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                    Email Verification
                  </p>
                  <p
                    className={`text-sm font-medium ${
                      profile.isEmailVerified
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {profile.isEmailVerified ? "Verified" : "Not Verified"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                    Login Method
                  </p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                    {profile.loginType}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-orange-50 dark:bg-orange-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                    Member Since
                  </p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {new Date(profile.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-teal-50 dark:bg-teal-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                    Last Updated
                  </p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {new Date(profile.updatedAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Account Actions */}
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Account Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <Edit2 className="h-4 w-4" />
              <span className="font-medium">Edit Profile</span>
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <Shield className="h-4 w-4" />
              <span className="font-medium">Security</span>
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg transition-colors">
              <XCircle className="h-4 w-4" />
              <span className="font-medium">Delete Account</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;



// "use client";

// import { MAINURL } from "@/lib/constant";
// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import { toast } from "react-toastify";

// interface UserProfile {
//   id: string;
//   name: string;
//   email: string;
//   role: string;
//   loginType: string;
//   isEmailVerified: boolean;
//   createdAt: string;
//   updatedAt: string;
// }

// const ProfilePage = () => {
//   const [profile, setProfile] = useState<UserProfile | null>(null);
//   const [loading, setLoading] = useState<boolean>(true);

//   useEffect(() => {
//     const handleGetProfile = async () => {
//       try {
//         const { data } = await axios.get(`${MAINURL}/users/me`, {
//           withCredentials: true,
//         });

//         // console.log("✅ Profile data:", data);
//         setProfile(data.data);
//         toast.success("Profile loaded successfully");
//       } catch (error) {
//         console.error(error);
//         toast.error("Something went wrong while fetching profile");
//       } finally {
//         setLoading(false);
//       }
//     };

//     handleGetProfile();
//   }, []);

//   const handleResetVerification = async () => {
//     try {
//       const data = await axios.get(`${MAINURL}/users/resend-verification`, {
//         withCredentials: true,
//       });

//       // console.log("✅ Profile data:", data);
//       //   setProfile(data.data);
//       toast.success("Link sent to you email");
//     } catch (error) {
//       //   console.error(error);
//       toast.error("Something went wrong while sending the email");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen text-gray-500">
//         Loading profile...
//       </div>
//     );
//   }

//   if (!profile) {
//     return (
//       <div className="flex items-center justify-center min-h-screen text-red-500">
//         Failed to load profile.
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-md bg-white">
//       <h1 className="text-2xl font-bold mb-4 text-center">👤 Profile</h1>
//       <div className="space-y-2">
//         <div>
//           <strong>Name:</strong> {profile.name}
//         </div>
//         <div>
//           <strong>Email:</strong> {profile.email}
//         </div>
//         <div>
//           <strong>Role:</strong> {profile.role}
//         </div>
//         <div>
//           <strong>Login Type:</strong> {profile.loginType}
//         </div>
//         <div>
//           <div className="flex items-center justify-between">
//             <strong>
//               Email Verified: {profile.isEmailVerified ? "✅ Yes" : "❌ No"}
//             </strong>{" "}
//             <button
//               className="bg-blue-500 px-2 py-2 rounded-xl text-white"
//               onClick={handleResetVerification}
//             >
//               Resend Verifcaion
//             </button>
//           </div>
//           visit email to verify the email
//         </div>
//         <div>
//           <strong>Created At:</strong>{" "}
//           {new Date(profile.createdAt).toLocaleString()}
//         </div>
//         <div>
//           <strong>Last Updated:</strong>{" "}
//           {new Date(profile.updatedAt).toLocaleString()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfilePage;

