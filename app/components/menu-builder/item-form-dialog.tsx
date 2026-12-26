import { useFetcher } from 'react-router';
import { useEffect, useRef, useState } from 'react';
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
import { Switch, SwitchField } from '~/components/catalyst/switch';
import { TagSelector } from './tag-selector';
import { itemSchema } from '@schemas';
import type { MenuItem, MenuSection, ItemTag } from '@appTypes';

export function ItemFormDialog({
  open,
  onClose,
  sectionId,
  item,
  allSections,
}: {
  open: boolean;
  onClose: () => void;
  sectionId: string;
  item?: MenuItem;
  allSections: MenuSection[];
}) {
  const fetcher = useFetcher();
  const isEdit = !!item;
  const [tags, setTags] = useState<ItemTag[]>(item?.tags ?? []);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keepAdding, setKeepAdding] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const isSubmitting = fetcher.state !== 'idle';
  const { addToast } = useNotifications();

  useEffect(() => {
    if (fetcher.data?.ok) {
      addToast(isEdit ? 'Artículo actualizado' : 'Artículo creado', 'success');
      if (!isEdit && keepAdding) {
        formRef.current?.reset();
        setTags([]);
        setErrors({});
      } else {
        onClose();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher.data]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const fd = new FormData(e.currentTarget);
    const data = {
      name: fd.get('name') as string,
      description: (fd.get('description') as string) || undefined,
      price: parseFloat(fd.get('price') as string),
      imageUrl: (fd.get('imageUrl') as string) || undefined,
      isAvailable: fd.get('isAvailable') === 'on',
      tags,
    };
    const result = itemSchema.safeParse(data);
    if (!result.success) {
      e.preventDefault();
      setErrors(Object.fromEntries(
        Object.entries(result.error.flatten().fieldErrors).map(([k, v]) => [k, v?.[0] ?? ''])
      ));
      return;
    }
    setErrors({});
    fd.set('tags', JSON.stringify(tags));
    fd.set('intent', isEdit ? 'update-item' : 'create-item');
    if (isEdit) fd.set('itemId', item!.id);
    fd.set('sectionId', sectionId);
  }

  return (
    <Dialog open={open} onClose={onClose} size="md">
      <DialogTitle>{isEdit ? 'Editar artículo' : 'Crear artículo'}</DialogTitle>
      <DialogBody>
        <fetcher.Form ref={formRef} method="post" onSubmit={handleSubmit}>
          <input type="hidden" name="intent" value={isEdit ? 'update-item' : 'create-item'} />
          {isEdit && <input type="hidden" name="itemId" value={item!.id} />}
          <input type="hidden" name="sectionId" value={sectionId} />
          <input type="hidden" name="tags" value={JSON.stringify(tags)} />
          <div className="space-y-4">
            <Field>
              <Label>Nombre</Label>
              <Input name="name" defaultValue={item?.name ?? ''} required autoFocus invalid={!!errors.name} />
              {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
            </Field>
            <Field>
              <Label>Descripción</Label>
              <Textarea name="description" defaultValue={item?.description ?? ''} rows={2} />
              {errors.description && <ErrorMessage>{errors.description}</ErrorMessage>}
            </Field>
            <Field>
              <Label>Precio</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-zinc-400">$</span>
                <Input
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  defaultValue={item?.price?.toFixed(2) ?? ''}
                  required
                  className="pl-7"
                  invalid={!!errors.price}
                  aria-label="Precio en pesos mexicanos"
                />
              </div>
              {errors.price && <ErrorMessage>{errors.price}</ErrorMessage>}
            </Field>
            <Field>
              <Label>URL de imagen</Label>
              <Input name="imageUrl" defaultValue={item?.imageUrl ?? ''} placeholder="https://..." />
              {errors.imageUrl && <ErrorMessage>{errors.imageUrl}</ErrorMessage>}
            </Field>
            <SwitchField>
              <Label>Disponible</Label>
              <Switch name="isAvailable" defaultChecked={item?.isAvailable ?? true} />
            </SwitchField>
            <TagSelector selected={tags} onChange={setTags} />
          </div>
          <DialogActions>
            {!isEdit && (
              <SwitchField className="mr-auto">
                <Label className="text-sm text-zinc-500">Seguir agregando</Label>
                <Switch checked={keepAdding} onChange={setKeepAdding} />
              </SwitchField>
            )}
            <Button plain onClick={onClose} type="button">Cancelar</Button>
            <Button type="submit" color="dark/zinc" disabled={isSubmitting}>
              {isSubmitting ? 'Guardando...' : isEdit ? 'Guardar' : 'Crear'}
            </Button>
          </DialogActions>
        </fetcher.Form>
      </DialogBody>
    </Dialog>
  );
}
