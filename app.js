import React from "react";
import Card from "./Card";

function App() {
  const services = [
    {
      title: "Laundry Service",
      description: "Premium wash & fold service.",
      image: "https://via.placeholder.com/150"
    },
    {
      title: "Dry Cleaning",
      description: "Professional dry cleaning for suits.",
      image: "https://via.placeholder.com/150"
    },
    {
      title: "Ironing",
      description: "Quick and neat ironing service.",
      image: "https://via.placeholder.com/150"
    }
  ];

  return (
    <div className="app">
      <h1>Our Services</h1>
      <div className="card-grid">
        {services.map((service, index) => (
          <Card
            key={index}
            title={service.title}
            description={service.description}
            image={service.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
