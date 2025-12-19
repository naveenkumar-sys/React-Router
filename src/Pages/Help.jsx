import React from "react";
import { Link, Outlet } from "react-router-dom";

const Help = () => {
  return (
    <div>
      <h1>Help Me</h1>
      <Link to="reach">Reach the outlet</Link>
      <Outlet />
    </div>
  );
};

export default Help;
