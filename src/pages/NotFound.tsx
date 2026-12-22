import { Button, PageHeader, usePageMeta } from '../components/ui'
export default function NotFound() {
  usePageMeta('Page not found | G.A. Okumu & Company Advocates', 'The page you requested could not be found.')
  return (
    <>
      <PageHeader eyebrow="Error 404" title="This page could not be found." lead="It may have moved during our website redesign." />
      <div className="wrap py-16 flex gap-4 flex-wrap"><Button to="/">Return home</Button><Button to="/practice-areas" variant="line">Practice areas</Button></div>
    </>
  )
}
