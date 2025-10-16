import { SignupForm } from "@/components/signup-form";

export default function Page() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Visual/Brand Section */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-12 items-center justify-center relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl" />
        
        {/* Content */}
        <div className="relative z-10 text-white space-y-6 max-w-lg">
          <h2 className="text-4xl font-bold leading-tight">
            Join our community of creators
          </h2>
          <p className="text-lg text-blue-100">
            Start your journey today and unlock powerful tools to boost your productivity and collaboration.
          </p>
          
          {/* Benefits List */}
          <div className="space-y-4 pt-8">
            {[
              { title: "Free forever", desc: "No credit card required" },
              { title: "Instant setup", desc: "Get started in seconds" },
              { title: "24/7 support", desc: "We're here to help" }
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-white">{benefit.title}</h3>
                  <p className="text-sm text-blue-100">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="pt-8 border-t border-white/10">
            <p className="text-sm text-blue-100 mb-4">Trusted by teams at</p>
            <div className="flex items-center gap-8 opacity-70">
              <div className="text-white font-semibold">Company A</div>
              <div className="text-white font-semibold">Company B</div>
              <div className="text-white font-semibold">Company C</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white dark:bg-gray-950">
        <div className="w-full max-w-md">
          <SignupForm />
        </div>
      </div>
    </div>
  );
}



// import { SignupForm } from "@/components/signup-form"

// export default function Page() {
//   return (
//     <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
//       <div className="w-full max-w-sm">
//         <SignupForm />
//       </div>
//     </div>
//   )
// }
