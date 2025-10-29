import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Modern_IoT_vending_machine_1b4f45ab.png";

export default function Hero() {
  const handleJoinPilot = () => {
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-background" />
      </div>

      <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/20 via-transparent to-chart-2/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-20 text-center">
        <div className="space-y-8 animate-fade-up">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Smart IoT Vending.
            </span>
            <br />
            <span className="text-white" style={{ textShadow: "0 2px 20px rgba(0,0,0,0.8)" }}>
              Fresh, 24/7.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white font-medium max-w-3xl mx-auto" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
            Powered by Predictive Analytics & Expiry Management
          </p>

          <p className="text-base md:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>
            QuickPick provides real-time stock monitoring, predictive restocking, and expiry management for modern campuses and offices.
          </p>

          <div className="pt-4">
            <Button
              size="lg"
              onClick={handleJoinPilot}
              className="bg-white/10 backdrop-blur-lg border border-white/20 text-white hover:bg-white/20 hover:border-white/30 text-lg px-8 py-6 min-h-12"
              data-testid="button-join-pilot-hero"
            >
              Join Our Pilot
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
