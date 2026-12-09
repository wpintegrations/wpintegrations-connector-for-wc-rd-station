// One plain line pointing at a Pro feature where it would help. Text and a
// link only: nothing here is locked or disabled (WordPress.org guideline 5).
export default function ProHint({ url, spot, children }) {
  if (!url) {
    return null
  }
  const href = `${url}?utm_source=plugin&utm_medium=pro-hint&utm_campaign=wc-rd-station-free&utm_content=${spot}`
  return (
    <p className="wpi-pro-hint">
      <span className="wpi-pro-hint__badge">PRO</span>
      <span className="wpi-pro-hint__text">{children}</span>
      <a className="wpi-pro-hint__link" href={href} target="_blank" rel="noreferrer">
        Learn about Pro →
      </a>
    </p>
  )
}
