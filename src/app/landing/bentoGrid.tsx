import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  ArrowUpRight,
  Zap,
  BarChart3,
  Rocket,
  Globe,
  Target,
  Layers,
} from "lucide-react";

export default function GridList02() {
  return (
    <section className="pb-20 pt-20 md:pb-32 md:pt-32">
      <div className="mx-auto flex max-w-6xl flex-col justify-center gap-y-12">
        {/* Title Section */}
        <div className="text-center space-y-4 pb-16 mx-auto max-w-4xl">
          <Badge>FEATURES</Badge>
          <h2 className="mx-auto mt-4 text-3xl font-bold sm:text-5xl tracking-tight">
            Powerful Features
          </h2>
          <p className="text-xl text-muted-foreground pt-1">
            Ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
            tempor incididunt ut labore.
          </p>
        </div>

        {/* Feature Cards - Enhanced Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative">
          {/* Feature 1 - Main Feature */}
          <Card className="col-span-1 lg:col-span-2 overflow-visible group relative border border-primary/10 bg-background/60 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
            <div className="absolute -right-2 top-1/2 w-1 h-20 bg-primary/20 rounded-full transform -translate-y-1/2 group-hover:h-40 group-hover:bg-primary/30 transition-all duration-500"></div>
            <CardContent className="p-8 h-full">
              <div className="absolute -top-6 -left-2 bg-primary text-primary-foreground p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                <Rocket className="h-6 w-6" />
              </div>
              <div className="pt-6 flex flex-col h-full">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  Quantum Acceleration
                </h3>
                <p className="text-muted-foreground mb-6">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  euismod,
                  <span className="font-semibold">nunc vel tincidunt</span>{" "}
                  lacinia, nisl nisl aliquam magna, eget{" "}
                  <span className="font-semibold">pharetra elit</span> mauris
                  vel enim.
                </p>
                <div className="mt-auto flex justify-between items-end">
                  <span className="text-sm font-medium text-muted-foreground">
                    01
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-primary opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </CardContent>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl overflow-hidden rotate-6 shadow-xl opacity-90 group-hover:rotate-0 group-hover:scale-110 transition-all duration-300">
              <img
                alt="Feature visualization"
                src="/dummy-image.svg"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors"></div>
            </div>
          </Card>

          {/* Feature 2 */}
          <Card className="group relative border-0 bg-gradient-to-br from-primary/90 to-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
            <div className="absolute h-full w-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_70%)]"></div>
            <CardContent className="p-8 h-full">
              <div className="absolute -top-6 -left-2 bg-background text-foreground p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div className="pt-6 flex flex-col h-full">
                <h3 className="text-2xl font-bold mb-3">
                  Synergistic Analytics
                </h3>
                <p className="text-primary-foreground/90 mb-6">
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <div className="mt-auto flex justify-between items-end">
                  <span className="text-sm font-medium text-primary-foreground/70">
                    02
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-background opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Feature 3 */}
          <Card className="group relative border border-secondary/20 bg-secondary/10 backdrop-blur-sm hover:shadow-lg hover:shadow-secondary/10 transition-all duration-300">
            <div className="absolute bottom-0 right-0 w-20 h-20 bg-secondary/5 rounded-full blur-xl"></div>
            <CardContent className="p-8 h-full">
              <div className="absolute -top-6 -left-2 bg-secondary text-secondary-foreground p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                <Sparkles className="h-6 w-6" />
              </div>
              <div className="pt-6 flex flex-col h-full">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-secondary transition-colors">
                  Ethereal Interface
                </h3>
                <p className="text-muted-foreground mb-6">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur.
                </p>
                <div className="mt-auto flex justify-between items-end">
                  <span className="text-sm font-medium text-muted-foreground">
                    03
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-secondary opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Feature 4 */}
          <Card className="group relative border-0 bg-gradient-to-br from-secondary/90 to-secondary text-secondary-foreground hover:shadow-lg hover:shadow-secondary/20 transition-all duration-300">
            <div className="absolute h-full w-full bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.1),transparent_70%)]"></div>
            <CardContent className="p-8 h-full">
              <div className="absolute -top-6 -left-2 bg-background text-foreground p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                <Zap className="h-6 w-6" />
              </div>
              <div className="pt-6 flex flex-col h-full">
                <h3 className="text-2xl font-bold mb-3">Velocity Boost</h3>
                <p className="text-secondary-foreground/90 mb-6">
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa
                  qui officia deserunt mollit anim id est laborum.
                </p>
                <div className="mt-auto flex justify-between items-end">
                  <span className="text-sm font-medium text-secondary-foreground/70">
                    04
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-background opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Feature 5 - Different from Feature 4 */}
          <Card className="group relative border border-primary/10 bg-background/60 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
            <div className="absolute top-0 left-0 w-16 h-16 bg-primary/5 rounded-full blur-xl"></div>
            <CardContent className="p-8 h-full">
              <div className="absolute -top-6 -left-2 bg-primary/90 text-primary-foreground p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                <Globe className="h-6 w-6" />
              </div>
              <div className="pt-6 flex flex-col h-full">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  Global Nexus
                </h3>
                <p className="text-muted-foreground mb-6">
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium doloremque laudantium.
                </p>
                <div className="mt-auto flex justify-between items-end">
                  <span className="text-sm font-medium text-muted-foreground">
                    05
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-primary opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Feature 6 - Wide Feature */}
          <Card className="col-span-1 lg:col-span-3 group relative border border-primary/20 bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-full blur-3xl opacity-70"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-secondary/5 to-primary/5 rounded-full blur-3xl opacity-70"></div>
            <CardContent className="p-8 md:p-10 h-full relative z-10">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1 space-y-4">
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-secondary/10 p-2 rounded-lg mb-2">
                    <Layers className="h-5 w-5 text-primary" />
                    <Target className="h-5 w-5 text-secondary" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold group-hover:text-primary transition-colors">
                    Holistic Ecosystem Integration
                  </h3>
                  <p className="text-muted-foreground max-w-xl">
                    Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut
                    odit aut fugit, sed quia consequuntur magni dolores eos qui
                    ratione voluptatem sequi nesciunt. Neque porro quisquam est,
                    qui dolorem.
                  </p>
                  <div className="pt-4">
                    <Button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                      Explore features <ArrowUpRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="relative flex-shrink-0 w-full max-w-xs md:w-1/3">
                  <div className="aspect-square rounded-2xl overflow-hidden rotate-3 shadow-xl group-hover:rotate-0 transition-transform duration-300">
                    <img
                      alt="Feature visualization"
                      src="/dummy-image.svg"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-60 group-hover:opacity-0 transition-opacity"></div>
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
                  <div className="absolute -top-2 -left-2 w-16 h-16 bg-secondary/10 rounded-full blur-lg"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
