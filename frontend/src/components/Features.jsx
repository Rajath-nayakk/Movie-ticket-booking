function Features() {
  const features = [
    {
      icon: "⚡",
      title: "Fast Booking",
      desc: "Book movie tickets within seconds."
    },
    {
      icon: "📡",
      title: "Real-Time Updates",
      desc: "Instant booking confirmation using Socket.IO."
    },
    {
      icon: "🤖",
      title: "AI Recommendations",
      desc: "Discover movies recommended using Groq AI."
    }
  ];

  return (
    <section className="features">

      <h2>Why Choose Us?</h2>

      <div className="feature-grid">

        {features.map((feature, index) => (

          <div className="feature-card" key={index}>

            <div className="feature-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.desc}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Features;