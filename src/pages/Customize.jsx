import html from './customize-body.html?raw'
import HtmlPage from '../components/HtmlPage'

export default function Customize() {
  return (
    <HtmlPage
      html={html}
      bodyClass="bg-background text-on-background font-body-md"
    />
  )
}
