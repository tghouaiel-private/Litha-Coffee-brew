import type { ComponentInterface } from '@stencil/core'
import { Component, Host, h, Prop } from '@stencil/core'

export type CoffeeLoaderSize = 'small' | 'standard' | 'large'
export type CoffeeLoaderPhase = 'brewing' | 'ready'
export type CoffeeLoaderMotion = 'full' | 'reduced'

/** Distance (in SVG units) the coffee rises from an empty to a full glass. */
const COFFEE_TRAVEL = 76

let instanceCount = 0

/**
 * The `<litha-coffee-loader>` element displays a Litha espresso machine
 * brewing into a glass. The gauge and the coffee level follow `progress`;
 * without a `progress` value the loader is indeterminate. When `phase` is
 * `ready`, the glass is full and steaming.
 */
@Component({
  tag: 'litha-coffee-loader',
  styleUrl: 'coffee-loader.css',
  shadow: true,
})
export class CoffeeLoader implements ComponentInterface {
  /**
   * The loader's size: `small` is 48px wide, `standard` 120px and `large`
   * 320px. The height keeps the 320 × 360 ratio.
   */
  @Prop() public readonly size?: CoffeeLoaderSize = 'standard'

  /**
   * The brewing progress, from 0 to 100. Leave it unset for an indeterminate
   * loader.
   */
  @Prop() public readonly progress?: number

  /**
   * `brewing` while loading, `ready` once done (full glass, steam and check
   * mark).
   */
  @Prop() public readonly phase?: CoffeeLoaderPhase = 'brewing'

  /**
   * Shows activity without a known progress: the gauge needle swings. Implied
   * when `progress` is unset.
   */
  @Prop() public readonly indeterminate?: boolean = false

  /**
   * `reduced` turns off every animation. Animations are also turned off when
   * the user prefers reduced motion.
   */
  @Prop() public readonly motion?: CoffeeLoaderMotion = 'full'

  /**
   * The accessible name of the loader.
   */
  @Prop() public readonly label?: string = 'Préparation du café'

  readonly #clipId = `litha-coffee-loader-glass-${++instanceCount}`

  get #computedSize(): CoffeeLoaderSize {
    switch (this.size) {
      case 'small':
      case 'large': {
        return this.size
      }
      default: {
        return 'standard'
      }
    }
  }

  get #ready(): boolean {
    return this.phase === 'ready'
  }

  get #animated(): boolean {
    return this.motion !== 'reduced'
  }

  /** The progress as a fraction from 0 to 1, or undefined when unknown. */
  get #fraction(): number | undefined {
    const value = Number(this.progress)
    if (this.progress == null || !Number.isFinite(value)) {
      return undefined
    }
    return Math.max(0, Math.min(value, 100)) / 100
  }

  public render() {
    const ready = this.#ready
    const animated = this.#animated
    const fraction = this.#fraction
    const indeterminate =
      !ready && (Boolean(this.indeterminate) || fraction === undefined)
    const p = ready ? 1 : (fraction ?? 0)
    const percent = Math.round(p * 100)
    const angle = indeterminate ? -10 : -120 + 240 * p
    const flowing = !ready && animated
    const clip = this.#clipId

    return (
      <Host
        role="progressbar"
        aria-label={this.label || 'Préparation du café'}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={indeterminate ? undefined : String(percent)}
        aria-valuetext={
          ready
            ? 'Café prêt'
            : indeterminate
              ? 'Préparation en cours'
              : `${percent} %`
        }
      >
        <div
          class="loader"
          data-size={this.#computedSize}
          data-phase={ready ? 'ready' : 'brewing'}
          data-motion={animated ? 'full' : 'reduced'}
          data-indeterminate={indeterminate ? 'true' : 'false'}
        >
          <svg viewBox="0 0 320 360" aria-hidden="true">
            <defs>
              <clipPath id={clip}>
                <path d="M127 199 L132.6 268.5 Q133.3 274 138.5 274 L181.5 274 Q186.7 274 187.4 268.5 L193 199 Z" />
              </clipPath>
            </defs>

            {/* Shadow and feet */}
            <ellipse
              cx="160"
              cy="338"
              rx="126"
              ry="9"
              fill="#292B26"
              opacity="0.1"
            />
            <rect x="74" y="312" width="40" height="20" rx="8" fill="#292B26" />
            <rect
              x="206"
              y="312"
              width="40"
              height="20"
              rx="8"
              fill="#292B26"
            />

            {/* Cups warming on top */}
            <rect x="108" y="2" width="26" height="19" rx="7" fill="#F8F5ED" />
            <rect x="113" y="18" width="16" height="5" rx="2" fill="#E9DDC7" />
            <rect x="140" y="2" width="26" height="19" rx="7" fill="#F8F5ED" />
            <rect x="145" y="18" width="16" height="5" rx="2" fill="#E9DDC7" />
            <rect x="76" y="22" width="168" height="14" rx="7" fill="#B69A72" />

            {/* Body */}
            <rect
              x="40"
              y="32"
              width="240"
              height="290"
              rx="46"
              fill="#244C38"
            />
            <rect
              x="70"
              y="44"
              width="180"
              height="3"
              rx="1.5"
              fill="#F8F5ED"
              opacity="0.14"
            />

            {/* Pressure gauge */}
            <circle cx="112" cy="86" r="31" fill="#1B3A2B" />
            <circle cx="112" cy="86" r="25.5" fill="#F8F5ED" />
            <path
              d="M95.5 95.5 A19 19 0 1 1 128.5 95.5"
              fill="none"
              stroke="#E9DDC7"
              stroke-width="3.5"
              stroke-linecap="round"
            />
            <path
              class="anim tween arc"
              d="M95.5 95.5 A19 19 0 1 1 128.5 95.5"
              pathLength={100}
              fill="none"
              stroke="#244C38"
              stroke-width="3.5"
              stroke-linecap="round"
              style={{
                strokeDasharray: `${(indeterminate ? 0 : p * 100).toFixed(2)} 100`,
              }}
            />
            <g transform="translate(112 86)">
              <g
                class="anim tween needle"
                style={{ transform: `rotate(${angle.toFixed(1)}deg)` }}
              >
                <path
                  d="M0 4 L0 -15"
                  stroke="#68432F"
                  stroke-width="2.6"
                  stroke-linecap="round"
                />
              </g>
              <circle r="3.6" fill="#292B26" />
            </g>

            {/* Brand */}
            <text class="brand brand-name" x="204" y="85" text-anchor="middle">
              LITHA
            </text>
            <text
              class="brand brand-tagline"
              x="204"
              y="100"
              text-anchor="middle"
            >
              ESPRESSO
            </text>
            <circle
              class="anim led"
              cx="248"
              cy="60"
              r="4.5"
              fill={ready ? '#F8F5ED' : '#B69A72'}
            />

            {/* Steam wand */}
            <path
              d="M262 132 C 274 150 274 190 264 212"
              fill="none"
              stroke="#1B3A2B"
              stroke-width="7"
              stroke-linecap="round"
            />
            <path
              d="M262 132 C 274 150 274 190 264 212"
              fill="none"
              stroke="#B69A72"
              stroke-width="3"
              stroke-linecap="round"
              opacity="0.55"
            />

            {/* Brew recess, group head and portafilter */}
            <rect
              x="72"
              y="126"
              width="176"
              height="174"
              rx="28"
              fill="#1B3A2B"
            />
            <rect
              x="118"
              y="122"
              width="84"
              height="22"
              rx="8"
              fill="#292B26"
            />
            <rect
              x="126"
              y="141"
              width="68"
              height="15"
              rx="7.5"
              fill="#3B3E37"
            />
            <rect
              x="190"
              y="144.5"
              width="68"
              height="9"
              rx="4.5"
              fill="#B69A72"
            />
            <rect
              x="151"
              y="153"
              width="7"
              height="11"
              rx="2.5"
              fill="#3B3E37"
            />
            <rect
              x="162"
              y="153"
              width="7"
              height="11"
              rx="2.5"
              fill="#3B3E37"
            />

            {/* Coffee streams */}
            {!ready && [
              <rect
                x="153.2"
                y="163"
                width="2.6"
                height="112"
                rx="1.3"
                fill="#68432F"
              />,
              <rect
                x="164.2"
                y="163"
                width="2.6"
                height="112"
                rx="1.3"
                fill="#68432F"
              />,
            ]}
            {flowing &&
              [
                [153.5, '0s'],
                [153.5, '-.36s'],
                [164.5, '-.18s'],
                [164.5, '-.54s'],
              ].map(([x, delay]) => (
                <rect
                  class="anim flow"
                  x={String(x)}
                  y="160"
                  width="2"
                  height="9"
                  rx="1"
                  fill="#B08463"
                  style={{ animationDelay: String(delay) }}
                />
              ))}

            {/* Drip tray */}
            <rect
              x="92"
              y="276"
              width="136"
              height="13"
              rx="6.5"
              fill="#292B26"
            />
            <rect
              x="104"
              y="281"
              width="10"
              height="3"
              rx="1.5"
              fill="#4A4D45"
            />
            <rect
              x="122"
              y="281"
              width="10"
              height="3"
              rx="1.5"
              fill="#4A4D45"
            />
            <rect
              x="188"
              y="281"
              width="10"
              height="3"
              rx="1.5"
              fill="#4A4D45"
            />
            <rect
              x="206"
              y="281"
              width="10"
              height="3"
              rx="1.5"
              fill="#4A4D45"
            />

            {/* Glass and coffee */}
            <path
              d="M124 195 L130 270 Q131 277 138 277 L182 277 Q189 277 190 270 L196 195 Z"
              fill="#F8F5ED"
              opacity="0.14"
            />
            <g clip-path={`url(#${clip})`}>
              <g
                class="anim tween coffee"
                style={{
                  transform: `translateY(${((1 - p) * COFFEE_TRAVEL).toFixed(2)}px)`,
                }}
              >
                <rect x="120" y="203" width="80" height="80" fill="#68432F" />
                <rect x="120" y="248" width="80" height="35" fill="#5A3928" />
                <rect x="120" y="201" width="80" height="7" fill="#C7A77C" />
                <rect
                  x="120"
                  y="207"
                  width="80"
                  height="2"
                  fill="#8A5E42"
                  opacity="0.7"
                />
                {flowing && (
                  <ellipse
                    class="anim ripple"
                    cx="160"
                    cy="202"
                    rx="10"
                    ry="2.2"
                    fill="#E9DDC7"
                  />
                )}
              </g>
            </g>
            <path
              d="M124 195 L130 270 Q131 277 138 277 L182 277 Q189 277 190 270 L196 195"
              fill="none"
              stroke="#F8F5ED"
              stroke-width="2.5"
              stroke-linejoin="round"
              opacity="0.85"
            />
            <line
              x1="122.5"
              y1="195"
              x2="197.5"
              y2="195"
              stroke="#F8F5ED"
              stroke-width="2.5"
              stroke-linecap="round"
              opacity="0.9"
            />
            <rect
              x="134"
              y="269"
              width="52"
              height="5"
              rx="2.5"
              fill="#F8F5ED"
              opacity="0.3"
            />
            <path
              d="M134 206 L137.6 256"
              stroke="#F8F5ED"
              stroke-width="3"
              stroke-linecap="round"
              opacity="0.32"
            />

            {/* Ready: steam, last drop and check mark */}
            {ready && [
              <path
                class="anim steam steam-a"
                d="M147 190 c-5 -7 5 -12 0 -19 c-5 -7 5 -12 0 -19"
                fill="none"
                stroke="#F8F5ED"
                stroke-width="3"
                stroke-linecap="round"
              />,
              <path
                class="anim steam steam-b"
                d="M160 186 c-5 -7 5 -12 0 -19 c-5 -7 5 -12 0 -19"
                fill="none"
                stroke="#F8F5ED"
                stroke-width="3"
                stroke-linecap="round"
              />,
              <path
                class="anim steam steam-c"
                d="M173 190 c-5 -7 5 -12 0 -19 c-5 -7 5 -12 0 -19"
                fill="none"
                stroke="#F8F5ED"
                stroke-width="3"
                stroke-linecap="round"
              />,
              <circle
                class="anim drop"
                cx="165.5"
                cy="167"
                r="2.4"
                fill="#68432F"
              />,
              <g transform="translate(198 214)">
                <g class="anim pop">
                  <circle
                    r="12"
                    fill="#244C38"
                    stroke="#F8F5ED"
                    stroke-width="2.5"
                  />
                  <path
                    d="M-4.8 0.4 L-1.4 3.8 L5 -3.2"
                    fill="none"
                    stroke="#F8F5ED"
                    stroke-width="2.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </g>
              </g>,
            ]}
          </svg>
        </div>
      </Host>
    )
  }
}
