
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  LogOut,
  Menu,
  Ticket,
  User,
  Search,
  HelpCircle,
  Heart,
  MessageSquare,
  CreditCard,
  LayoutDashboard,
} from "lucide-react";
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

const publicNavLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/community", label: "Community" },
  { href: "/faq", label: "FAQ" },
];

const authenticatedNavLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/bookings", label: "My Bookings", icon: Ticket },
  { href: "/services", label: "Services", icon: Search },
];

const AuthButtons = () => (
  <div className="hidden items-center gap-2 md:flex">
    <Button variant="outline" asChild>
      <Link href="/login">Login</Link>
    </Button>
    <Button asChild>
      <Link href="/signup">Sign Up</Link>
    </Button>
  </div>
);

const MobileAuthButtons = () => (
  <div className="mt-4 flex flex-col gap-2">
    <SheetClose asChild>
      <Button variant="outline" asChild className="w-full">
        <Link href="/login">Login</Link>
      </Button>
    </SheetClose>
    <SheetClose asChild>
      <Button asChild className="w-full">
        <Link href="/signup">Sign Up</Link>
      </Button>
    </SheetClose>
  </div>
);

const UserProfileDropdown = ({ onLogout }: { onLogout: () => void }) => {
    const {user} = useAuth();

    return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user?.photoURL || "https://picsum.photos/seed/user-avatar/100/100"} alt="User avatar" />
            <AvatarFallback>{user?.displayName?.charAt(0) || 'U'}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user?.displayName || "User"}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user?.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
         <DropdownMenuItem asChild>
          <Link href="/dashboard">
            <LayoutDashboard className="mr-2 h-4 w-4" />
            <span>Dashboard</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/dashboard/profile">
            <User className="mr-2 h-4 w-4" />
            <span>My Profile</span>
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
  )
};

export default function Header() {
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const navLinks = user ? authenticatedNavLinks : publicNavLinks;

  if (pathname.startsWith("/admin")) {
    return null;
  }
   if (pathname.startsWith("/dashboard")) {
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
          <span className="font-headline shrink-0 text-2xl font-bold text-primary">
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
                pathname === link.href
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Search />
          </Button>
          <div className="hidden md:flex">
            {loading ? null : user ? (
              <>
                <Link href="/dashboard/favorites">
                  <Button variant="ghost" size="icon">
                    <Heart />
                  </Button>
                </Link>
                <UserProfileDropdown onLogout={handleLogout} />
              </>
            ) : (
              <AuthButtons />
            )}
          </div>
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
                  <SheetClose asChild>
                    <Link href="/" className="flex items-center gap-2">
                      <Ticket className="h-8 w-8 text-primary" />
                      <span className="font-headline text-2xl font-bold text-primary">
                        Chillers Hub
                      </span>
                    </Link>
                  </SheetClose>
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
                      <Link
                        href="/dashboard/favorites"
                        className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary"
                      >
                        Favorites
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link
                        href="/dashboard/messages"
                        className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary"
                      >
                        Messages
                      </Link>
                    </SheetClose>
                  </>
                )}
              </nav>
              <div className="mt-auto pt-8">
                {loading ? null : user ? (
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleLogout}
                  >
                    Log Out
                  </Button>
                ) : (
                  <MobileAuthButtons />
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
