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

export function DeleteMenuDialog({
  open,
  onClose,
  menuId,
  menuName,
}: {
  open: boolean;
  onClose: () => void;
  menuId: string;
  menuName: string;
}) {
  const fetcher = useFetcher();
  const isSubmitting = fetcher.state !== 'idle';
  const { addToast } = useNotifications();

  useEffect(() => {
    if (fetcher.data?.ok) {
      onClose();
      addToast('Menú eliminado exitosamente', 'success');
    }
  }, [fetcher.data]);

  return (
    <Dialog open={open} onClose={onClose} size="sm">
      <DialogTitle>Eliminar menú</DialogTitle>
      <DialogDescription>
        ¿Estás seguro de que deseas eliminar "{menuName}"? Esta acción no se puede deshacer.
      </DialogDescription>
      <DialogActions>
        <Button plain onClick={onClose}>Cancelar</Button>
        <fetcher.Form method="post">
          <input type="hidden" name="intent" value="delete-menu" />
          <input type="hidden" name="menuId" value={menuId} />
          <Button type="submit" color="red" disabled={isSubmitting}>
            {isSubmitting ? 'Eliminando...' : 'Eliminar'}
          </Button>
        </fetcher.Form>
      </DialogActions>
    </Dialog>
  );
}
