import { Button} from "@/components/ui/button";
import { ArrowRight, Shield, Award, Users } from "lucide-react";

import heroImage from "@/assets/condomonium.jpeg";

const Hero = () => {
    return(
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${heroImage})` }}
            >
                <div className="absolute inset-0 bg-gradient-hero"></div>
            </div>

            {/* Content */}

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-heading">
                        Building The Future With
                        <span className="text-primary-light">Professonal Engineering</span>
                    </h1>

                    <p className="text-lg md:text-2xl text-white/90 mb-8 leading-relaxed">
                    Trusted Civil Engineering solutions for infrastructure, construction,
                    and development projects. Over 20 yeras of proven expertise.                   
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <Button size="lg" className="text-lg px-8 py-3">
                            Book a Consultation
                            <ArrowRight className="ml-2 h-5 w-5"/>
                        </Button>
                        <Button 
                        variant="secondary"
                        size="lg"
                        className="text-lg px-8 py-3 bg-white/10 hover:bg-white/20 text-white border-white/20 hover:border-white/20"
                        >
                            View Our Projects
                        </Button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                        <div className="flex flex-col items-center space-y-2">
                            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-2">
                                <Shield className="h-8 w-8 text-primary-light"/>
                            </div>
                            <h3 className="text-white font-semibold">Licensed & Insured</h3>
                            <p className="text-white/70 text-sm">Fully Certified Professional Engineers</p>
                        </div>

                        <div className="flex flex-col items-center space-y-2">
                            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-2">
                                <Award className="h-8 w-8 text-primary-light"/>
                            </div>
                            <h3 className="text-white font-semibold">20+ Years Experience</h3>
                            <p className="text-white/70 text-sm">Proven Track Record in Civil Engineering</p>
                        </div>

                        <div className="flex flex-col items-center space-y-2">
                            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-2">
                                <Users className="h-8 w-8 text-primary-light"/></div>
                                <h3 className="text-white font-semibold">100+ Projects</h3>
                        <p className="text-white/70 text-sm">Completed Successfully</p>

                        </div>
                        
                    </div>

                </div>
            </div>

            {/* Scroll Indicator*/}
            <div className="absolute bottom-4 left-1/2 transform-translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
                    <div className="w-1 h-3 bg-white/70 rounded-full mt-2">
                    </div>
                </div>
            
            </div>

            
        </section>
    );
};
export default Hero;