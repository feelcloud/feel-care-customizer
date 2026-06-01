import html from './home-body.html?raw'
import HtmlPage from '../components/HtmlPage'

export default function Home() {
  return (
    <HtmlPage
      html={html}
      bodyClass="bg-background text-on-background font-body-md overflow-x-hidden"
    />
  )
}
