import { useState } from 'react'
import { KYOU, SITE } from '../content.js'

// 夜の街：[x, 上端y, 幅]
const BUILDINGS = [[10, 150, 70], [95, 105, 58], [168, 170, 80], [262, 85, 62], [338, 140, 74], [426, 115, 84]]

// 窓の位置を作り、灯る順番を決める（毎回同じ並びになるよう固定の乱数）
const WINDOWS = (() => {
  let seed = 7
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const cells = []
  BUILDINGS.forEach(([x, y, w]) => {
    for (let wy = y + 16; wy < 282; wy += 26) {
      for (let wx = x + 10; wx < x + w - 14; wx += 22) cells.push({ x: wx, y: wy, r: rnd() })
    }
  })
  const order = [...cells].sort((a, b) => a.r - b.r)
  order.forEach((c, i) => { c.rank = i })
  return cells
})()

// 作品二 今日の曲
export default function WorkKyou() {
  const [level, setLevel] = useState(0) // 0〜6：押したレイヤーの段階
  const litCount = (WINDOWS.length * level) / KYOU.layers.length

  return (
    <section className="sec work kyou" id="kyou" aria-labelledby="kyou-title">
      <p className="tiny reveal">
        <span className="num-label">作品 {KYOU.no}</span>　／　{KYOU.title}
      </p>
      <div className="work__layout">
        <h2 id="kyou-title" className="vtitle mincho reveal">{KYOU.title}</h2>
        <div className="work__media reveal">
          <svg className="town" viewBox="0 0 520 300" role="img"
            aria-label={`夜の街。灯っている窓は${KYOU.layers.length}段階中${level}段階`}>
            <g fill="#0a0f1e">
              {BUILDINGS.map(([x, y, w]) => <rect key={x} x={x} y={y} width={w} height={300 - y} />)}
            </g>
            <circle cx="462" cy="48" r="22" fill="#e6dfca" />
            <g>
              {WINDOWS.map((c) => (
                <rect key={`${c.x}-${c.y}`} className={`win${c.rank < litCount ? ' lit' : ''}`}
                  x={c.x} y={c.y} width="11" height="14" />
              ))}
            </g>
          </svg>
        </div>
        <div className="work__body reveal">
          <p className="work__copy mincho">{KYOU.copy[0]}<br />{KYOU.copy[1]}</p>
          <p className="work__text">{KYOU.text}</p>

          <div className="switch" role="group" aria-label="音のレイヤー">
            {KYOU.layers.map((name, i) => (
              <button key={name} type="button" className={i < level ? 'on' : ''}
                aria-pressed={i < level} onClick={() => setLevel(i + 1)}>
                {name}
              </button>
            ))}
          </div>

          {/* 「触ってみる」のリンク先は content.js の SITE.kyouUrl */}
          <a className="try" href={SITE.kyouUrl}>触ってみる</a>
        </div>
      </div>
    </section>
  )
}
