import React, { useState } from "react";
import { FiArrowDown, FiMenu } from "react-icons/fi";
import { FiMinimize2 } from "react-icons/fi";
import { FiArrowUpRight } from "react-icons/fi";
import logo from './assets/logo.png'
import img from './assets/img.png'

import "./App.css";

const App = () => {
  const [menu, setMenu] = useState(false);

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <nav>
          <div id="log_nav" className="p-3 flex justify-between items-center">
            <div className="flex flex-row gap-5 items-center">
              <a href="#">
                <img
                  src={logo}
                  alt=""
                  className="h-[2.5rem] sm:h-[3rem] md:h-[2.5rem] w-auto "
                />
              </a>

              <div id="na_desktop" className="px-7 font-medium hidden md:block  ">
                <ul className="flex flex-row gap-10">
                  <li>About Me</li>
                  <li>Portfolio</li>
                  <li>Service</li>
                  <li>Blog</li>
                </ul>
              </div>
            </div>

            {/**To make toggle menu in mobile view use div which is always mounted on the dom we just have to show and hide using state and to make it smoother use transition transform instead of animation because animation only runs on one time only in this case we can't use it properly transition is a simple css property we can use it in this small micro level animation/effect */}

            <div id="menu">
              <FiMenu
                className="text-3xl md:hidden"
                onClick={() => {
                  setMenu(true);
                }}
              />

              <div
                id="whole_screen"
                className={`h-screen w-screen bg-white fixed top-0 right-0 transition-transform duration-500 ease-in-out
                   ${menu ? "translate-x-0" : "translate-x-full"} `}
              >
                <div
                  id="logo_close"
                  className="flex justify-end items-center p-3"
                >
                  <FiMinimize2
                    className={`text-3xl`}
                    onClick={() => {
                      setMenu(false);
                    }}
                  />
                </div>

                <div id="nav" className="px-3 py-8">
                  <ul className="text-3xl flex flex-col gap-5">
                    <li className="py-4 border-b-2">
                      <a href="#">About Me</a>
                    </li>
                    <li className="py-4 border-b-2">
                      <a href="#">Portfolio</a>
                    </li>
                    <li className="py-4 border-b-2">
                      <a href="#">Services</a>
                    </li>
                    <li className="py-4 border-b-2">
                      <a href="#">Blog</a>
                    </li>
                  </ul>
                </div>

                <div className="flex justify-center">
                  <button className="flex gap-2 text-3xl text-white rounded-3xl p-3 bg-black">
                    Book Call <FiArrowUpRight />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div id="bookcall"></div>
        </nav>
        <main className="flex flex-row justify-between p-2 py-2 pb-0 h-[90vh]">
          <div
            id="strip"
            className="text-sm flex flex-col justify-around items-center h-full w-17 text-gray-600 py-4"
          >
            <div className="rotate-270 whitespace-nowrap">Product Designer</div>
            <div className="bg-gray-500 w-[5%] h-[50%] rounded-2xl"></div>
            <div className="rotate-270 p-0">2004</div>
          </div>
          <div id="text" className="flex flex-col">
            <div id="plus" className="flex flex-row gap-2 h-[30%] items-center">
              <div className="flex flex-col">
                <span className="text-4xl">+200</span>
                <span>Project compeleted</span>
              </div>
              <div className="flex flex-col ">
                <span className="text-4xl">+50</span>Startup raised
              </div>
            </div>
            <div id="hel" className="h-[30%]  flex flex-col justify-end">
              <span className="text-9xl">Hello</span>
              <span className="text-2xl">
                <span>-</span>It's D.Nova a design wizard{" "}
              </span>
            </div>
            <div id="scroll" className="h-[30%] flex items-end">
              <span className="flex flex-row gap-3 items-center">
                scroll down <FiArrowDown />
              </span>
            </div>
          </div>
          <div id="img" className="justify-self-end object-center h-full w-fit">
            <img src={img} alt="" className="h-full w-full" />
          </div>
        </main>
      </div>
    </>
  );
};

export default App;
