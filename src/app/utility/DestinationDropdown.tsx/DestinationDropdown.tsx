import { destinations } from "@/src/config/destinations";
import "../../../../app/styles/destinationDropdown.css";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

interface DestinationDropdownProps {
  theme: string;
}
const DestinationDropdown: React.FC<DestinationDropdownProps> = ({ theme }) => {
  const [activeCountry, setActiveCountry] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const ref = useRef<HTMLDivElement | null>(null);

  const router = useRouter();

  /* Remove Dropdown when click outside */
  useEffect(() => {
    const handleClickOutside = (event: globalThis.MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleCountryClick = (countryKey: string) => {
    router.push(`/category/${countryKey}`);
    setIsOpen(false); // optional: close dropdown
  };

  return (
    <div className="dropdown" ref={ref}>
      <button
        onMouseEnter={() => setIsOpen((open) => !open)}
        className={`all-destination-dropdown-btn ${theme}`}
      >
        All Destinations ▾
      </button>
      {isOpen && (
        <div className="menu">
          <ul className="menu-left">
            {Object.entries(destinations).map(([key, country]) => (
              <li
                key={key}
                className="menu-item"
                onClick={() => handleCountryClick(key)}
              >
                {country.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DestinationDropdown;
