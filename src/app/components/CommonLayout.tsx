"use client";

import { destinations } from "@/src/config/destinations";
import React, { useState } from "react";
import DestinationDropdown from "../utility/DestinationDropdown.tsx/DestinationDropdown";
import Navbar from "../utility/Navbar";

interface CommonLayoutProps {
  children: React.ReactNode;
  navbarTheme?: "white" | "transparent";
}
const CommonLayout: React.FC<CommonLayoutProps> = ({
  children,
  navbarTheme = "transparent",
}) => {
  return (
    <div className="">
      <Navbar theme={navbarTheme} />
      <main className="content">{children}</main>
      <footer className="footer">
        <div className="social-bar">
          <a target="_blank">Instagram</a>
          <a
            href="https://www.youtube.com/channel/UCIFfCpTTkf8BLiOQVczwxiw"
            target="_blank"
          >
            Youtube
          </a>
        </div>
        <div className="footer-bottom">
          <p>
            All rights to images on this site belong to Shubhaa Tales. To gain
            permission to use any of our photos, please{" "}
            <a href="#">contact us</a>.
          </p>
          <p className="copyright">© 2026 ShubhaaTales</p>
        </div>
      </footer>
    </div>
  );
};
export default CommonLayout;
