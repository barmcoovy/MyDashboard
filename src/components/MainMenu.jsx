import React from "react";
import "../stylesheets/MainMenu.css";
import Chart from "./Chart";
import { valueOrDefault } from "chart.js/helpers";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDollar,
  faShare,
  faStar,
  faThumbsUp,
} from "@fortawesome/free-solid-svg-icons";
import { icon } from "@fortawesome/fontawesome-svg-core";
const MainMenu = () => {
  const items = [
    {
      name: "earning",
      value: 500,
      icon: faDollar,
    },
    {
      name: "shares",
      value: 200,
      icon: faShare,
    },
    {
      name: "likes",
      value: 123,
      icon: faThumbsUp,
    },
    {
      name: "rating",
      value: 7.8,
      icon: faStar,
    },
  ];
  return (
    <div className="main-menu bg-gray-100">
      <h2 className=" lg:text-2xl font-bold p-3">barmc Dashboard</h2>
      <div className="main-menu-content flex flex-wrap flex-row">
        {items.map((object, key) => {
          return (
            <div
              className="relative card menu-item m-5 w-[20%] aspect-square bg-gray-50 flex flex-col items-center justify-center"
              key={key}
            >
              <div className=" absolute top-5 left-5 menu-item-header flex flex-row items-center gap-5">
                <h3 className="">{object.name}</h3>

                <FontAwesomeIcon icon={object.icon} />
              </div>
              <h1
                className="text-6xl"
                style={object.color ? { color: object.color } : undefined}
              >
                {key == 0 && "$ "} {object.value}
              </h1>
            </div>
          );
        })}
      </div>
      <div className="chart">
        <Chart />
      </div>
    </div>
  );
};

export default MainMenu;
