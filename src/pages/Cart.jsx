import html from './cart-body.html?raw'
import HtmlPage from '../components/HtmlPage'

export default function Cart() {
  return (
    <HtmlPage
      html={html}
      bodyClass="bg-background text-on-background min-h-screen"
    />
  )
}
