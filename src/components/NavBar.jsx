import React from "react";
import {
  Home,
  Compass,
  Video,
  Radio,
  Music,
  Disc,
  ListMusic,
  User,
  PlaySquare,
  Menu,
  X,
} from "lucide-react";

const NavBar = () => {
  return (
    <>
      <Menu className="menu" size={50} />
      <div className="nav-bar">
        <h3>Home</h3>
        <h3>Explore</h3>
        <h3>Videos</h3>
        <div className="my-section">
          <h4>MY COLLECTION</h4>
          <ul>
            <li>
              <Radio size={16} /> Mixes and Radio
            </li>
            <li>
              <ListMusic size={16} /> Playlists
            </li>
            <li>
              <Disc size={16} /> Albums
            </li>
            <li>
              <Music size={16} /> Tracks
            </li>
            <li>
              <PlaySquare size={16} /> Videos
            </li>
            <li>
              <User size={16} /> Artists
            </li>
          </ul>
          <div className="my-section">
            <h4>MY PLAYLISTS</h4>
            <ul>
              <li>September</li>
              <li>Clubbing</li>
              <li>Chill story2</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavBar;
