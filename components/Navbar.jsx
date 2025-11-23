
import Link from "next/link";
import SignInOut from "./auth/SignInOut";
const Navbar = () => {
  return (
    <nav>
      <div className="container flex items-center justify-between py-4">
        <div className="nav-brand">
          <Link href="/">
            <p className="text-2xl font-bold">Eventry.</p>
          </Link>
        </div>

        <ul className="flex gap-4 text-[#9C9C9C]">
          <li><SignInOut /></li>
          <li>About</li>
          <li>Contact Us</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
