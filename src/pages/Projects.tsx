import ProjectCard from "../components/ProjectCard";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { useState } from "react";
import projectBridge from "@/assets/comm1.jpg";
import projectBuilding from "@/assets/cons12.jpg";
import teamEngineers from "@/assets/cons13.jpg";

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Structural", "Bridge", "Commercial", "Infrastructure", "Residential"];

  const projects = [
    {
      title: "Metro Bridge Construction",
      description: "Design and construction oversight of a 500-foot steel and concrete bridge spanning the metropolitan river. Features include pedestrian walkways, LED lighting, and seismic-resistant design.",
      image: projectBridge,
      category: "Bridge",
      location: "Downtown Metro",
      year: "2024",
      value: "$2.5M"
    },
    {
      title: "Commercial Tower Foundation",
      description: "Structural foundation design for a 25-story commercial tower with underground parking facilities. Included deep foundation analysis and soil-structure interaction modeling.",
      image: projectBuilding,
      category: "Structural",
      location: "Business District",
      year: "2023",
      value: "$1.8M"
    },
    {
      title: "Residential Development Phase I",
      description: "Site development and infrastructure design for 200-unit residential community including roads, utilities, stormwater management, and recreational facilities.",
      image: teamEngineers,
      category: "Residential",
      location: "Westside Subdivision",
      year: "2023",
      value: "$3.2M"
    },
    {
      title: "Highway Interchange Upgrade",
      description: "Complete redesign and construction management of major highway interchange improving traffic flow and safety. Included environmental impact assessment and community outreach.",
      image: projectBridge,
      category: "Infrastructure",
      location: "State Route 45",
      year: "2022",
      value: "$4.1M"
    },
    {
      title: "Corporate Campus Development",
      description: "Multi-phase development of 50-acre corporate campus including office buildings, parking structures, and site utilities. Coordinated with multiple stakeholders and agencies.",
      image: projectBuilding,
      category: "Commercial",
      location: "Tech Park North",
      year: "2022",
      value: "$5.7M"
    },
    {
      title: "Historic Bridge Rehabilitation",
      description: "Structural rehabilitation of 1920s concrete arch bridge preserving historic character while meeting modern safety standards. Specialized in heritage structure engineering.",
      image: teamEngineers,
      category: "Bridge",
      location: "Heritage District",
      year: "2021",
      value: "$1.2M"
    },
    {
      title: "Mixed-Use Development",
      description: "Structural and site engineering for mixed-use development combining retail, office, and residential spaces. Complex coordination of multiple building systems and utilities.",
      image: projectBuilding,
      category: "Commercial",
      location: "City Center",
      year: "2021",
      value: "$6.3M"
    },
    {
      title: "Water Treatment Facility",
      description: "Design of advanced water treatment facility serving 50,000 residents. Included process engineering, structural design, and environmental compliance coordination.",
      image: projectBridge,
      category: "Infrastructure",
      location: "Municipal Complex",
      year: "2020",
      value: "$8.5M"
    }
  ];

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const projectStats = [
    { label: "Total Projects", value: "500+" },
    { label: "Project Value", value: "$250M+" },
    { label: "Success Rate", value: "98%" },
    { label: "On-Time Delivery", value: "95%" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6">
              Our Project Portfolio
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our comprehensive portfolio of successful engineering projects 
              spanning bridges, buildings, infrastructure, and specialty structures.
            </p>
          </div>

          {/* Project Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {projectStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="mb-2"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-6">
              Project Capabilities
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our diverse project experience spans multiple sectors and engineering disciplines
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-semibold font-heading">Infrastructure</h3>
              <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="secondary">Bridges</Badge>
                <Badge variant="secondary">Highways</Badge>
                <Badge variant="secondary">Utilities</Badge>
                <Badge variant="secondary">Water Systems</Badge>
              </div>
            </div>

            <div className="text-center space-y-4">
              <h3 className="text-xl font-semibold font-heading">Commercial</h3>
              <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="secondary">Office Buildings</Badge>
                <Badge variant="secondary">Retail Centers</Badge>
                <Badge variant="secondary">Industrial</Badge>
                <Badge variant="secondary">Mixed-Use</Badge>
              </div>
            </div>

            <div className="text-center space-y-4">
              <h3 className="text-xl font-semibold font-heading">Specialty</h3>
              <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="secondary">Historic Restoration</Badge>
                <Badge variant="secondary">Seismic Retrofits</Badge>
                <Badge variant="secondary">Green Building</Badge>
                <Badge variant="secondary">Emergency Response</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary-foreground mb-6">
            Let's Discuss Your Next Project
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Ready to add your project to our portfolio of successful engineering solutions?
          </p>
          <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
            Start Your Project
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Projects;