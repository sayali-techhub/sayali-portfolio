import { useEffect, useRef } from 'react'
import { onStage, SCENES, type StageState } from '../engine/director'

const PHOTOS = ['/photo1.png', '/photo2.png', '/photo3.png'] as const

const SCENE_PHOTO_IDX: Record<string, number> = {
  hero: 0,    // Section 1 → photo1.png
  about: 1,   // Section 2 → photo2.png
  work: 2,    // Section 3 → photo3.png (sitting)
  journey: 0, // Section 4 → photo1.png
  skills: 0,  // Section 5 → photo1.png
  contact: 0, // Section 6 → photo1.png
}

/** Exact desktop width & max-height per scene so every pose is balanced and never clipped */
const SCENE_BOX: Record<string, { w: string; h: string }> = {
  hero: { w: '32vw', h: '76vh' },
  about: { w: '32vw', h: '76vh' },
  work: { w: '44vw', h: '72vh' },    // Wider box so sitting photo3.png matches the project cards
  journey: { w: '28vw', h: '68vh' }, // Fits cleanly inside the Journey section with full headroom
  skills: { w: '30vw', h: '72vh' },
  contact: { w: '33vw', h: '78vh' },
}

/** Fixed stage that switches seamlessly between your three borderless cutout photos. */
export default function Stage() {
  const wrap = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    PHOTOS.forEach((src) => {
      const pre = new Image()
      pre.src = src
    })

    const el = wrap.current
    const img = imgRef.current
    if (!el || !img) return

    const mouse = { x: 0, y: 0, sx: 0, sy: 0 }
    let currentSrc: string = PHOTOS[0]

    const mm = (e: PointerEvent) => {
      mouse.x = e.clientX / window.innerWidth - 0.5
      mouse.y = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', mm)

    const render = (s: StageState) => {
      mouse.sx += (mouse.x - mouse.sx) * 0.06
      mouse.sy += (mouse.y - mouse.sy) * 0.06

      const curId = SCENES[s.scene]?.id ?? 'hero'
      const xFrac = s.xA + (s.xB - s.xA) * s.t

      const px = xFrac * s.vw + mouse.sx * 14
      const py = mouse.sy * 4

      const nextIdx = SCENE_PHOTO_IDX[curId] ?? 0
      const nextSrc = PHOTOS[nextIdx]

      if (nextSrc !== currentSrc) {
        currentSrc = nextSrc
        img.src = nextSrc
      }

      const box = s.mobile
        ? { w: '68vw', h: '54vh' }
        : (SCENE_BOX[curId] ?? { w: '32vw', h: '75vh' })

      el.style.width = box.w
      el.style.maxHeight = box.h
      img.style.maxHeight = box.h

      el.style.opacity = s.mobile ? '0.4' : '1'
      el.style.transform = `translate3d(${px}px, ${py}px, 0) translateX(-50%)`
      el.style.transformOrigin = '50% 100%'
    }

    const off = onStage(render)
    return () => {
      off()
      window.removeEventListener('pointermove', mm)
    }
  }, [])

  return (
    <div className="stage" aria-hidden>
      <div
        className="stage-photo-wrap"
        ref={wrap}
        style={{
          width: '32vw',
          maxHeight: '76vh',
          transform: 'translate3d(70vw, 0, 0) translateX(-50%)',
          transformOrigin: '50% 100%',
        }}
      >
        <img
          ref={imgRef}
          src={PHOTOS[0]}
          alt=""
          className="stage-photo"
          style={{ maxHeight: '76vh' }}
        />
      </div>
    </div>
  )
}
