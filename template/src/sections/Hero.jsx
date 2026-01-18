import Button from "../components/Button";
import { personal } from "../data/portfolio.config";

const Hero = () => {
  return (
    <section className="hero-pro no-parallax">
      {/* LEFT */}
      <div className="hero-left">
        <span className="hero-badge">Available for work</span>

        <h1 className="hero-title">
          {personal.name.split(" ")[0]}
          <br />
          <span>{personal.name.split(" ")[1]}</span>
        </h1>

        <p className="hero-role">{personal.role}</p>
        <p className="hero-desc">{personal.tagline}</p>

        <div className="hero-actions">
          <Button text="View Work" />
          <Button text="Contact" variant="secondary" />
        </div>
      </div>

      {/* RIGHT */}
      <div className="hero-right">
        <div className="hero-image-card" />
      </div>
    </section>
  );
};

export default Hero;
