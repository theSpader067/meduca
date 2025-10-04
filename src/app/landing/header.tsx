import { Menu, Stethoscope } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Rocket } from "lucide-react";

const TopMenu = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/" },
  { name: "Resources", href: "/" },
  { name: "Pricing", href: "/" },
  { name: "Blog", href: "/" },
];

export default function Header03() {
  return (
    <header className="py-4 z-50 container">
      <div className=" justify-center min-w-full">
        <nav className="hidden justify-between lg:flex">
          <div className="flex items-center gap-2 ml-4">
            <div className="flex items-center gap-2">
            <Link className="mr-6 flex items-center space-x-2" href="/">
              <Stethoscope className="h-8 w-8 text-primary" />
              <span className="hidden font-bold sm:inline-block text-xl">Meduca</span>
            </Link>
            </div>
          </div>
          <div className="items-center flex gap-6">
            <div className="flex items-center">
              {TopMenu.map((menu, idx) => (
                <a
                  key={idx}
                  className={cn(
                    "text-muted-foreground",
                    navigationMenuTriggerStyle,
                    buttonVariants({ variant: "ghost" })
                  )}
                  href={menu.href}
                >
                  {menu.name}
                </a>
              ))}
            </div>
            <div className="flex gap-2">
              <Button variant={"ghost"}>Log in</Button>
              <Button>Get Started</Button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div className="block lg:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Link href="/" className="flex items-center gap-1">
                <Rocket size={32} strokeWidth={2.7} />
                <span className="text-xl font-bold">StarterBlocks</span>
              </Link>
            </div>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant={"outline"} size={"icon"}>
                  <Menu className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent className="overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>
                    <div className="flex items-center gap-2">
                      <Link href="/" className="flex items-center gap-1">
                        <Rocket size={32} strokeWidth={2.7} />
                        <span className="text-xl font-bold">StarterBlocks</span>
                      </Link>
                    </div>
                  </SheetTitle>
                </SheetHeader>
                <div className="my-4 flex flex-col gap-0">
                  {TopMenu.map((menu, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="font-semibold text-lg py-2"
                    >
                      {menu.name}
                    </a>
                  ))}
                </div>
                <div className="border-t pt-4">
                  <div className="mt-2 flex flex-col gap-2">
                    <Button variant={"outline"}>Log in</Button>
                    <Button>Get Started</Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
