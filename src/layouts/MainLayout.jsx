import React, { useContext } from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import Footer from "../components/Footer";
import AuthContext from "../contexts/AuthContext";
import Spinner from "../components/Spinner";

const MainLayout = () => {
  const {loading} = useContext(AuthContext);

  if (loading) {
    return <Spinner></Spinner>;
  }

  return (
    <>
      <Navbar></Navbar>
      <main className="min-h-[calc(100vh-380px)] w-11/12 mx-auto max-w-7xl">
        <Outlet></Outlet>
      </main>
      <Footer></Footer>
    </>
  );
};

export default MainLayout;
