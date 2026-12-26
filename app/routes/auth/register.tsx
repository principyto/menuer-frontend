import { Form, redirect, useActionData, useNavigation } from "react-router";

import { requireGuest } from "@guards/auth.guard";
import { registerSchema } from "@schemas";
import { register } from "@services";
import { ApiError } from "@lib";
import type { ActionData } from "@appTypes";
import type { Route } from "./+types/register";

import { Heading } from "~/components/catalyst/heading";
import { Button } from "~/components/catalyst/button";
import {
  Field,
  FieldGroup,
  Label,
  ErrorMessage,
} from "~/components/catalyst/fieldset";
import { Input } from "~/components/catalyst/input";
import { Text } from "~/components/catalyst/text";

// ─── Loader ──────────────────────────────────────────────
export async function loader({ request }: Route.LoaderArgs) {
  await requireGuest(request);
  return null;
}

// ─── Action ──────────────────────────────────────────────
export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const result = registerSchema.safeParse(raw);
  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors;
    return {
      errors: {
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      },
    };
  }

  try {
    await register(result.data.name, result.data.email, result.data.password);
  } catch (error) {
    if (error instanceof ApiError) {
      return { errors: { form: error.errors[0] ?? "Error al registrarse" } };
    }
    return { errors: { form: "Ocurrió un error inesperado" } };
  }

  return redirect("/login");
}

// ─── Component ───────────────────────────────────────────
export default function RegisterPage() {
  const actionData = useActionData<ActionData>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <div className="flex min-h-screen">
      {/* Left side - Dark zinc panel */}
      <div className="hidden flex-1 bg-zinc-900 lg:flex lg:flex-col lg:justify-end">
        <p className="pb-12 pl-12 text-[13px] tracking-wider text-zinc-500">
          Menús de restaurante con QR
        </p>
      </div>

      {/* Right side - Register form */}
      <div className="flex flex-1 items-center justify-center bg-white p-8 dark:bg-zinc-950">
        <div className="w-80">
          <div className="text-center">
            <Heading>Registrarse</Heading>
            <Text className="mt-1 text-center text-zinc-500">
              Crea tu cuenta en Menuer
            </Text>
          </div>

          {actionData?.errors?.form && (
            <div
              role="alert"
              className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {actionData.errors.form}
            </div>
          )}

          <Form method="post" className="mt-10" noValidate>
            <FieldGroup>
              <Field>
                <Label>Nombre del restaurante</Label>
                <Input
                  name="name"
                  type="text"
                  placeholder="Tu restaurante"
                  required
                  autoComplete="organization"
                  invalid={!!actionData?.errors?.name}
                />
                {actionData?.errors?.name && (
                  <ErrorMessage>{actionData.errors.name}</ErrorMessage>
                )}
              </Field>

              <Field>
                <Label>Correo electrónico</Label>
                <Input
                  name="email"
                  type="email"
                  placeholder="tu@ejemplo.com"
                  required
                  autoComplete="email"
                  invalid={!!actionData?.errors?.email}
                />
                {actionData?.errors?.email && (
                  <ErrorMessage>{actionData.errors.email}</ErrorMessage>
                )}
              </Field>

              <Field>
                <Label>Contraseña</Label>
                <Input
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  autoComplete="new-password"
                  invalid={!!actionData?.errors?.password}
                />
                {actionData?.errors?.password && (
                  <ErrorMessage>{actionData.errors.password}</ErrorMessage>
                )}
              </Field>
            </FieldGroup>

            <Button
              type="submit"
              color="dark/zinc"
              disabled={isSubmitting}
              className="mt-8 w-full"
            >
              {isSubmitting ? "Creando cuenta..." : "Crear cuenta"}
            </Button>
          </Form>

          <div className="mt-3 text-center">
            <Button href="/" plain>
              <span className="text-zinc-500">Volver</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
