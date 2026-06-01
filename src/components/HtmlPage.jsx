import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const NAV_ROUTES = {
  'Shop': '/',
  'Customize': '/customize',
  'Customization Portal': '/customize',
  'Cart': '/cart',
  'Checkout': '/checkout',
  'Proceed to Checkout': '/checkout',
  'Secure Checkout': '/checkout',
}

export default function HtmlPage({ html, bodyClass = '' }) {
  const ref = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!ref.current) return

    // Re-execute inline scripts (dangerouslySetInnerHTML does not run scripts)
    ref.current.querySelectorAll('script').forEach(old => {
      const s = document.createElement('script')
      s.textContent = old.textContent
      old.replaceWith(s)
    })

    // Wire nav links to React Router
    ref.current.querySelectorAll('a').forEach(a => {
      const text = a.textContent.trim()
      const path = NAV_ROUTES[text]
      if (path) {
        a.onclick = (e) => { e.preventDefault(); navigate(path) }
        a.style.cursor = 'pointer'
      }
    })
  }, [html, navigate])

  return (
    <div
      ref={ref}
      className={bodyClass}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
