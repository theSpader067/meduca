import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion";
  import { Badge } from "@/components/ui/badge";
  
  interface FAQProps {
    question: string;
    answer: string;
  }
  
  const FAQList: FAQProps[] = [
    {
      question: "Is this template free?",
      answer: "Yes. It is a free NextJS Shadcn template.",
    },
    {
      question: "Duis aute irure dolor in reprehenderit in voluptate velit?",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sint labore quidem quam consectetur sapiente, iste rerum reiciendis animi nihil nostrum sit quo, modi quod.",
    },
    {
      question:
        "Lorem ipsum dolor sit amet Consectetur natus dolor minus quibusdam?",
      answer:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore qui nostrum reiciendis veritatis.",
    },
    {
      question: "Excepteur sint occaecat cupidata non proident sunt?",
      answer: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
    },
    {
      question:
        "Enim ad minim veniam, quis nostrud exercitation ullamco laboris?",
      answer: "consectetur adipisicing elit. Sint labore.",
    },
  ];
  
  export default function FAQ01() {
    return (
      <section className="pb-20 pt-20 md:pb-32 md:pt-32 container mx-auto md:w-[700px]">
        <div className="text-center space-y-4 pb-16 mx-auto max-w-4xl">
          <Badge>FAQ</Badge>
          <h2 className="mx-auto mt-4 text-3xl font-bold sm:text-5xl tracking-tight">
            Common Questions
          </h2>
          <p className="text-xl text-muted-foreground pt-1">
            Startups & Corporations sharing our vision at Fazier
          </p>
        </div>
        <Accordion type="single" collapsible className="AccordionRoot">
          {FAQList.map(({ question, answer }, index) => (
            <AccordionItem key={index} value={index.toString()}>
              <AccordionTrigger className="text-left">
                {question}
              </AccordionTrigger>
  
              <AccordionContent>{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    );
  }
  