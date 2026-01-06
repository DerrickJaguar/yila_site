import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Award, Users, Target, Eye, Phone } from "lucide-react";
import teamEngineers from "@/assets/apartment.jpeg";

const About = () => {
  const stats = [
    { label: "Years of Experience", value: "20+", icon: Award },
    { label: "Projects Completed", value: "500+", icon: Target },
    { label: "Team Members", value: "25+", icon: Users },
    { label: "Client Satisfaction", value: "98%", icon: Eye }
  ];

  const teamMembers = [
    {
      name: "Michael Rodriguez, PE",
      title: "Principal Engineer & Founder",
      expertise: "Structural Engineering, Project Management",
      license: "PE #12345"
    },
    {
      name: "Sarah Chen, PE",  
      title: "Senior Civil Engineer",
      expertise: "Site Development, Environmental Engineering",
      license: "PE #23456"
    },
    {
      name: "David Thompson, PE",
      title: "Construction Manager",
      expertise: "Construction Management, Quality Control",
      license: "PE #34567"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6">
              About Abdulk Engineering
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Two decades of engineering excellence, building trust through innovative 
              solutions and unwavering commitment to quality.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2004, Abdulk Engineering emerged from a vision to provide 
                  exceptional civil engineering services that combine technical expertise 
                  with practical solutions. Our founder, Michael Rodriguez, started the 
                  company after recognizing the need for more personalized, client-focused 
                  engineering services.
                </p>
                <p>
                  Over the past two decades, we've grown from a small team of dedicated 
                  engineers to a full-service civil engineering firm. We've successfully 
                  completed over 500 projects, ranging from residential developments to 
                  major infrastructure improvements.
                </p>
                <p>
                  Our commitment to excellence, safety, and innovation has earned us the 
                  trust of developers, contractors, and municipalities throughout the region.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src={teamEngineers} 
                alt="Abdulk Engineering Team"
                className="rounded-lg shadow-card"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-hero">
                <div className="text-2xl font-bold">20+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-8">
              <CardContent className="space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold font-heading">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To deliver innovative, sustainable civil engineering solutions that 
                  exceed client expectations while contributing to the development of 
                  safer, more efficient infrastructure for our communities.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold font-heading">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be the premier civil engineering firm in the region, recognized 
                  for our technical excellence, innovative solutions, and unwavering 
                  commitment to client success and environmental stewardship.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-6">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experienced professionals dedicated to delivering excellence in every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-card transition-shadow">
                <CardContent className="space-y-4">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Users className="h-12 w-12 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-heading">{member.name}</h3>
                    <p className="text-primary font-medium">{member.title}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">{member.expertise}</p>
                  <Badge variant="secondary">{member.license}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary-foreground mb-6">
            Partner With Experience
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Ready to work with a team that puts your success first?
          </p>
          <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
            <Phone className="mr-2 h-5 w-5" />
            Schedule a Consultation
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;