// 朱色の落款「実験工房」
export default function Seal({ className = '' }) {
  return (
    <span className={`seal ${className}`} role="img" aria-label="落款 実験工房">
      実験<br />工房
    </span>
  )
}
