import { motion } from "framer-motion";
import { Briefcase, Loader2 } from "lucide-react";
import { useExperiences } from "@/hooks/use-experiences";

export function Experience() {
  const { data: experiences, isLoading, error } = useExperiences();

  // Fallback data based on context if API is empty or failing
  const fallbackExperiences = [
    {
      id: 1,
      role: "Web Developer Freelancer",
      company: "Self-Employed",
      period: "2024 - Present",
      description: "Design and develop responsive websites and web applications for local clients in Adama. Apply full-stack development skills to build and maintain dynamic web solutions. Manage all aspects of the development process, from client consultation to deployment.",
    }
  ];

  const displayData = (experiences && experiences.length > 0) ? experiences : fallbackExperiences;

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Professional Experience</h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto"></div>
        </motion.div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="text-center text-destructive py-8">
            Failed to load experiences. Showing fallback data.
          </div>
        ) : null}

        <div className="relative border-l border-border/50 ml-4 md:ml-8 space-y-12">
          {displayData.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[1.35rem] top-1.5 w-10 h-10 rounded-full bg-background border-4 border-primary flex items-center justify-center z-10 shadow-lg">
                <Briefcase size={16} className="text-primary" />
              </div>

              <div className="glass-card rounded-2xl p-6 md:p-8 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{exp.role}</h3>
                    <p className="text-lg text-primary font-medium mt-1">{exp.company}</p>
                  </div>
                  <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-semibold whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
