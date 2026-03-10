import { motion } from "framer-motion";
import { FolderGit2, ExternalLink, Loader2, Server, Smartphone, Monitor } from "lucide-react";
import { useProjects } from "@/hooks/use-projects";

export function Projects() {
  const { data: projects, isLoading, error } = useProjects();

  // Fallback data based on context
  const fallbackProjects = [
    {
      id: 1,
      title: "Full-Stack Web Applications",
      category: "Web Development",
      description: "Built comprehensive web applications integrating modern front-end frameworks with robust back-end databases. Focused on performance and responsive design.",
    },
    {
      id: 2,
      title: "Cross-Platform Mobile Apps",
      category: "Mobile Development",
      description: "Developed cross-platform mobile applications using Flutter, ensuring native-like performance and beautiful UI across Android and iOS.",
    },
    {
      id: 3,
      title: "RESTful API Architecture",
      category: "Backend Development",
      description: "Created and implemented RESTful APIs for seamless data communication between server and client applications, ensuring secure and efficient data flow.",
    }
  ];

  const displayData = (projects && projects.length > 0) ? projects : fallbackProjects;

  const getCategoryIcon = (category: string) => {
    if (category.toLowerCase().includes("web")) return <Monitor className="text-primary" />;
    if (category.toLowerCase().includes("mobile")) return <Smartphone className="text-accent" />;
    return <Server className="text-emerald-500" />;
  };

  return (
    <section id="projects" className="py-24 bg-secondary/30 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto"></div>
        </motion.div>

        {isLoading && (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group h-full"
            >
              <div className="glass-card rounded-3xl p-8 h-full flex flex-col hover:border-primary/30 transition-colors duration-300 relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                
                <div className="w-14 h-14 rounded-2xl bg-background border border-border flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300 relative z-10">
                  {getCategoryIcon(project.category)}
                </div>
                
                <div className="mb-4 relative z-10">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                </div>
                
                <p className="text-muted-foreground mb-8 flex-grow relative z-10">
                  {project.description}
                </p>
                
                <a 
                  href="#" 
                  onClick={(e) => e.preventDefault()}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors relative z-10 w-fit"
                >
                  View Details <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
