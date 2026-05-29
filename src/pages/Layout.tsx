import { type JSX } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/common/Header";

export default function Layout(): JSX.Element {
  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Header />

        <Outlet />
      </div>
    </>
  );
}
