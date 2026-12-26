import {
  Navbar,
  NavbarSpacer,
  NavbarSection,
} from "~/components/catalyst/navbar";
import { MenuifyLogoIcon } from "./icons";

export function MobileNavbar() {
  return (
    <Navbar>
      <MenuifyLogoIcon className="size-5 fill-zinc-950 dark:fill-white" />
      <span className="text-base font-semibold text-zinc-950 dark:text-white">
        Menuify
      </span>
      <NavbarSpacer />
      <NavbarSection>{/* Future: mobile search/notifications */}</NavbarSection>
    </Navbar>
  );
}
