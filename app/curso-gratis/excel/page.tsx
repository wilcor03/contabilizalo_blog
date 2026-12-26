import { permanentRedirect } from 'next/navigation';

export const revalidate = 86400;

export default function ExcelBasicoCoursePage() {
  permanentRedirect('/categoria/curso-de-excel-gratis');
}
