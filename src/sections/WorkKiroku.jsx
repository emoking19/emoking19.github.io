import { KIROKU, SITE } from '../content.js'

// 月ごとの推移のイメージ図（実データではない）
const VALUES = [38, 52, 30, 61, 47, 72, 58, 84]
const W = 460
const H = 280
const BASE = 250 // 棒の足元のy
const STEP = 52
const BAR = 22
const X0 = 30

const bars = VALUES.map((v, i) => {
  const h = (v / 100) * 210
  return { x: X0 + i * STEP, y: BASE - h, h }
})
// 金の細線：棒の頭を結ぶ
const linePoints = bars.map((b) => `${b.x + BAR / 2},${b.y - 14}`).join(' ')

// 作品三 記録と集計の道具
export default function WorkKiroku() {
  return (
    <section className="sec work kiroku" id="kiroku" aria-labelledby="kiroku-title">
      <p className="tiny reveal">
        <span className="num-label">作品 {KIROKU.no}</span>　／　{KIROKU.fullTitle}
      </p>
      <div className="work__layout">
        <h2 id="kiroku-title" className="vtitle mincho reveal">{KIROKU.title}</h2>
        <div className="work__media reveal">
          <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="月ごとの推移を表す棒グラフのイメージ図">
            <line x1="14" y1={BASE} x2={W - 14} y2={BASE} stroke="#16233f" strokeWidth="1" />
            {bars.map((b) => (
              <rect key={b.x} x={b.x} y={b.y} width={BAR} height={b.h} fill="#16233f" />
            ))}
            <polyline points={linePoints} fill="none" stroke="#b08d3e" strokeWidth="1" />
            {bars.map((b) => (
              <circle key={b.x} cx={b.x + BAR / 2} cy={b.y - 14} r="2.5" fill="#b08d3e" />
            ))}
          </svg>
        </div>
        <div className="work__body reveal">
          <p className="work__copy mincho">{KIROKU.copy[0]}<br />{KIROKU.copy[1]}</p>
          <p className="work__text">{KIROKU.text}</p>
          {/* 「触ってみる」のリンク先は content.js の SITE.kirokuUrl（中身は public/tools/fx/index.html） */}
          <a className="try" href={SITE.kirokuUrl}>触ってみる</a>
        </div>
      </div>
    </section>
  )
}
