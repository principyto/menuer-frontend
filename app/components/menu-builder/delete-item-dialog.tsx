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

export function DeleteItemDialog({
  open,
  onClose,
  itemId,
  itemName,
}: {
  open: boolean;
  onClose: () => void;
  itemId: string;
  itemName: string;
}) {
  const fetcher = useFetcher();
  const isSubmitting = fetcher.state !== 'idle';
  const { addToast } = useNotifications();

  useEffect(() => {
    if (fetcher.data?.ok) {
      onClose();
      addToast('Artículo eliminado exitosamente', 'success');
    }
  }, [fetcher.data]);

  return (
    <Dialog open={open} onClose={onClose} size="sm">
      <DialogTitle>Eliminar artículo</DialogTitle>
      <DialogDescription>¿Eliminar artículo "{itemName}"?</DialogDescription>
      <DialogActions>
        <Button plain onClick={onClose}>Cancelar</Button>
        <fetcher.Form method="post">
          <input type="hidden" name="intent" value="delete-item" />
          <input type="hidden" name="itemId" value={itemId} />
          <Button type="submit" color="red" disabled={isSubmitting}>
            {isSubmitting ? 'Eliminando...' : 'Eliminar'}
          </Button>
        </fetcher.Form>
      </DialogActions>
    </Dialog>
  );
}
