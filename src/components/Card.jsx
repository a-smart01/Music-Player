import React from "react";

const Card = ({ image, mainText, lowerText, tag }) => {
  return (
    <div className="music-card">
      <div className="music-card-image">
        <img src={image} alt={mainText} />
        <button className="play-btn">▶</button>
      </div>

      <div className="music-card-content">
        <img className="blur-bg" src={image} alt="" />
        {tag && <p className="music-card-tag">{tag}</p>}
        <h3 className="music-card-title">{mainText}</h3>
        <p className="music-card-subtitle">{lowerText}</p>
      </div>
    </div>
  );
};

export default Card;
