import React, { useState, useEffect } from "react";

function TrafficLight() {
  const lights = ["red", "yellow", "green"];
  const [current, setCurrent] = useState(0);
  const changeLight = () => {
    setCurrent((prev) => (prev + 1) % lights.length);
  };
  useEffect(() => {
    const timer = setInterval(changeLight, 2000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div> <h1> Bai 2 </h1>
      <h2>Đèn giao thông</h2>
      {lights.map((color, index) => (
        <div
          key={index}
          style={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            margin: "10px auto",
            backgroundColor: current === index ? color : "gray",
          }}
        />
      ))}
      <button onClick={changeLight}>Chuyển đèn</button>
    </div>
  );
}

export default TrafficLight;


