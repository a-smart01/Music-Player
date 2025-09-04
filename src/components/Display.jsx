import React from "react";
import Card from "./Card";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import image4 from "../assets/image4.png";
import image6 from "../assets/image6.png";
import image7 from "../assets/image7.png";
import image8 from "../assets/image8.png";
import image9 from "../assets/image9.png";
import { Search } from "lucide-react";

const Display = () => {
  return (
    <>
      <div className="search-bar">
        <Search size={20} color="#fff" />
        <input type="text" placeholder="Search..." />
      </div>
      <div className="home-display">
        <h2>For You</h2>
        <div className="Cards">
          <Card
            image={image1}
            mainText="New Arrivals"
            lowerText="Moderat and more"
            tag="New For You"
          />
          <Card
            image={image2}
            mainText="Coexist"
            lowerText="Album by XX"
            tag="New track"
          />
          <Card
            image={image3}
            mainText="After Hours"
            lowerText="The Weeknd"
            tag="New Album"
          />
          <Card
            image={image4}
            mainText="If You Wait"
            lowerText="London Grammar"
            tag="New Album"
          />
          <Card
            image={image2}
            mainText="After Hours"
            lowerText="The Weeknd"
            tag="New Album"
          />
        </div>
        <h2>Your Playlists</h2>
        <div className="Cards">
          <Card
            image={image6}
            mainText="After Hours"
            lowerText="The Weeknd"
            tag="New Album"
          />
          <Card
            image={image7}
            mainText="After Hours"
            lowerText="The Weeknd"
            tag="New Album"
          />
          <Card
            image={image8}
            mainText="After Hours"
            lowerText="The Weeknd"
            tag="New Album"
          />
          <Card
            image={image9}
            mainText="After Hours"
            lowerText="The Weeknd"
            tag="New Album"
          />
          <Card
            image={image8}
            mainText="After Hours"
            lowerText="The Weeknd"
            tag="New Album"
          />
        </div>
      </div>
    </>
  );
};

export default Display;
