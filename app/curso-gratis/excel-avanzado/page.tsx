import { permanentRedirect } from 'next/navigation';

export const revalidate = false;

export default function ExcelAvanzadoCoursePage() {
  permanentRedirect('/categoria/curso-de-excel-avanzado-gratis');
}
