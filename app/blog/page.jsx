import BlogPageClient from '../../components/BlogPage'
import Navbar from '../../components/Navbar'
export const metadata = { title:'Blog & Artikel — Rafael Sitompul', description:'Tutorial development dan hardware dari Pematang Siantar.' }
export default function BlogPage() {
  return <><Navbar/><BlogPageClient/></>
}
