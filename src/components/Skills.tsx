import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skills = [
    { name: "HTML/CSS", category: "Frontend", level: "Advanced" },
    { name: "JavaScript", category: "Programming", level: "Advanced" },
    { name: "Java", category: "Programming", level: "Intermediate" },
    { name: "Node.js", category: "Backend", level: "Intermediate" },
    { name: "SQL", category: "Database", level: "Intermediate" },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Frontend":
        return "bg-blue-500/10 text-blue-400 border-blue-500/30";
      case "Backend":
        return "bg-green-500/10 text-green-400 border-green-500/30";
      case "Programming":
        return "bg-purple-500/10 text-purple-400 border-purple-500/30";
      case "Database":
        return "bg-orange-500/10 text-orange-400 border-orange-500/30";
      default:
        return "bg-primary/10 text-primary border-primary/30";
    }
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 glow-text">Skills & Technologies</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
            Here are the technologies and tools I work with to bring ideas to life
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="portfolio-card p-6 rounded-xl text-center animate-fade-in-scale"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">{skill.name}</h3>
                
                <div className="flex justify-center">
                  <Badge className={`${getCategoryColor(skill.category)} border`}>
                    {skill.category}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Proficiency Level</p>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className={`h-2 rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out`}
                      style={{
                        width: skill.level === "Advanced" ? "90%" : skill.level === "Intermediate" ? "70%" : "50%",
                        animationDelay: `${index * 0.2}s`
                      }}
                    ></div>
                  </div>
                  <p className="text-sm font-medium text-primary">{skill.level}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills as Badges */}
        <div className="animate-fade-in" style={{ animationDelay: "0.8s" }}>
          <h3 className="text-xl font-semibold text-center mb-8 text-foreground">Additional Technologies</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "React", "Git", "MongoDB", "Express.js", "RESTful APIs", 
              "Responsive Design", "Problem Solving", "Team Collaboration"
            ].map((tech, index) => (
              <Badge
                key={tech}
                variant="secondary"
                className="skill-badge px-4 py-2 text-sm animate-fade-in-scale bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30"
                style={{ animationDelay: `${0.9 + index * 0.05}s` }}
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;