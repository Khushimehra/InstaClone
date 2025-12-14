import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="border-b bg-white">
      <div className="max-w-[975px] mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-xl font-semibold">
          InstaClone
        </Link>

        {/* Profile Icon */}
        <Link to="/profile">
          <div className="w-8 h-8 rounded-full border bg-gray-200 flex items-center justify-center">
            {/* simple user icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="gray"
              className="w-5 h-5"
            >
              <path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" />
            </svg>
          </div>
        </Link>
      </div>
    </div>
  );
}
