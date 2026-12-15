import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, User, ArrowUpRight, LogOut} from 'lucide-react';
import { SignedIn, SignedOut, useClerk } from "@clerk/clerk-react";
import { Brand } from './ui/atomic/shared';
import { Button } from './ui/button';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from './ui/sheet';

const links = [
  { to: "/", label: "Home" },
  { to: "/components", label: "Components" },
  { to: "/categories", label: "Categories" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const { openSignIn, signOut } = useClerk();
  const [open, setOpen] = useState(false);

  const handleSignIn = () => {
    setOpen(false);
    openSignIn();
  };

  const handleSignOut = () => {
    setOpen(false);
    signOut({ redirectUrl: "/" });
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" aria-label="atomic home">
          <Brand />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <div className="hidden items-center gap-2 md:flex">
            <SignedOut>
              <Button
                variant="outline"
                className="sign-in"
                onClick={() => openSignIn()}
              >
                Sign in <ArrowUpRight />
              </Button>
            </SignedOut>

            <SignedIn>
              <Button
                asChild
                variant="ghost"
                size="icon"
                aria-label="Profile"
              >
                <Link to="/profile">
                  <User />
                </Link>
              </Button>
              <Button
                variant="outline"
                className="sign-in"
                onClick={handleSignOut}
              >
                Log out <LogOut />
              </Button>
            </SignedIn>
          </div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="mobile-menu"
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle><Brand/></SheetTitle>
              <SheetDescription>Explore the collection</SheetDescription>

              <nav className="mobile-links" aria-label="Mobile navigation">
                {links.map((link) => (
                  <SheetClose asChild key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </SheetClose>
                ))}

                <SignedIn>
                  <SheetClose asChild>
                    <Link to="/profile">Profile</Link>
                  </SheetClose>
                </SignedIn>
              </nav>

              <div className="mt-6">
                <SignedOut>
                  <Button className="w-full" onClick={handleSignIn}>
                    Sign in
                  </Button>
                </SignedOut>
                <SignedIn>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleSignOut}
                  >
                    Log out <LogOut />
                  </Button>
                </SignedIn>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}