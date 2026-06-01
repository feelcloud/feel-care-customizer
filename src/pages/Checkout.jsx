import html from './checkout-body.html?raw'
import HtmlPage from '../components/HtmlPage'

export default function Checkout() {
  return (
    <HtmlPage
      html={html}
      bodyClass="font-body-md text-body-md"
    />
  )
}
