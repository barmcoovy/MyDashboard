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
      growth: -2,
    },
    {
      name: "shares",
      value: 200,
      icon: faShare,
      growth: 2,
    },
    {
      name: "likes",
      value: 123,
      icon: faThumbsUp,
      growth: -5,
    },
    {
      name: "rating",
      value: 7.8,
      icon: faStar,
      growth: 4,
    },
  ];
  return (
    <div className="main-menu w-[95%] p-5 bg-gray-100">
      <h2 className=" lg:text-2xl font-bold p-3">barmc Dashboard</h2>
      <div className="main-menu-content flex flex-wrap flex-row items-center justify-center">
        {items.map((object, key) => {
          return (
            <div
              className="relative cursor-pointer card menu-item m-5 w-[20%] aspect-square bg-gray-50 flex flex-col items-center justify-center"
              key={key}
            >
              <div className=" absolute top-5 left-5 menu-item-header flex flex-row items-center gap-5">
                <h3 className="text-primary">{object.name}</h3>

                <FontAwesomeIcon icon={object.icon} />
              </div>
              <h1 className="text-6xl text-secondary">
                {key == 0 && "$ "} {object.value}
              </h1>
              <span
                className={
                  object.growth > 0
                    ? `text-green-500 font-bold`
                    : `text-red-500 font-bold`
                }
              >
                {object.growth}% this month
              </span>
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
