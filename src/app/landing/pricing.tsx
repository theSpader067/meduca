import { Check, Zap, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface PlanProps {
  title: string;
  popular: boolean;
  price: number;
  description: string;
  buttonLabel?: string;
  badgeTitle: string;
  percentOff: number;
  features: string[];
  priceId: string;
  anchorPrice: number;
}

const plan: PlanProps = {
  title: "Everything you need to succeed",
  popular: false,
  price: 100,
  anchorPrice: 200,
  percentOff: 50,
  badgeTitle: "LIFETIME DEAL",
  priceId: "",
  description: "One-time payment, forever access",
  buttonLabel: "Start Free Trial",
  features: [
    "Unlimited projects",
    "Advanced analytics",
    "Custom domains",
    "Priority support",
    "Team collaboration",
    "API access",
    "White labeling",
    "All future updates",
  ],
};

export default function Pricing06() {
  return (
    <section className="pb-20 pt-20 md:pb-32 md:pt-32 container mx-auto">
      <div className="text-center space-y-4 pb-16 mx-auto max-w-4xl">
        <Badge>PRICING</Badge>
        <h2 className="mx-auto mt-4 text-3xl font-bold sm:text-5xl tracking-tight">
          Lifetime Access
        </h2>
        <p className="text-xl text-muted-foreground pt-1">
          One payment. Unlimited possibilities. No recurring fees.
        </p>
      </div>
      <div className="max-w-6xl mx-auto">
        <Card className="border-1 shadow-none py-0">
          <div className="md:grid md:grid-cols-[1fr_1.5fr]">
            {/* Price Column */}
            <CardHeader className="relative bg-primary/5 p-8 flex flex-col justify-between space-y-4">
              <div>
                <Badge className="mb-2 text-sm absolute top-[-13px]">
                  {plan.badgeTitle}
                </Badge>
                <CardTitle className="text-4xl font-bold sm:text-5xl md:text-6xl">
                  {plan.price}
                </CardTitle>
                <p className="mt-2 text-xl text-muted-foreground">
                  <span className="line-through"> {plan.anchorPrice}</span>{" "}
                  <span className="text-primary font-medium">
                    {plan.percentOff}% off
                  </span>
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  {plan.description}
                </p>
              </div>

              <Button variant="default" className="w-full">
                Get Started{" "}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 text-white" />
              </Button>
            </CardHeader>

            {/* Features Column */}
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold mb-6">{plan.title}</h3>

              <div className="grid gap-4 sm:grid-cols-2">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                      <Check className="h-3 w-3" />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Separator className="my-6" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">
                    30-day money-back guarantee
                  </span>
                </div>
                <Badge variant="outline">Limited time offer</Badge>
              </div>
            </CardContent>
          </div>
        </Card>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 -z-10 h-full w-full overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 h-96 w-96 rounded-full bg-primary/5"></div>
        <div className="absolute -bottom-1/2 -right-1/2 h-96 w-96 rounded-full bg-secondary/5"></div>
      </div>
    </section>
  );
}
