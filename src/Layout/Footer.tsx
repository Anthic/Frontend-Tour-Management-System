import Logo from "../assets/Icons/Logo";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10"></div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-purple-500 to-teal-400"></div>

      <div className="relative z-10    py-12 w-11/12 mx-auto">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-12">
          {/* Company Info & Newsletter */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="text-teal-400 flex-shrink-0">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/10 backdrop-blur-sm rounded-xl p-2 border border-white/20 hover:bg-white/20 transition-all duration-300 shadow-lg">
                  <Logo />
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                WanderWise
              </h3>
            </div>

            <p className="text-gray-300 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
              Discover the world with our expertly crafted tours. From
              breathtaking adventures to cultural experiences, we create
              unforgettable journeys tailored just for you.
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/20">
              <h4 className="text-lg font-semibold mb-3 sm:mb-4 text-white">
                Stay Updated
              </h4>
              <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                Get exclusive travel deals and destination insights.
              </p>

              <form className="space-y-3 sm:space-y-0 sm:flex sm:gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full sm:flex-1 px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent backdrop-blur-sm text-sm sm:text-base"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-2.5 sm:py-3 bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-teal-400 text-sm sm:text-base"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Tour Services */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold mb-6 text-white flex items-center">
              <svg
                className="w-5 h-5 mr-2 text-teal-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Tour Services
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Adventure Tours
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Cultural Experiences
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>City Breaks
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Wildlife Safari
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Luxury Cruises
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Group Tours
                </a>
              </li>
            </ul>
          </div>

          {/* Destinations */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold mb-6 text-white flex items-center">
              <svg
                className="w-5 h-5 mr-2 text-teal-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"
                />
              </svg>
              Popular Destinations
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Paris, France
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Tokyo, Japan
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Bali, Indonesia
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Rome, Italy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Santorini, Greece
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>New York, USA
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold mb-6 text-white flex items-center">
              <svg
                className="w-5 h-5 mr-2 text-teal-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Support
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Help Center
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Live Chat
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Travel Insurance
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Booking Changes
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Cancellations
                </a>
              </li>
            </ul>
          </div>

          {/* Company Info */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold mb-6 text-white flex items-center">
              <svg
                className="w-5 h-5 mr-2 text-teal-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
              Company
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Our Team
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Careers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Press & Media
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Partnerships
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-teal-400 transition-colors duration-200 flex items-center"
                >
                  <span className="mr-2">→</span>Sustainability
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/20">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start mb-2">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-teal-400 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span className="font-semibold text-sm sm:text-base">
                  Call Us
                </span>
              </div>
              <p className="text-gray-300 text-sm sm:text-base">
                +1 (555) 123-4567
              </p>
              <p className="text-gray-300 text-xs sm:text-sm">
                24/7 Travel Support
              </p>
            </div>

            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start mb-2">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-teal-400 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span className="font-semibold text-sm sm:text-base">
                  Email Us
                </span>
              </div>
              <p className="text-gray-300 text-sm sm:text-base break-all sm:break-normal">
                hello@wanderwise.com
              </p>
              <p className="text-gray-300 text-xs sm:text-sm">
                Quick Response Guaranteed
              </p>
            </div>

            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start mb-2">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-teal-400 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                </svg>
                <span className="font-semibold text-sm sm:text-base">
                  Visit Us
                </span>
              </div>
              <p className="text-gray-300 text-sm sm:text-base">
                123 Travel Street
              </p>
              <p className="text-gray-300 text-xs sm:text-sm">
                Adventure City, AC 12345
              </p>
            </div>
          </div>
        </div>

        {/* Social Media & Bottom Section */}
        <div className="pt-6 sm:pt-8 border-t border-white/20">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
              <p className="text-gray-400 text-xs sm:text-sm">
                &copy; {new Date().getFullYear()} WanderWise Travel Management.
                All rights reserved.
              </p>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-4 text-xs">
                <a
                  href="#"
                  className="text-gray-400 hover:text-teal-400 transition-colors duration-200 whitespace-nowrap"
                >
                  Privacy Policy
                </a>
                <span className="text-gray-600 hidden sm:inline">•</span>
                <a
                  href="#"
                  className="text-gray-400 hover:text-teal-400 transition-colors duration-200 whitespace-nowrap"
                >
                  Terms of Service
                </a>
                <span className="text-gray-600 hidden sm:inline">•</span>
                <a
                  href="#"
                  className="text-gray-400 hover:text-teal-400 transition-colors duration-200 whitespace-nowrap"
                >
                  Cookie Policy
                </a>
                <span className="text-gray-600 hidden sm:inline">•</span>
                <a
                  href="#"
                  className="text-gray-400 hover:text-teal-400 transition-colors duration-200 whitespace-nowrap"
                >
                  Refund Policy
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
              <span className="text-gray-400 text-xs sm:text-sm">
                Follow Us:
              </span>
              <div className="flex gap-2 sm:gap-3">
                <a
                  href="#"
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110 group"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300 group-hover:text-teal-400 transition-colors"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110 group"
                >
                  <svg
                    className="w-5 h-5 text-gray-300 group-hover:text-teal-400 transition-colors"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110 group"
                >
                  <svg
                    className="w-5 h-5 text-gray-300 group-hover:text-teal-400 transition-colors"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110 group"
                >
                  <svg
                    className="w-5 h-5 text-gray-300 group-hover:text-teal-400 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110 group"
                >
                  <svg
                    className="w-5 h-5 text-gray-300 group-hover:text-teal-400 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0v2a2 2 0 002 2M8 6V4H6a2 2 0 00-2 2v2m0 0v8a2 2 0 002 2h2M8 18h8"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
