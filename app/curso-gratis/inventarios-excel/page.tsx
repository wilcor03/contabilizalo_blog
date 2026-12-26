import { permanentRedirect } from 'next/navigation';

export const revalidate = 86400;

export default function InventariosExcelCoursePage() {
  permanentRedirect('/categoria/curso-control-inventarios-en-excel');
}
