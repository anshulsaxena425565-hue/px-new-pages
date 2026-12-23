import Header from "./includes/Header";
import Footer from "./includes/Footer";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <Header /> 

      <Outlet /> 

      <Footer /> 
    </>
  );
}

export default Layout;