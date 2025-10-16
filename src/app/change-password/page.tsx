
import ChangePasswordForm from "@/components/change-password-form";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {/* Navigation Bar */}
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">
                L
              </div>
              <span className="text-xl font-semibold text-gray-900 dark:text-white">
                Account Security
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="bg-white dark:bg-gray-950 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 p-8">
          <ChangePasswordForm />
        </div>
      </div>
    </div>
  );
}



// import ChangePasswordForm from "@/components/change-password-form";

// export default function Page() {
//   return (
//     <div className="">
//       <div className="">
//         <ChangePasswordForm />
//       </div>
//     </div>
//   );
// }
