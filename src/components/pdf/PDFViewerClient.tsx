'use client'

import dynamic from 'next/dynamic'

// react-pdf/pdfjs read browser globals (DOMMatrix, canvas) as soon as the module
// is evaluated, so the viewer can only be loaded in the browser.
export const PDFViewerClient = dynamic(() => import('./PDFViewer').then((m) => m.PDFViewer), {
  ssr: false,
  loading: () => (
    <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
      Loading PDF…
    </div>
  ),
})
