export default function Wordmark({ onClick, ...props }) {
  return (
    <a href="#top" className="wordmark" onClick={onClick} {...props}>
      FORM <span className="wordmark-amp">&amp;</span> FRAME<sup>®</sup><span className="sr-only">, back to top</span>
    </a>
  )
}
