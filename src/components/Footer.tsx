import { footer, site } from '../content'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-bar">
        <p className="wordmark wordmark-footer">
          <span className="wordmark-mark" aria-hidden="true" />
          {site.name}
        </p>
        <p>{footer.blurb}</p>
        <p>
          <a href={`https://${site.domain}`}>{site.domain}</a>
          <span aria-hidden="true"> · </span>
          {footer.copyright}
        </p>
      </div>
    </footer>
  )
}
