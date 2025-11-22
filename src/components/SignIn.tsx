import { SignInButton } from "@clerk/nextjs";
import { Button } from "./ui/button";


export default function Usermenu() {
  return (
    <SignInButton mode="modal">
      <Button
        variant="secondary"
        className="text-sm font-semibold hoverEffect text-lightColor hover:text-darkColor"
      >
        Login
      </Button>
    </SignInButton>
  );
}
