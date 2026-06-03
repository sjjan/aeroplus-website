import dashboardImage from "@/assets/dashboard-preview.png";

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "500+", label: "Happy Clients" },
  { value: "60+", label: "Countries Served" },
  { value: "99.9%", label: "Uptime" },
];

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
              Innovation in Aviation Management
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              AeroPlus has always stood for innovation in aviation. From smart apps to powerful business tools, we
              help pilots, operators, and schools take control of every aspect of their flights.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              As the world around us evolves, so must we. Our refreshed visual identity brings AeroPlus into today's
              world with a design language that feels modern, clear, and dynamic&mdash;one that better reflects who we
              are and where we're heading.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={dashboardImage}
                alt="AeroPlus Dashboard Interface"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute -top-6 -right-6 w-48 h-48 bg-sky/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
