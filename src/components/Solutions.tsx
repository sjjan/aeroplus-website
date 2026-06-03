import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, School, Users, User } from "lucide-react";

const solutions = [
  {
    icon: Building2,
    title: "Aircraft Operators",
    description: "Manage your fleet operations with powerful tools for scheduling, maintenance, and compliance.",
    features: ["Fleet Management", "Operations Control", "Compliance Tracking"],
  },
  {
    icon: School,
    title: "Flight Schools",
    description: "Comprehensive training management with student tracking, instructor scheduling, and certification.",
    features: ["Student Management", "Instructor Scheduling", "Training Records"],
  },
  {
    icon: Users,
    title: "Aeroclubs",
    description: "Member management, aircraft booking, and club administration in one integrated platform.",
    features: ["Member Portal", "Aircraft Booking", "Financial Management"],
  },
  {
    icon: User,
    title: "Aircraft Owners",
    description: "Track your aircraft maintenance, flight logs, and expenses with ease.",
    features: ["Maintenance Logs", "Flight Records", "Expense Tracking"],
  },
];

const Solutions = () => {
  return (
    <section id="solutions" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Solutions for Every Aviation Need
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tailored features for different types of aviation organizations
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {solutions.map((solution, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary text-primary-foreground">
                  <solution.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-3">{solution.title}</h3>
                <p className="text-muted-foreground mb-6">{solution.description}</p>
                <ul className="space-y-2 mb-6">
                  {solution.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
