import ArticlePageClient from '../../../components/ArticlePage'
import Navbar from '../../../components/Navbar'
import { posts } from '../../../data/posts'
export async function generateStaticParams() { return posts.map(p=>({slug:p.slug})) }
export async function generateMetadata({params}) {
  const {slug} = await params
  const post = posts.find(p=>p.slug===slug)
  return { title: post ? post.title+' — Rafael Sitompul' : 'Artikel', description: post?.excerpt||'' }
}
export default function ArticlePage() { return <><Navbar/><ArticlePageClient/></> }
