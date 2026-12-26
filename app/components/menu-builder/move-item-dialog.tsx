import { useFetcher } from 'react-router';
import {
  Dialog,
  DialogTitle,
  DialogBody,
  DialogActions,
} from '~/components/catalyst/dialog';
import { Button } from '~/components/catalyst/button';
import { Field, Label } from '~/components/catalyst/fieldset';
import { Select } from '~/components/catalyst/select';
import type { MenuSection } from '@appTypes';

export function MoveItemDialog({
  open,
  onClose,
  itemId,
  currentSectionId,
  sections,
}: {
  open: boolean;
  onClose: () => void;
  itemId: string;
  currentSectionId: string;
  sections: MenuSection[];
}) {
  const fetcher = useFetcher();
  const isSubmitting = fetcher.state !== 'idle';
  const otherSections = sections.filter((s) => s.id !== currentSectionId);

  return (
    <Dialog open={open} onClose={onClose} size="sm">
      <DialogTitle>Mover artículo</DialogTitle>
      <DialogBody>
        <fetcher.Form method="post">
          <input type="hidden" name="intent" value="move-item" />
          <input type="hidden" name="itemId" value={itemId} />
          <Field>
            <Label>Mover a sección</Label>
            <Select name="targetSectionId" required>
              {otherSections.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </Select>
          </Field>
          <DialogActions>
            <Button plain onClick={onClose} type="button">Cancelar</Button>
            <Button type="submit" color="dark/zinc" disabled={isSubmitting || otherSections.length === 0}>
              {isSubmitting ? 'Moviendo...' : 'Mover'}
            </Button>
          </DialogActions>
        </fetcher.Form>
      </DialogBody>
    </Dialog>
  );
}
