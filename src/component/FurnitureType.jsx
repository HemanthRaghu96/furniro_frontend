import React from "react";
import dining from "../assets/dining.jpg";
import living from "../assets/living.png";
import bedRoom from "../assets/bedroom.png";

let typeOfFurnitures = [
  { id: 1, name: "Dining", src: dining },
  { id: 2, name: "Living", src: living },
  { id: 3, name: "BedRoom", src: bedRoom },
];
const FurnitureType = () => {
  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyItems: "center",
          alignItems: "center",
          margin: "30px 50px",
        }}
      >
        <h2>Browse The Range</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
        <div
          style={{
            display: "flex",
            justifyItems: "center",
            alignItems: "center",
            marginTop: "30px",
          }}
        >
          {typeOfFurnitures?.map((item) => (
            <div
              key={item.id}
              style={{
                margin: "10px",
                display: "flex",
                flexDirection: "column",
                justifyItems: "center",
                alignItems: "center",
              }}
            >
              <img src={item.src} alt={item.name} style={{ height: "300px" , cursor: "pointer",}} />
              <h4 style={{padding:'10px'}}>{item.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default FurnitureType;
