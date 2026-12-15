import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { PDFViewerClient } from '@/components/pdf/PDFViewerClient'
import { getResourceById } from '@/lib/resources/queries'
import { proxyImageUrl } from '@/lib/r2'

export default async function PDFPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const resource = await getResourceById(Number(id))
  if (!resource || resource.type !== 'pdf') notFound()

  const pdfUrl = proxyImageUrl(resource.fileUrl ?? resource.url)
  if (!pdfUrl) notFound()

  return (
    <div>
      <div className="pdf-page-header" style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Link href={`/resources/${resource.id}`} className="btn btn-ghost btn-sm">
          <ArrowLeft size={15} />
          Back
        </Link>
        <h1 className="pdf-page-title" style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{resource.title}</h1>
      </div>

      <PDFViewerClient url={pdfUrl} title={resource.title} />
    </div>
  )
}
