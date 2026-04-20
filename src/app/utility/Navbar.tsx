import DestinationDropdown from "./DestinationDropdown.tsx/DestinationDropdown";
import "../../../app/styles/navbar.css";

export default function Navbar({ theme }: { theme: "white" | "transparent" }) {
  return (
    <nav className={`navbar ${theme}`}>
      <div className={`nav-links ${theme}`}>
        <a href="/" className="link">
          Home
        </a>
        <DestinationDropdown theme={theme} />
      </div>
      <div className="logo-container">
        <a className="logo-icon" href="/">
          <img src="/logo/shubhaa-tales.png" alt="logo" />
        </a>
      </div>
      <div className={`nav-links ${theme}`}>
        <a href="/about-us">About Us</a>
      </div>
    </nav>
  );
}
// const Navbar = ({theme}):{theme: "light" | "dark";} => {
//   return (
//     <nav className="navbar">

//     </nav>
//   );
// };
// export default Navbar;
