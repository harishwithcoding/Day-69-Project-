import React from "react";
import Navbar from "./components/Navbar";
import Center from "./components/Center";
import Section2 from "./components/Section2";
import Section3 from "./components/Section3";

const App = () => {
  return (
    <div className="main">
      <Navbar />
      <Center />
      <Section2 />
      <Section3 />
    </div>
  );
};

export default App;
