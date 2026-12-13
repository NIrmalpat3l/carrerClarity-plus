import 'server-only';
import type { Report } from '@/report/build';
import { renderReportPdf, reportFileName } from '@/report/pdf';

/** The report as a PDF response. `?download` saves it; otherwise it opens in the browser's viewer. */
export async function pdfResponse(report: Report, request: Request): Promise<Response> {
  const pdf = await renderReportPdf(report);
  const disposition = new URL(request.url).searchParams.has('download') ? 'attachment' : 'inline';
  return new Response(new Uint8Array(pdf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `${disposition}; filename="${reportFileName(report.student.name)}"`,
      'Cache-Control': 'private, no-store',
    },
  });
}
