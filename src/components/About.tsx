const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 items-center">
          {/* Profile Image */}
          <div className="lg:col-span-1 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-300 opacity-70"></div>
              <img
                src="/lovable-uploads/1496ec20-a6a9-4050-a668-8ba022ee1acf.png"
                alt="Ansh Tripathi"
                className="relative w-80 h-80 object-cover rounded-2xl portfolio-card border-2 border-primary/20 group-hover:border-primary/40 transition-all duration-300"
              />
              <div className="text-center mt-4">
                <span className="text-xl font-semibold text-primary">developer</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4">
                Full Stack Developer & Data Analyst
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                I'm a motivated and enthusiastic 3rd-year B.Tech CSE (AI & ML) student. I build real-world solutions using intelligent systems,
                modern web frameworks, and data-driven insights. I'm passionate about cybersecurity, data science, and full-stack development — 
                and I love solving complex problems through clean, scalable code.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center">
                  <span className="font-semibold text-primary min-w-[100px]">Name:</span>
                  <span className="text-muted-foreground">Ansh Tripathi</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-primary min-w-[100px]">Location:</span>
                  <span className="text-muted-foreground">Etawah, UP</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-primary min-w-[100px]">Email:</span>
                  <span className="text-muted-foreground">ansht8775@gmail.com</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center">
                  <span className="font-semibold text-primary min-w-[100px]">Degree:</span>
                  <span className="text-muted-foreground">B.Tech CSE (AI & ML)</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-primary min-w-[100px]">Year:</span>
                  <span className="text-muted-foreground">3rd Year</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-primary min-w-[100px]">Phone:</span>
                  <span className="text-muted-foreground">+91 9520133185</span>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <h4 className="font-semibold text-lg mb-3">What I Do</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h5 className="font-medium">Full Stack Development</h5>
                    <p className="text-sm text-muted-foreground">Building scalable web applications with modern frameworks</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h5 className="font-medium">AI & Machine Learning</h5>
                    <p className="text-sm text-muted-foreground">Creating intelligent systems and data-driven solutions</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h5 className="font-medium">Data Analysis</h5>
                    <p className="text-sm text-muted-foreground">Extracting insights from complex datasets</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h5 className="font-medium">Cybersecurity</h5>
                    <p className="text-sm text-muted-foreground">Implementing secure coding practices and system protection</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;