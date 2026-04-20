import ServicePageClient from '../../../components/ServicePage'
import Navbar from '../../../components/Navbar'
export async function generateStaticParams() {
  return ['install-driver-nvidia','install-ulang-windows','ganti-thermal-paste','cleaning-laptop','troubleshooting-software'].map(slug=>({slug}))
}
export default function ServicePage() { return <><Navbar/><ServicePageClient/></> }
