import { useFetcher } from 'react-router';
import { useState } from 'react';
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
import { Switch, SwitchField } from '~/components/catalyst/switch';
import { sectionSchema } from '@schemas';
import type { MenuSection } from '@appTypes';

export function SectionFormDialog({
  open,
  onClose,
  section,
}: {
  open: boolean;
  onClose: () => void;
  section: MenuSection;
}) {
  const fetcher = useFetcher();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const isSubmitting = fetcher.state !== 'idle';

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const fd = new FormData(e.currentTarget);
    const result = sectionSchema.safeParse({
      name: fd.get('name'),
      description: fd.get('description') || undefined,
      isVisible: fd.get('isVisible') === 'on',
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
      <DialogTitle>Editar sección</DialogTitle>
      <DialogBody>
        <fetcher.Form method="post" onSubmit={handleSubmit}>
          <input type="hidden" name="intent" value="update-section" />
          <input type="hidden" name="sectionId" value={section.id} />
          <div className="space-y-4">
            <Field>
              <Label>Nombre</Label>
              <Input name="name" defaultValue={section.name} required autoFocus invalid={!!errors.name} />
              {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
            </Field>
            <Field>
              <Label>Descripción</Label>
              <Textarea name="description" defaultValue={section.description ?? ''} rows={2} />
            </Field>
            <Field>
              <Label>Emoji</Label>
              <Input name="emoji" defaultValue={section.layout?.iconEmoji ?? ''} maxLength={10} />
            </Field>
            <SwitchField>
              <Label>Visible</Label>
              <Switch name="isVisible" defaultChecked={section.isVisible} />
            </SwitchField>
          </div>
          <DialogActions>
            <Button plain onClick={onClose} type="button">Cancelar</Button>
            <Button type="submit" color="dark/zinc" disabled={isSubmitting}>
              {isSubmitting ? 'Guardando...' : 'Guardar'}
            </Button>
          </DialogActions>
        </fetcher.Form>
      </DialogBody>
    </Dialog>
  );
}
