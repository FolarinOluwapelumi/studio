"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { LogOut, Menu, Ticket, User, Search, HelpCircle, Heart, MessageSquare, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "../ui/input";


const publicNavLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Experiences" },
  { href: "/community", label: "Community" },
  { href: "/faq", label: "Support" },
];

const authenticatedNavLinks = [
  { href: "/services", label: "Stays" },
  { href: "/services", label: "Experiences" },
  { href: "#", label: "Offers" },
];

const AuthButtons = () => (
  <div className="flex items-center gap-2">
    <Button variant="outline" asChild>
      <Link href="/login">Login</Link>
    </Button>
    <Button asChild>
      <Link href="/signup">Sign Up</Link>
    </Button>
  </div>
);

const UserProfileDropdown = ({ onLogout }: { onLogout: () => void }) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8">
                <AvatarImage src="https://picsum.photos/seed/user-avatar/100/100" alt="User avatar" />
                <AvatarFallback>U</AvatarFallback>
            </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">Jane Doe</p>
            <p className="text-xs leading-none text-muted-foreground">
              jane.doe@email.com
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/dashboard/profile">
            <User className="mr-2 h-4 w-4" />
            <span>My Profile</span>
          </Link>
        </DropdownMenuItem>
         <DropdownMenuItem asChild>
          <Link href="/dashboard">
            <User className="mr-2 h-4 w-4" />
            <span>Account Settings</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
            <Link href="/dashboard/bookings">
                <Ticket className="mr-2 h-4 w-4" />
                <span>My Bookings</span>
            </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/dashboard/messages">
            <MessageSquare className="mr-2 h-4 w-4" />
            <span>Messages</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/dashboard/payments">
            <CreditCard className="mr-2 h-4 w-4" />
            <span>Payment Methods</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="#">
            <User className="mr-2 h-4 w-4" />
            <span>Refer a Friend</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/faq">
            <HelpCircle className="mr-2 h-4 w-4" />
            <span>Support / Help Center</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

export default function Header() {
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();

  const navLinks = user ? authenticatedNavLinks : publicNavLinks;
  
  if (pathname.startsWith('/admin') || pathname.startsWith('/dashboard')) {
      return null;
  }

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Ticket className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold text-primary shrink-0">
            Chillers Hub
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        
        <div className="hidden items-center gap-2 md:flex">
            {loading ? null : user ? (
                <>
                    <Button variant="ghost" size="icon"><Search /></Button>
                    <Link href="/dashboard/bookings"><Button variant="ghost">My Bookings</Button></Link>
                    <Link href="/dashboard/favorites"><Button variant="ghost" size="icon"><Heart /></Button></Link>
                    <Link href="/dashboard/messages"><Button variant="ghost" size="icon"><MessageSquare /></Button></Link>
                    <UserProfileDropdown onLogout={handleLogout} />
                </>
            ) : <AuthButtons />}
        </div>


        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full">
               <SheetHeader>
                <SheetTitle>
                    <Link href="/" className="flex items-center gap-2">
                    <Ticket className="h-8 w-8 text-primary" />
                    <span className="font-headline text-2xl font-bold text-primary">
                        Chillers Hub
                    </span>
                    </Link>
                </SheetTitle>
                </SheetHeader>
              <nav className="mt-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "text-lg font-medium transition-colors hover:text-primary",
                        pathname === link.href
                          ? "text-primary"
                          : "text-muted-foreground"
                      )}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
                 {user && (
                    <>
                        <SheetClose asChild>
                            <Link href="/dashboard/bookings" className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary">My Bookings</Link>
                        </SheetClose>
                        <SheetClose asChild>
                            <Link href="/dashboard/favorites" className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary">Favorites</Link>
                        </SheetClose>
                         <SheetClose asChild>
                            <Link href="/dashboard/messages" className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary">Messages</Link>
                        </SheetClose>
                    </>
                 )}
              </nav>
              <div className="mt-auto pt-8">
                {loading ? null : user ? <UserProfileDropdown onLogout={handleLogout} /> : <AuthButtons />}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
