// src/components/Hero.jsx
import "./Hero.css";
import heroImg from "../assets/hero.jpg";

function Hero() {
  return (
    <section className="hero">
      <img src={heroImg} alt="Tennis" />
      <div className="hero-text">
        <h1>Unleash Your Inner Champion Today.</h1>
        <p>Join the ultimate tennis experience.</p>
        <button>Start your own journey</button>
      </div>
    </section>
  );
}

export default Hero;
