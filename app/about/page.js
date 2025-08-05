"use client";

import { useState } from "react";

const About = () => {
  const [fruits, setFruits] = useState(["Apple", "PineApple"]);
  return (
    <div>
      <h1>About Us</h1>
      <p>We are a company dedicated to providing quality services.</p>
      <button
        onClick={() => {
          setFruits(null);
        }}
      >
        Click Me
      </button>
      {fruits.map((fruit) => (
        <p key={fruit}>{fruit}</p>
      ))}
    </div>
  );
};

export default About;
