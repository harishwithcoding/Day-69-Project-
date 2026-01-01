import React from "react";
import LeftContainer from "./LeftContainer";
import MidContainer from "./MidContainer";
import RightContainer from "./RightContainer";

const Section3 = () => {
  return (
    <section className="view3">
      <div className="container">
        <LeftContainer />
        <MidContainer />
        <RightContainer />
      </div>
    </section>
  );
};

export default Section3;
