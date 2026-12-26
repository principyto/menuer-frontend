import { Avatar } from "~/components/catalyst/avatar";
import {
  Dropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
  DropdownLabel,
} from "~/components/catalyst/dropdown";
import { SidebarItem, SidebarLabel } from "~/components/catalyst/sidebar";
import { ChevronUpIcon } from "./icons";

interface UserProfileWidgetProps {
  name: string;
  email: string;
  initials: string;
  avatarSrc?: string;
  onLogout?: () => void;
}

export function UserProfileWidget({
  name,
  email,
  initials,
  avatarSrc,
  onLogout,
}: UserProfileWidgetProps) {
  return (
    <Dropdown>
      <DropdownButton as={SidebarItem}>
        <Avatar
          initials={initials}
          src={avatarSrc}
          className="size-7 bg-zinc-900 text-white dark:bg-white/10"
        />
        <SidebarLabel>
          <span className="block text-sm/5 font-medium text-zinc-950 dark:text-white">
            {name}
          </span>
          <span className="block text-xs/4 text-zinc-500">{email}</span>
        </SidebarLabel>
        <ChevronUpIcon />
      </DropdownButton>
      {onLogout && (
        <DropdownMenu anchor="top start">
          <DropdownItem onClick={onLogout}>
            <DropdownLabel>Cerrar sesión</DropdownLabel>
          </DropdownItem>
        </DropdownMenu>
      )}
    </Dropdown>
  );
}
