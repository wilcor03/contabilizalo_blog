import { permanentRedirect } from 'next/navigation';

export const revalidate = false;

export default function InventariosExcelCoursePage() {
  permanentRedirect('/categoria/curso-control-inventarios-en-excel');
}
