import { motion } from "framer-motion";
import { GraduationCap, Code2, Globe, Database, Smartphone, LayoutTemplate } from "lucide-react";

export function About() {
  const skills = [
    { name: "Java", icon: Code2 },
    { name: "Python", icon: Code2 },
    { name: "JavaScript", icon: Code2 },
    { name: "React", icon: Globe },
    { name: "Flutter", icon: Smartphone },
    { name: "SQL/NoSQL", icon: Database },
    { name: "REST APIs", icon: Globe },
    { name: "UI/UX Design", icon: LayoutTemplate },
  ];

  const languages = ["English (Good)", "Amharic (Good)", "Oromo (Beginner)"];

  return (
    <section id="about" className="py-24 bg-secondary/30 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1.5 bg-primary rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed text-balance"
          >
            <p>
              A passionate and dedicated Software Engineering graduate from Adama Science and Technology University, equipped with strong skills in web development, mobile app development, and website design.
            </p>
            <p>
              Proficient in Java, Python, JavaScript, React, and Flutter with hands-on experience building full-stack applications through academic projects and personal initiatives. Adept at collaborating in team environments, following Agile methodologies, and delivering user-focused solutions.
            </p>
            <p>
              Eager to apply technical skills and creative problem-solving to develop innovative software that makes a difference.
            </p>

            <div className="mt-8 p-6 glass-card rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-700"></div>
              <div className="flex items-start gap-4 relative z-10">
                <div className="p-3 bg-primary/10 text-primary rounded-xl">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Bachelor of Science</h3>
                  <p className="text-primary font-medium">Software Engineering</p>
                  <p className="text-sm mt-1">Adama Science and Technology University</p>
                  <p className="text-sm mt-1 opacity-70">2021 - 2026</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card rounded-3xl p-8 mb-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Code2 className="text-primary" /> Technical Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <span 
                      key={index}
                      className="px-4 py-2 rounded-xl bg-secondary border border-border text-foreground font-medium flex items-center gap-2 hover:border-primary/50 hover:shadow-md transition-all cursor-default"
                    >
                      <Icon size={16} className="text-primary" /> {skill.name}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="glass-card rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Globe className="text-accent" /> Languages
              </h3>
              <div className="space-y-4">
                {languages.map((lang, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent"></div>
                    <span className="font-medium text-foreground">{lang}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
