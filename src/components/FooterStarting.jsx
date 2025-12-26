import {
  FaTiktok,
  FaXTwitter,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa6";
import image4 from "../images/image_4.jpg";

export default function FooterStarting() {
  return (
    <footer className="relative border-t border-gray-200 bg-gray-50 px-[74px] py-10">
      <div className="mx-auto max-w-7xl">
        {/* Country title */}
        <h4 className="mb-6 font-bold text-gray-800">Country</h4>

        {/* Countries list */}
        <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm text-gray-700">
          {[
            "United States", "Canada", "United Kingdom", "Australia",
            "New Zealand", "Germany", "France", "Spain", "Italy", "Japan",
            "South Korea", "India", "China", "Mexico", "Sweden",
            "Netherlands", "Switzerland", "Brazil", "Poland", "Turkey",
            "Ukraine", "Taiwan", "Vietnam", "Indonesia",
            "Philippines", "Russia",
          ].map((country) => (
            <span key={country} className="cursor-pointer hover:underline">
              {country}
            </span>
          ))}
        </div>

        {/* Bottom row */}
        <div className="mt-10 flex items-center justify-between">
          {/* Social icons */}
          <div className="flex items-center gap-6 text-gray-600">
            <FaTiktok className="h-4 w-4 cursor-pointer hover:text-gray-900" />
            <FaXTwitter className="h-4 w-4 cursor-pointer hover:text-gray-900" />
            <FaFacebookF className="h-4 w-4 cursor-pointer hover:text-gray-900" />
            <FaInstagram className="h-4 w-4 cursor-pointer hover:text-gray-900" />
            <FaYoutube className="h-4 w-4 cursor-pointer hover:text-gray-900" />
            <FaLinkedinIn className="h-4 w-4 cursor-pointer hover:text-gray-900" />
          </div>
        </div>

        {/* Copyright */}
        <p className="mt-6 text-sm text-gray-500">© 2025 Quizlet, Inc.</p>
      </div>

      {/* Image in bottom right corner */}
      <img
        src={image4}
        alt="Bottom corner image"
        className="absolute bottom-9 right-10 h-[70px] w-auto"
      />
    </footer>
  );
}
