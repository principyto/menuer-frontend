import { Heading } from "~/components/catalyst/heading";
import { Text } from "~/components/catalyst/text";
import { Button } from "~/components/catalyst/button";
import { requireGuest } from "~/guards/auth.guard";
import type { Route } from "./+types/_index";

export async function loader({ request }: Route.LoaderArgs) {
  await requireGuest(request);
  return null;
}

export default function WelcomePage() {
  return (
    <div className="flex min-h-screen">
      {/* Left side - Dark zinc panel */}
      <div className="hidden flex-1 bg-zinc-900 lg:flex lg:flex-col lg:justify-end">
        <p className="pb-12 pl-12 text-[13px] tracking-wider text-zinc-500">
          Menús de restaurante con QR
        </p>
      </div>

      {/* Right side - Welcome content */}
      <div className="flex flex-1 items-center justify-center bg-white p-8 dark:bg-zinc-950">
        <div className="w-80">
          <div className="text-center">
            <Heading>Menuer</Heading>
            <Text className="mt-2 text-center text-zinc-500">
              Menús digitales, simplificados.
            </Text>
          </div>

          <div className="mt-10 space-y-3">
            <Button href="/login" color="dark/zinc" className="w-full">
              Iniciar sesión
            </Button>

            <Button href="/register" plain className="w-full">
              Registrarse
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
