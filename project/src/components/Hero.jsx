function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <h1>
          BUILD MUSCLE
          <br />
          <br />
          DOMINATE YOUR GOALS
        </h1>

        <p>
          Premium Supplements, Whey Protein,
          Creatine and Gym Accessories
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Shop Proteins
          </button>
<br />
          <button className="secondary-btn">
            Explore More
          </button>
          <br />
          <hr />
        </div>

      </div>

      <div className="hero-right">
        <img
          src="https://img.freepik.com/free-photo/protein-gym_23-2151980072.jpg?semt=ais_hybrid&w=740&q=80"
          alt="Protein"
        />
      </div>

    </section>
  );
}

export default Hero;