import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Navbar({ onLogout }) {
  return (
    <div className="border-b">
      <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-semibold">InstaClone</h1>

        <div className="flex gap-3">
          <Link to="/">
            <Button variant="ghost" size="sm">
              Home
            </Button>
          </Link>

          <Link to="/profile">
            <Button variant="ghost" size="sm">
              Profile
            </Button>
          </Link>

          <Button variant="outline" size="sm" onClick={onLogout}>
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
