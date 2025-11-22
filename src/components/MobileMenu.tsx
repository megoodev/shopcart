"use client";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { AlignLeft } from "lucide-react";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import { headerData } from "@/constants/data";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  return (
    <Sheet open={open} onOpenChange={() => setOpen(!open)}>
      <SheetTrigger asChild className="md:hidden">
        <Button variant="secondary" className="rounded-md" size="icon">
          <AlignLeft className="size-4" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="min-w-72 max-w-96 p-10 bg-black/90 border-r border-r-shop_light_green"
      >
        <SheetTitle>
          <Logo snapDesign="group-hover:text-white" className="text-white" />
        </SheetTitle>
        <div className="flex flex-col space-y-3.5 font-semibold tracking-wide text-white">
          {headerData?.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className={cn(
                "hover:text-shop_light_green HoverEffect",
                pathname === item.href && "text-shop_light_green"
              )}
            >
              {item.title}
            </Link>
          ))}
        </div>
        <SheetFooter>
          <SocialLinks />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
