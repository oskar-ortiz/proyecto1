import Image from "next/image";

export default function SignUp() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-purple-950 via-purple-900 to-pink-800 flex items-center justify-center p-4 md:p-0 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink-500 rounded-full filter blur-3xl opacity-10 animate-pulse"></div>
      
      <section className="w-full max-w-7xl flex flex-col md:flex-row items-stretch justify-center gap-8 md:gap-12 relative z-10">
        
        {/* Left Section - Image */}
        <article className="w-full md:w-1/2 flex items-center justify-center order-2 md:order-1 p-4 md:p-0">
          <div className="relative w-full max-w-sm md:max-w-none h-80 md:h-auto md:min-h-full rounded-4xl overflow-hidden shadow-2xl group">
            <Image
              src="/images/astronauta.jpg"
              alt="Astronaut exploring new frontiers"
              fill
              priority
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex items-end justify-center pb-8 md:pb-12">
              <p className="text-white text-center text-lg md:text-2xl font-bold leading-tight max-w-xs px-6">
                Exploring new frontiers, one step at a time.
              </p>
            </div>
            {/* Premium Border Glow */}
            <div className="absolute inset-0 rounded-4xl border-2 border-white/10 pointer-events-none"></div>
          </div>
        </article>

        {/* Right Section - Form */}
        <article className="w-full md:w-1/2 flex items-center justify-center order-1 md:order-2 p-4 md:p-0">
          <div className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 border border-white/20">
            
            {/* Premium Header */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-2 text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Create Account
              </h1>
              <p className="text-center text-gray-500 text-sm font-medium">Join millions exploring new frontiers</p>
            </div>

            {/* Social Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-300 rounded-xl py-3.5 font-bold text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:border-purple-300 transition-all duration-300 group">
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span>Google</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-300 rounded-xl py-3.5 font-bold text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:border-purple-300 transition-all duration-300 group">
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="#1877F2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Facebook</span>
              </button>
            </div>

            {/* Divider Premium */}
            <div className="flex items-center gap-3 mb-8">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
              <span className="text-xs text-gray-500 font-semibold px-2 uppercase tracking-wide">Or continue with email</span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
            </div>

            {/* Form */}
            <form className="flex flex-col gap-5">
              
              {/* Name Input */}
              <div className="flex flex-col gap-2.5">
                <label htmlFor="name" className="text-xs font-bold text-gray-800 uppercase tracking-wide">Full Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Enter your full name"
                  className="w-full px-5 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 placeholder-gray-400 font-medium text-gray-900 bg-gray-50/50"
                />
              </div>

              {/* Email/Phone Input */}
              <div className="flex flex-col gap-2.5">
                <label htmlFor="email" className="text-xs font-bold text-gray-800 uppercase tracking-wide">Email or Phone</label>
                <input
                  type="text"
                  id="email"
                  placeholder="example@email.com or +1 (555) 123-4567"
                  className="w-full px-5 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 placeholder-gray-400 font-medium text-gray-900 bg-gray-50/50"
                />
              </div>

              {/* Username Input */}
              <div className="flex flex-col gap-2.5">
                <label htmlFor="username" className="text-xs font-bold text-gray-800 uppercase tracking-wide">Username</label>
                <input
                  type="text"
                  id="username"
                  placeholder="Create your unique username"
                  className="w-full px-5 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 placeholder-gray-400 font-medium text-gray-900 bg-gray-50/50"
                />
              </div>

              {/* Password Input */}
              <div className="flex flex-col gap-2.5">
                <label htmlFor="password" className="text-xs font-bold text-gray-800 uppercase tracking-wide">Password</label>
                <input
                  type="password"
                  id="password"
                  placeholder="Create a strong password"
                  className="w-full px-5 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 placeholder-gray-400 font-medium text-gray-900 bg-gray-50/50"
                />
              </div>

              {/* Checkbox */}
              <div className="flex items-start gap-3 mt-4 mb-2">
                <input
                  type="checkbox"
                  id="terms"
                  className="mt-1.5 w-5 h-5 rounded-lg border-2 border-gray-300 cursor-pointer accent-purple-600 transition-all"
                />
                <label htmlFor="terms" className="text-sm text-gray-700 cursor-pointer leading-relaxed">
                  I agree to all <span className="font-semibold text-purple-600 hover:text-purple-700">terms</span> and <span className="font-semibold text-purple-600 hover:text-purple-700">privacy policy</span>
                </label>
              </div>

              {/* Sign Up Button - Premium */}
              <button
                type="submit"
                className="w-full mt-6 bg-gradient-to-r from-purple-600 via-purple-500 to-pink-600 text-white font-black py-4 rounded-xl hover:from-purple-700 hover:via-purple-600 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 uppercase tracking-wider text-sm"
              >
                Sign up
              </button>

            </form>

            {/* Login Link - Premium */}
            <p className="text-center text-gray-700 text-sm mt-8 font-medium">
              Already have an account?{" "}
              <a href="#" className="font-black text-purple-600 hover:text-pink-600 transition-colors duration-300 underline-offset-2 hover:underline">
                Log in
              </a>
            </p>

          </div>
        </article>

      </section>
    </main>
  );
}
