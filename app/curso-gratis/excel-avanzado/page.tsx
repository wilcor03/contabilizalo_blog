import { permanentRedirect } from 'next/navigation';

export const revalidate = 86400;

export default function ExcelAvanzadoCoursePage() {
  permanentRedirect('/categoria/curso-de-excel-avanzado-gratis');
}
