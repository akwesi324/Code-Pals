import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import mascot from "@/assets/mascot.png";

export default function NotFound() {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-8">
          <img 
            src={mascot} 
            alt="CodeBear Mascot" 
            className="w-32 h-32 animate-bounce"
          />
        </div>
        
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Oops! This page flew away.
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Let's get you back on track.
          </p>
        </div>

        <div className="space-y-4">
          <Button asChild size="lg" className="w-full">
            <Link to="/">
              <Home className="h-4 w-4 mr-2" />
              Go Home
            </Link>
          </Button>
          
          <Button variant="outline" asChild className="w-full">
            <Link to="/learn">
              <Code2 className="h-4 w-4 mr-2" />
              Start Learning
            </Link>
          </Button>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            If you think this is an error, please contact support.
          </p>
        </div>
      </div>
    </div>
  );
}
