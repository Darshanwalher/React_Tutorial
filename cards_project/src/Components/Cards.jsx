import React from "react";
import "./Card.css";

const Card = (props) => {
  return (
      <div className="card">

        {/* Cover */}
        <div className="cover">
          <img src={props.bgImage} alt="cover" />
          <button className="add-btn">+</button>
        </div>

        {/* Profile Image */}
        <div className="profile">
          <img src={props.profileImage} alt="profile" />
        </div>

        {/* Name & Bio */}
        <h1>{props.fullName}</h1>
        <p className="bio">{props.description}</p>

        {/* Stats */}
        <div className="stats">
          <div className="stat">
            <h2>{props.likesCount}</h2>
            <p>Likes</p>
          </div>

          <div className="stat">
            <h2>{props.postCount}</h2>
            <p>Posts</p>
          </div>

          <div className="stat">
            <h2>{props.viewsCount}</h2>
            <p>Views</p>
          </div>
        </div>

        {/* Social Icons */}
        <div className="socials">
          <i className="ri-instagram-line"></i>
          <i className="ri-twitter-x-fill"></i>
          <i className="ri-threads-fill"></i>
        </div>

      </div>
  );
};

export default Card;
