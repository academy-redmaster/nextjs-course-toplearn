import React from "react";

const LayoutDashboard = ({ children, users, notifs }) => {
  const statusUser = "admin"
  return (
    <div>
      {children}
      {users}
      {statusUser === "admin" ? notifs : null}
    </div>
  );
};

export default LayoutDashboard;
