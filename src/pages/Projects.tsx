import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Plus, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import projectImage from "@/assets/Project.png";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  url: string;
  image: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: "hashmint",
    title: "Hashmint",
    subtitle: "India",
    description: "3D Website & Photography",
    category: "3D Website & Photography",
    url: "https://hashmint.in",
    image: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&h=600&fit=crop",
  },
  {
    id: "summr",
    title: "Summr",
    subtitle: "India",
    description: "Brand Identity & Web Design",
    category: "Brand Identity & Web",
    url: "https://summr.in",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  },
  {
    id: "bcf",
    title: "BCF",
    subtitle: "Cast Factory",
    description: "Industrial Branding",
    category: "Branding",
    url: "https://bcfcastfactory.com",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
  },
  {
    id: "medium-turtles",
    title: "Medium Turtles",
    subtitle: "",
    description: "Brand Identity, Web & App",
    category: "Brand Identity, Web & App",
    url: "https://mediumturtles.com",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop",
  },
  {
    id: "panchayat",
    title: "Panchayat",
    subtitle: "Amazon Prime",
    description: "Digital Campaign",
    category: "Digital Campaign",
    url: "https://amazonprime.com/panchayat",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=400&fit=crop",
  },
  {
    id: "enclave",
    title: "Enclave",
    subtitle: "Block Chain",
    description: "Blockchain Platform",
    category: "Blockchain Platform",
    url: "https://enclave.io",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop",
  },
  {
    id: "clothing",
    title: "2.0",
    subtitle: "Clothing",
    description: "E-Commerce WebApp",
    category: "E-Commerce WebApp",
    url: "https://2point0clothing.com",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
  },
  {
    id: "staap",
    title: "Staap",
    subtitle: "Stories of Art",
    description: "Website",
    category: "Website",
    url: "https://staap.com",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
  },
  {
    id: "zaap",
    title: "Zaap",
    subtitle: "Energy",
    description: "Energy Brand",
    category: "Energy Brand",
    url: "https://zaapenergy.com",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&h=600&fit=crop",
  },
];

const Projects = () => {
  // Group projects in sets of 3: 1 large + 2 small
  const projectGroups: Array<{ large: Project; small: Project[] }> = [];
  
  for (let i = 0; i < projects.length; i += 3) {
    const large = projects[i];
    const small = projects.slice(i + 1, i + 3);
    if (large) {
      projectGroups.push({ large, small });
    }
  }

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section - Black Background */}
      <section className="min-h-screen flex items-center justify-center relative bg-black overflow-hidden">
        {/* Dark Sidebar */}
        <div className="fixed left-0 top-0 bottom-0 w-2 bg-white/10 z-[1]" />
        
        {/* Project Image Card - Left side, absolutely positioned, vertically centered */}
        <div className="absolute left-0 top-0 bottom-0 w-1/2 rounded-3xl overflow-hidden pointer-events-none z-10 flex items-center justify-center">
          <img 
            src={projectImage} 
            alt="Project card" 
            style={{ height: '100%', width: '100%', objectFit: 'cover' }}
          />
        </div>
        
        <div className="max-w-7xl w-full px-6 py-24 relative z-10">
          {/* Projects text - Upper left corner */}
          <h1 className="absolute -top-48 -left-24 md:-top-44 md:-left-40 text-7xl md:text-9xl font-black text-black leading-none z-20">
            Projects
          </h1>
          
          {/* © 2025 - Aligned below Projects "P" */}
          <p className="absolute -top-16 -left-24 md:-top-12 md:-left-40 text-black/60 text-sm z-20">
            © 2025
          </p>
          
          <div className="flex items-start justify-between gap-12">
            <div className="flex-1 ml-8 md:ml-80">
              <div className="mb-20">
                <span className="text-white/60 text-sm font-medium"></span>
              </div>
            </div>
            <div className="flex-1 max-w-md">
              <p className="text-white/80 text-base leading-relaxed">
                We've helped businesses across
                <br />
                industries achieve their goals. Here
                <br />
                are some of our recent projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid Section - Dark Background */}
      <section className="px-4 md:px-12 py-24 bg-black relative overflow-hidden">
        <div className="w-full relative z-10">
          {/* Header with Works title and Add button */}

          {/* Projects Layout: 1 Large, 2 Small, 1 Large, 2 Small... */}
          {projectGroups.map((group, groupIndex) => (
            <div key={groupIndex} className={groupIndex > 0 ? "mt-12" : ""}>
              {/* Large Project Card */}
              <div className="mb-6">
                <a
                  href={group.large.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900 to-black border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02]">
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-50 transition-opacity"
                      style={{ backgroundImage: `url(${group.large.image})` }}
                    />
                    <div className="relative p-12 md:p-16 min-h-[500px] md:min-h-[600px] flex flex-col justify-between">
                      <div>
                        <div className="flex flex-col gap-1 mb-6">
                          <h3 className="text-5xl md:text-7xl font-black text-white leading-tight">
                            {group.large.title}
                          </h3>
                          {group.large.subtitle && (
                            <span className="text-3xl md:text-5xl font-black text-white/80 leading-tight">
                              {group.large.subtitle}
                            </span>
                          )}
                        </div>
                        <p className="text-xl md:text-2xl text-white/70 font-medium">
                          {group.large.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-white/60 group-hover:text-white transition-colors">
                        <span className="text-sm font-medium">View Project</span>
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </a>
              </div>

              {/* Two Small Project Cards */}
              {group.small.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {group.small.map((project) => (
                    <a
                      key={project.id}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block group"
                    >
                      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900 to-black border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02] min-h-[400px]">
                        <div
                          className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-50 transition-opacity"
                          style={{ backgroundImage: `url(${project.image})` }}
                        />
                        <div className="relative p-8 md:p-12 h-full flex flex-col justify-between">
                          <div>
                            <div className="flex flex-col gap-1 mb-6">
                              <h3 className="text-4xl md:text-5xl font-black text-white leading-tight">
                                {project.title}
                              </h3>
                              {project.subtitle && (
                                <span className="text-2xl md:text-3xl font-black text-white/80 leading-tight">
                                  {project.subtitle}
                                </span>
                              )}
                            </div>
                            <p className="text-lg md:text-xl text-white/70 font-medium">
                              {project.description}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 text-white/60 group-hover:text-white transition-colors mt-4">
                            <span className="text-sm font-medium">View Project</span>
                            <ExternalLink className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;

