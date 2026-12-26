export interface ApiEnvelope<T> { data: T }
export interface PaginatedResponse<T> { data: T[]; meta: PaginationMeta }
export interface PaginationMeta { total: number; perPage: number; currentPage: number; lastPage: number; firstPage: number; firstPageUrl: string; lastPageUrl: string; nextPageUrl: string | null; previousPageUrl: string | null }