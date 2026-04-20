import './globals.css'

export const metadata = {
  title: 'Rafael Sitompul — Full Stack Developer & Laptop Service',
  description: 'Portfolio Rafael Paulus Sitompul — Full Stack Developer, Mobile Developer, dan PC Technician di Pematang Siantar.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var d=document.documentElement,m=window.matchMedia('(prefers-color-scheme:dark)');d.setAttribute('data-theme',m.matches?'dark':'light');m.addEventListener('change',function(e){d.setAttribute('data-theme',e.matches?'dark':'light')});}catch(e){}})();`
        }}/>
      </head>
      <body>{children}</body>
    </html>
  )
}
