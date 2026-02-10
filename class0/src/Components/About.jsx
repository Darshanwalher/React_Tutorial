import { useState } from "react";

// src/components/About.jsx
function About() {
  const [first, setfirst] = useState(second)
  return (
    <section style={{ padding: "60px" }}>
      <h2>About Horizon</h2>
      <p>
        At Horizon, we don’t just play tennis — we live it.
        Since 2021, we serve players from beginners to pros.
      </p>
    </section>
  );
}

export default About;
