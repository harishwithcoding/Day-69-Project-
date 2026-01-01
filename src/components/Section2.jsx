import React from "react";
import Cards from "./Cards";
import Section2Bottom from "./Section2Bottom";

const Section2 = () => {
  return (
    <section className="view2">
      <div className="container">
        <div className="top">
          <div className="left">
            <h2>About Horizon</h2>
          </div>
          <div className="right">
            <p>
              At Horizon, we don't just play tennis -- we live it. Since 2021,
              our club has been a home for players of all levels, from eager
              begginers to seasoned pros.
            </p>
          </div>
        </div>
        <Cards />
        <Section2Bottom />
      </div>
    </section>
  );
};

export default Section2;
