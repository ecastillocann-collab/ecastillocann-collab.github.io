/** A single Power BI report page rendered in a DashboardViewer + Lightbox. */
export interface DashboardView {
  id: string
  tab: string
  title: string
  src: string
  width: number
  height: number
  alt: string
  caption: string
}
