import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  CircleIcon,
  Facebook,
  FacebookIcon,
  Github,
  Linkedin,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Link from "next/link";
import { cn } from "@/lib/utils";

const SocialLink: { href: string; title: string; icon: any }[] = [
  {
    icon: <Github className="size-5" />,
    href: "https://github.com/megoodev",
    title: "GitHub",
  },
  {
    icon: <Facebook className="size-5" />,
    href: "https://www.facebook.com/hossaam.dev",
    title: "facebook",
  },
  {
    icon: <Linkedin className="size-5" />,
    href: "https://www.linkedin.com/in/%D0%BD%CF%83ss%CE%B1%D0%BC-mostafa-3a9750338",
    title: "Linkedin",
  },
];
export default function SocialLinks({
  className,
  IconClassName,
}: {
  className?: string;
  IconClassName?: string;
}) {
  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex gap-2.5 items-center">
        {SocialLink.map((item) => (
          <Tooltip key={item.href}>
            <TooltipTrigger asChild>
              <Link
                target="_blank"
                rel="noreferrer noopener"
                href={item.href}
                className={cn("rounded-full p-2 border  text-gray-50/50 hover:text-white hover:border-shop_dark_green hoverEffect", IconClassName)}
                aria-label="Pan camera up"
              >
                {item.icon}
              </Link>
            </TooltipTrigger>
            <TooltipContent
              side="top"
              className={cn("bg-white text-darkColor font-semibold border border-shop_light_green",className)}
            >
              {item.title}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
