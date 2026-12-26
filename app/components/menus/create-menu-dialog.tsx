import { useFetcher } from 'react-router';
import { useEffect, useState } from 'react';
import { useNotifications } from '@context';
import {
  Dialog,
  DialogTitle,
  DialogBody,
  DialogActions,
} from '~/components/catalyst/dialog';
import { Button } from '~/components/catalyst/button';
import { Field, Label, ErrorMessage } from '~/components/catalyst/fieldset';
import { Input } from '~/components/catalyst/input';
import { Textarea } from '~/components/catalyst/textarea';
import { menuSchema } from '@schemas';

export function CreateMenuDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const fetcher = useFetcher();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const isSubmitting = fetcher.state !== 'idle';
  const { addToast } = useNotifications();

  useEffect(() => {
    if (fetcher.data?.ok) {
      onClose();
      addToast('Menú creado exitosamente', 'success');
    }
  }, [fetcher.data]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const formData = new FormData(e.currentTarget);
    const result = menuSchema.safeParse({
      name: formData.get('name'),
      description: formData.get('description') || undefined,
    });
    if (!result.success) {
      e.preventDefault();
      setErrors(Object.fromEntries(
        Object.entries(result.error.flatten().fieldErrors).map(([k, v]) => [k, v?.[0] ?? ''])
      ));
    } else {
      setErrors({});
    }
  }

  return (
    <Dialog open={open} onClose={onClose} size="sm">
      <DialogTitle>Crear menú</DialogTitle>
      <DialogBody>
        <fetcher.Form method="post" onSubmit={handleSubmit}>
          <input type="hidden" name="intent" value="create-menu" />
          <div className="space-y-4">
            <Field>
              <Label>Nombre</Label>
              <Input name="name" required autoFocus invalid={!!errors.name} />
              {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
            </Field>
            <Field>
              <Label>Descripción</Label>
              <Textarea name="description" rows={3} />
              {errors.description && <ErrorMessage>{errors.description}</ErrorMessage>}
            </Field>
          </div>
          <DialogActions>
            <Button plain onClick={onClose} type="button">Cancelar</Button>
            <Button type="submit" color="dark/zinc" disabled={isSubmitting}>
              {isSubmitting ? 'Creando...' : 'Crear'}
            </Button>
          </DialogActions>
        </fetcher.Form>
      </DialogBody>
    </Dialog>
  );
}
