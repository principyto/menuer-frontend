import { useFetcher } from 'react-router';
import { useEffect } from 'react';
import { useNotifications } from '@context';
import {
  Dialog,
  DialogTitle,
  DialogDescription,
  DialogActions,
} from '~/components/catalyst/dialog';
import { Button } from '~/components/catalyst/button';

export function DeleteSectionDialog({
  open,
  onClose,
  sectionId,
  sectionName,
}: {
  open: boolean;
  onClose: () => void;
  sectionId: string;
  sectionName: string;
}) {
  const fetcher = useFetcher();
  const isSubmitting = fetcher.state !== 'idle';
  const { addToast } = useNotifications();

  useEffect(() => {
    if (fetcher.data?.ok) {
      onClose();
      addToast('Sección eliminada exitosamente', 'success');
    }
  }, [fetcher.data]);

  return (
    <Dialog open={open} onClose={onClose} size="sm">
      <DialogTitle>Eliminar sección</DialogTitle>
      <DialogDescription>
        ¿Eliminar "{sectionName}"? Se eliminarán todos los artículos de esta sección.
      </DialogDescription>
      <DialogActions>
        <Button plain onClick={onClose}>Cancelar</Button>
        <fetcher.Form method="post">
          <input type="hidden" name="intent" value="delete-section" />
          <input type="hidden" name="sectionId" value={sectionId} />
          <Button type="submit" color="red" disabled={isSubmitting}>
            {isSubmitting ? 'Eliminando...' : 'Eliminar'}
          </Button>
        </fetcher.Form>
      </DialogActions>
    </Dialog>
  );
}
