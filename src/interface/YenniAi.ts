export interface YenniAI {
  id: number;
  message: string;
  response: string;
  status: string;       // por defecto "A"
  createdAt: string;    // lo manejamos como string ISO (ej: 2025-09-02T09:30:00)
}
