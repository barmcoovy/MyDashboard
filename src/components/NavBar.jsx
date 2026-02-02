import React from "react";
import "../stylesheets/NavBar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faChartBar,
  faCoins,
  faBell,
  faKey,
  faGear,
} from "@fortawesome/free-solid-svg-icons";
const NavBar = () => {
  const icons = [faHome, faChartBar, faCoins, faBell, faKey, faGear];
  return (
    <div className="navbar p-3 flex flex-col items-center ">
      {icons.map((icon, key) => {
        return (
          <FontAwesomeIcon
            className="icon md:text-xl lg:text-3xl cursor-pointer mb-7.5 mt-2"
            icon={icon}
            key={key}
          />
        );
      })}
    </div>
  );
};

export default NavBar;
