import { Card, CardContent } from "@/components/ui/card";
import { Plane, FileText, Wrench, GraduationCap, BarChart3, Cloud } from "lucide-react";

const features = [
  {
    icon: Plane,
    title: "Flight Planning & Filing",
    description: "Comprehensive flight planning tools with automated filing to aviation authorities worldwide.",
  },
  {
    icon: FileText,
    title: "Invoicing & Billing",
    description: "Streamlined invoicing system with automated billing and financial tracking capabilities.",
  },
  {
    icon: Wrench,
    title: "Maintenance Management",
    description: "Track aircraft maintenance, compliance, and scheduling with real-time updates.",
  },
  {
    icon: GraduationCap,
    title: "Flight Training",
    description: "Complete training management for flight schools and aeroclubs with progress tracking.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description: "Powerful analytics and custom reporting to optimize your aviation operations.",
  },
  {
    icon: Cloud,
    title: "Cloud-Based Platform",
    description: "Access your data anywhere with our secure, cloud-based infrastructure.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Everything You Need to Manage Your Fleet
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            AeroPlus provides a complete suite of tools designed for modern aviation operations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-border hover:border-primary transition-colors duration-300">
              <CardContent className="p-6 lg:p-8">
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
