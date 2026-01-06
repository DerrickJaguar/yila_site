import ServiceCard from "../components/ServiceCard";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { 
  Building2, 
  Hammer, 
  TreePine, 
  MapPin, 
  Wrench, 
  Truck, 
  Phone, 
  CheckCircle,
  ArrowRight
} from "lucide-react";

const Services = () => {
  const allServices = [
    {
      title: "Structural Engineering",
      description: "Comprehensive structural design and analysis for all types of construction projects.",
      icon: Building2,
      features: [
        "Building design and analysis",
        "Bridge and infrastructure design",
        "Foundation engineering",
        "Seismic retrofitting and upgrades",
        "Structural inspections and assessments",
        "Load calculations and modeling"
      ],
      isPopular: true
    },
    {
      title: "Construction Management",
      description: "Professional project management services ensuring successful project delivery.",
      icon: Hammer,
      features: [
        "Project planning and scheduling",
        "Quality control and assurance",
        "Safety management programs",
        "Cost estimation and control",
        "Contractor coordination",
        "Progress monitoring and reporting"
      ]
    },
    {
      title: "Site Development",
      description: "Complete site planning and development services from concept to completion.",
      icon: MapPin,
      features: [
        "Site planning and design",
        "Grading and earthwork design",
        "Stormwater management",
        "Utility design and coordination",
        "ADA compliance consulting",
        "Permitting and approvals"
      ]
    },
    {
      title: "Environmental Engineering",
      description: "Sustainable solutions for environmental challenges and regulatory compliance.",
      icon: TreePine,
      features: [
        "Environmental impact assessments",
        "Remediation design",
        "Waste management solutions",
        "Air quality monitoring",
        "Water treatment systems",
        "Sustainability consulting"
      ]
    },
    {
      title: "Transportation Engineering",
      description: "Traffic engineering and transportation infrastructure planning services.",
      icon: Truck,
      features: [
        "Traffic impact studies",
        "Roadway design",
        "Intersection improvements",
        "Parking facility design",
        "Pavement engineering",
        "Transportation planning"
      ]
    },
    {
      title: "Mechanical Systems",
      description: "HVAC, plumbing, and mechanical system design for building projects.",
      icon: Wrench,
      features: [
        "HVAC system design",
        "Plumbing and piping systems",
        "Fire protection systems",
        "Energy efficiency analysis",
        "System commissioning",
        "Maintenance planning"
      ]
    }
  ];

  const processSteps = [
    {
      step: "1",
      title: "Initial Consultation",
      description: "We begin with a comprehensive discussion of your project goals, requirements, and constraints."
    },
    {
      step: "2", 
      title: "Site Assessment",
      description: "Our team conducts thorough site investigations and feasibility studies."
    },
    {
      step: "3",
      title: "Design Development", 
      description: "We create detailed engineering designs and specifications tailored to your needs."
    },
    {
      step: "4",
      title: "Permitting Support",
      description: "We assist with all necessary permits and regulatory approvals."
    },
    {
      step: "5",
      title: "Construction Support",
      description: "We provide ongoing support during construction to ensure quality and compliance."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground mb-6">
              Engineering Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive civil engineering solutions tailored to your project needs. 
              From initial concept to final construction, we're your trusted partner.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allServices.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-6">
              Our Process
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A proven approach that ensures successful project delivery from start to finish
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <Card key={index} className="text-center p-6 relative">
                <CardContent className="space-y-4">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold font-heading">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-primary/50" />
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-8">
                Why Choose Abdulk Engineering?
              </h2>
              <div className="space-y-6">
                {[
                  "Licensed Professional Engineers (PE) on staff",
                  "20+ years of proven experience",
                  "Comprehensive insurance coverage",
                  "Local knowledge and relationships",
                  "Cutting-edge technology and software",
                  "Commitment to sustainable practices",
                  "24/7 emergency support available",
                  "Transparent pricing and communication"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <Card className="p-8 bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle className="text-2xl font-heading">Ready to Get Started?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-primary-foreground/90">
                  Contact us today for a free consultation and project estimate. 
                  Our team is ready to discuss your engineering needs.
                </p>
                <div className="space-y-4">
                  <Button variant="secondary" size="lg" className="w-full">
                    <Phone className="mr-2 h-5 w-5" />
                    Schedule Consultation
                  </Button>
                  <div className="text-center">
                    <Badge variant="secondary" className="bg-primary-foreground/10 text-primary-foreground">
                      Free Initial Consultation
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;