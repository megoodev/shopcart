import { MenuIcon } from "lucide-react";
import Container from "./Container";
import HeaderMenu from "./HeaderMenu";
import Logo from "./Logo";

import Usermenu from "./SignIn";
import { MobileMenu } from "./MobileMenu";
import SearchBar from "./SearchBar";
import FavoriteButton from "./FavoriteButton";
import CartIcon from "./CartIcon";
import { currentUser } from "@clerk/nextjs/server";
import { ClerkLoaded, SignedIn, UserButton } from "@clerk/nextjs";

const Header = async () => {
  const user = await currentUser();
  return (
    <header className="sticky top-0 z-50 py-5 bg-white/70 backdrop-blur-md">
      <Container className="flex justify-between items-center text-lightColor gap-3">
        <div className="w-auto md:w-1/3 flex items-center gap-2.5 md:gap-0 justify-start">
          <MobileMenu />
          <Logo />
        </div>
        <HeaderMenu />
        <div className="w-auto md:w-1/3 flex items-center justify-end gap-5">
          <SearchBar />
          <CartIcon />
          <FavoriteButton />
          <ClerkLoaded>
            <SignedIn>
              <UserButton />
            </SignedIn>
            {!user && <Usermenu />}
          </ClerkLoaded>
        </div>
      </Container>
    </header>
  );
};

export default Header;
