"use client";

import NavItems from "@/components/NavItems";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function UserDropdown() {
  const router = useRouter();

  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
  };

  const handleSignOut = async () => {
    // await signOut();
    router.push("/sign-in");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          aria-label="User dropdown"
          className="flex items-center gap-3 text-light-text-secondary dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-500"
        >
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://placehold.co/40x40" />
            <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
              {user.name[0]}
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:flex flex-col items-start">
            <span className="text-base font-medium text-light-text-secondary dark:text-gray-400">
              {user.name}
            </span>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="text-light-text-secondary dark:text-gray-400 bg-light-bg dark:bg-gray-800 border-light-border dark:border-gray-600">
        <DropdownMenuLabel>
          <div className="flex relative items-center gap-3 py-2">
            <Avatar className="h-10 w-10">
              <AvatarImage src="https://placehold.co/40x40" />
              <AvatarFallback className="bg-yellow-500 text-yellow-900 text-sm font-bold">
                {user.name[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-base font-medium text-light-text-secondary dark:text-gray-400">
                {user.name}
              </span>
              <span className="text-sm text-light-text-muted dark:text-gray-500">
                {user.email}
              </span>
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-light-border dark:bg-gray-600" />
        <DropdownMenuItem
          onClick={handleSignOut}
          className="text-light-text dark:text-gray-100 text-md font-medium focus:bg-transparent focus:text-yellow-600 dark:focus:text-yellow-500 transition-colors cursor-pointer"
        >
          <LogOut className="h-4 w-4 mr-2 hidden sm:block" />
          Logout
        </DropdownMenuItem>
        <DropdownMenuSeparator className="hidden sm:block bg-light-border dark:bg-gray-600" />
        <nav className="sm:hidden">
          <NavItems />
        </nav>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
