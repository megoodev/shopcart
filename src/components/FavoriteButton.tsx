import { HeartIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function FavoriteButton() {
  return (
    <Link href={`/cart`} className="group relative">
      <HeartIcon className="size-5 hover:text-shop_light_green hoverEffect" />
      <span className="w-3.5 h-3.5 bg-shop_dark_green absolute -top-1 -right-1 text-white rounded-full text-xs font-semibold flex items-center justify-center">
        0
      </span>
    </Link>
  );
}
