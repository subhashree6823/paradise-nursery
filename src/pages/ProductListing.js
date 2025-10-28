import React from "react";
import { plants } from "../data";
import PlantCard from "../components/PlantCard";

const ProductListing = () => {
  const categories = [...new Set(plants.map(p => p.category))];

  return (
    <div style={{ padding: "20px" }}>
      {categories.map(category => (
        <div key={category}>
          <h2>{category} Plants</h2>
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {plants.filter(p => p.category === category).map(plant => (
              <PlantCard key={plant.id} plant={plant} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductListing;
