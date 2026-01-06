import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import ProjectCard from "../components/ProjectCard";
import { Button } from "../components/ui/button";
import { Building2, Hammer, TreePine, MapPin, Wrench, Truck, ArrowRight, Phone } from "lucide-react";
import projectBridge from "@/assets/design1.jpg";
import projectBuilding from "@/assets/img1.jpg";
import teamEngineers from "@/assets/cons13.jpg";

const Home = () => {
  const services = [
    {
      title: "Structural Engineering",
      description: "Comprehensive structural design and analysis for buildings, bridges, and infrastructure.",
      icon: Building2,
      features: [
        "Building design and analysis",
        "Bridge engineering",
        "Foundation design",
        "Seismic retrofitting",
        "Structural inspections"
      ],
      isPopular: true
    },
    {
      title: "Construction Management",
      description: "End-to-end project management ensuring quality, timeline, and budget compliance.",
      icon: Hammer,
      features: [
        "Project planning and scheduling",
        "Quality control",
        "Safety management",
        "Cost estimation",
        "Contractor coordination"
      ]
    },
    {
      title: "Site Development",
      description: "Complete site planning, grading, and infrastructure development services.",
      icon: MapPin,
      features: [
        "Site planning and design",
        "Grading and drainage",
        "Utility design",
        "Permitting assistance",
        "Environmental compliance"
      ]
    }
  ];

  const featuredProjects = [
    {
      title: "Metro Bridge Construction",
      description: "Design and construction oversight of a 500-foot steel and concrete bridge spanning the metropolitan river.",
      image: projectBridge,
      category: "Bridge Engineering",
      location: "Downtown Metro",
      year: "2024",
      value: "$2.5M"
    },
    {
      title: "Commercial Tower Foundation",
      description: "Structural foundation design for a 25-story commercial tower with underground parking facilities.",
      image: projectBuilding,
      category: "Structural Design",
      location: "Business District",
      year: "2023",
      value: "$1.8M"
    }
  ];

  return (
    <div className="min-h-screen">
      <Hero />
      
      {/* Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Our Engineering Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional civil engineering solutions tailored to your project needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
                Featured Projects
              </h2>
              <p className="text-xl text-muted-foreground">
                Showcasing our recent engineering achievements
              </p>
            </div>
            <Button variant="outline" className="mt-4 md:mt-0">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary-foreground mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Get expert engineering consultation and turn your vision into reality
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
              <Phone className="mr-2 h-5 w-5" />
              Book a Call
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-3 bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
            >
              Get Free Quote
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;