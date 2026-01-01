import { tesloApi } from '@/api/tesloApi';
import { isAxiosError } from 'axios';

export type ForgotPasswordResponse = { ok: true; message: string } | { ok: false; message: string };

export const forgotPasswordAction = async (email: string): Promise<ForgotPasswordResponse> => {
  try {
    // Nota: aunque el backend responda 200 siempre por seguridad,
    // igual retornamos ok true y mensaje genérico.
    await tesloApi.post('/auth/forgot-password', { email });

    return {
      ok: true,
      message: 'Si el correo existe, se enviaron las instrucciones.',
    };
  } catch (error) {
    // Si quieres manejar códigos específicos, hazlo aquí:
    if (isAxiosError(error)) {
      // Ejemplos (ajusta según tu backend):
      // 400: email inválido
      // 429: rate limit
      // 500: error servidor
      if (error.response?.status === 400) {
        return { ok: false, message: 'Correo inválido' };
      }

      if (error.response?.status === 429) {
        return { ok: false, message: 'Demasiadas solicitudes. Intenta más tarde.' };
      }

      return { ok: false, message: 'No se pudo procesar la solicitud' };
    }

    return { ok: false, message: 'Error inesperado' };
  }
};
