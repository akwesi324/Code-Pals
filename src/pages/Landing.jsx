import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Code2, Sparkles, Trophy, Zap, ArrowRight } from "lucide-react";
import mascot from "@/assets/mascot.png";
import heroBg from "@/assets/hero-bg.png";
import { useLanguages } from "@/hooks/useLanguages";
import { LanguageIcon } from "@/components/LanguageIcon";

const features = [{
  icon: Code2,
  title: "Bite-sized lessons",
  description: "Learn to code in quick, fun, 5-minute lessons. Perfect for busy schedules."
}, {
  icon: Sparkles,
  title: "Practice by doing",
  description: "Write real code from day one. Interactive challenges keep you engaged."
}, {
  icon: Trophy,
  title: "Stay motivated",
  description: "Earn XP, unlock achievements, and compete with friends on leaderboards."
}];

const fallbackLanguages = [
  { name: "Python", color: "bg-[#3776AB]", icon: "🐍" },
  { name: "JavaScript", color: "bg-[#F7DF1E]", icon: "⚡" },
  { name: "TypeScript", color: "bg-[#3178C6]", icon: "📘" },
  { name: "Rust", color: "bg-[#B7410E]", icon: "🦀" },
  { name: "Go", color: "bg-[#00ADD8]", icon: "🐹" },
];

const Landing = () => {
  const { languages, isLoading: languagesLoading } = useLanguages();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroBg} 
            alt="Background" 
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <img 
                src={mascot} 
                alt="CodeBear Mascot" 
                className="w-32 h-32 animate-bounce"
              />
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              Learn to Code the
              <span className="text-blue-600"> Fun Way </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Master programming with bite-sized lessons, interactive challenges, 
              and a gamified experience that keeps you motivated.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <Link to="/signup">
                  Start Learning
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6">
                <Link to="/login">
                  Sign In
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Languages Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Choose Your Path
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {(languages || fallbackLanguages).map((lang) => (
              <LanguageIcon 
                key={lang.name} 
                language={lang}
                className="hover:scale-110 transition-transform"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose CodeBear?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <feature.icon className="h-12 w-12 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Coding Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of learners who are already mastering programming with CodeBear.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-6">
            <Link to="/signup">
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Landing;
