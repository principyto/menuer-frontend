const ERROR_MESSAGES: Record<string, string> = {
  E_VALIDATION_ERROR: 'Error de validación',
  E_ROW_NOT_FOUND: 'Recurso no encontrado',
  E_UNAUTHORIZED_ACCESS: 'No autorizado',
  E_STALE_DATA: 'Los datos fueron modificados por otro usuario. Recarga la página.',
  E_INVALID_STATUS_TRANSITION: 'Transición de estado inválida',
  E_SESSION_EXPIRED: 'La sesión ha expirado',
  E_ITEM_NOT_FOUND: 'Artículo no encontrado',
  E_ITEM_UNAVAILABLE: 'Artículo no disponible',
  E_ORDER_NOT_PENDING: 'La orden ya no está pendiente',
  E_DUPLICATE_CORTE: 'Ya existe un corte para esta fecha y turno',
};

export function getErrorMessage(code?: string, fallback = 'Ocurrió un error inesperado'): string {
  return code ? ERROR_MESSAGES[code] ?? fallback : fallback;
}

export function getHttpErrorMessage(status: number): string {
  switch (status) {
    case 401: return 'Sesión expirada. Inicia sesión nuevamente.';
    case 403: return 'No tienes permisos para esta acción.';
    case 404: return 'Recurso no encontrado.';
    case 409: return 'Conflicto: los datos fueron modificados. Recarga la página.';
    case 422: return 'Datos inválidos. Revisa el formulario.';
    case 429: return 'Demasiadas solicitudes. Intenta de nuevo en un momento.';
    default: return 'Ocurrió un error inesperado.';
  }
}