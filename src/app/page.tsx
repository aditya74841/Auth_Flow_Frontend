"use client";

import { MAINURL } from "@/lib/constant";
import axios from "axios";
import { LogOut, User, ArrowRight, Zap, Shield, TrendingUp } from "lucide-react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await axios.get(`${MAINURL}/users/logout`, {
        withCredentials: true,
      });
      toast.success("Logged out successfully");
      router.push("/login");
    } catch (error) {
      toast.error("Something went wrong while logging out");
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Navigation */}
      <nav className="border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">
                L
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                Your App
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <a
                href="/profile"
                className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <User className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Profile
                </span>
              </a>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                <LogOut className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Logout
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-medium">
            <Zap className="h-4 w-4" />
            Welcome to your dashboard
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
            Your productivity hub
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              starts here
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Manage your projects, collaborate with your team, and track your progress 
            all in one beautiful, intuitive interface.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <a
              href="/dashboard"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors group"
            >
              Go to Dashboard
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/profile"
              className="px-6 py-3 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg font-medium text-gray-700 dark:text-gray-300 transition-colors"
            >
              View Profile
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Zap,
              title: "Lightning Fast",
              description: "Experience blazing fast performance with optimized workflows",
            },
            {
              icon: Shield,
              title: "Secure & Private",
              description: "Your data is encrypted and protected with enterprise-grade security",
            },
            {
              icon: TrendingUp,
              title: "Grow Together",
              description: "Scale effortlessly as your team and projects expand",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-lg transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
