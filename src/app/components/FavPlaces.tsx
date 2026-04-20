"use client";
import { destinations } from "@/src/config/destinations";
import React from "react";
import DestinationCard from "../utility/DestinationCard";

export default function FavPlaces() {
  return (
    <div>
      <div className="cards-container">
        {Object.entries(destinations).map(([key, country]) => (
          <DestinationCard
            key={key}
            image={country.image}
            title={country.name}
            onClick={() => {}}
          />
        ))}
      </div>
    </div>
  );
}
