import { permanentRedirect } from 'next/navigation';

export const revalidate = false;

export default function ExcelBasicoCoursePage() {
  permanentRedirect('/categoria/curso-de-excel-gratis');
}
