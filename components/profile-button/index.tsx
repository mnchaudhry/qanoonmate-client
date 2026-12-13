import { useProfileButton } from "./use-profile-button";
import { LayoutDashboard, LogOut, Settings, User } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { UserRole } from "@/lib/enums";
import { onLogout } from "@/lib/utils";

const ProfileButton = () => {
  const { router, dispatch, setIsBetaUser, user, isAuthenticated } = useProfileButton();
  const showDashboardButton = process.env.NODE_ENV === "development" || user?.role === UserRole.LAWYER || user?.role === UserRole.ADMIN;

  const handleLogout = () => {
    onLogout(dispatch, () => {
      router.push("/");
      setIsBetaUser(false);
    });
  };

  if (!isAuthenticated || !user) return;

  const getProfileLink = () => {
    if (user?.role === UserRole.LAWYER) return `/lawyers/${user?.username}`;
    else if (user?.role === UserRole.ADMIN) return "/profile";
    else return "/profile";
  };

  const getDashboardLink = () => {
    if (user?.role === UserRole.LAWYER) return "/lawyer/dashboard";
    else if (user?.role === UserRole.ADMIN) return "/admin/dashboard";
    else return "/client/dashboard";
  };

  const getSettingsLink = () => {
    if (user?.role === UserRole.LAWYER) return "/lawyer/settings";
    else if (user?.role === UserRole.ADMIN) return "/admin/settings";
    else return "/client/settings";
  };

  return (
    <div className="flex items-center gap-1">
      <p className="capitalize hidden md:inline-block font-medium">{user?.firstname}</p>
      <DropdownMenu>
        <DropdownMenuTrigger asChild className="hover:bg-transparent">
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarImage src="/avatars/01.png" alt="@user" />
              <AvatarFallback>{(user?.email || "U")?.charAt(0)?.toUpperCase()}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56 relative z-[60] " align="end" forceMount>
          <div>
            {user?.qcBalance !== undefined && (
              <div className="flex items-center gap-1 px-2 py-2 ">
                <span className="text-sm font-medium">{user?.qcBalance} QCs left</span>
              </div>
            )}
          </div>
          <DropdownMenuItem asChild>
            <Link href={getProfileLink()} className="flex items-center gap-x-2">
              <User className="h-4 w-4" />
              <span>Profile</span>
            </Link>
          </DropdownMenuItem>
          {showDashboardButton && (
            <DropdownMenuItem asChild>
              <Link href={getDashboardLink()} className="flex items-center gap-x-2">
                <LayoutDashboard className="h-4 w-4" />
                <span>Dashboard</span>
              </Link>
            </DropdownMenuItem>
          )}
          <DropdownMenuItem asChild>
            <Link href={getSettingsLink()} className="flex items-center gap-x-2">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-x-2">
            <LogOut className="h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default ProfileButton;
