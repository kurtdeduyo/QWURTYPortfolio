const assetBase = `${import.meta.env.BASE_URL}assets/`

const props = [
  { name: "usb-cable", width: 1200, height: 647 },
  { name: "headphones", width: 476, height: 680 },
  { name: "mug", width: 652, height: 532 },
  { name: "pencil", width: 840, height: 629 },
] as const

export default function DeskScene({ view }: { view: "home" | "contact" }) {
  const loading = view === "contact" ? "lazy" : "eager"

  return (
    <div aria-hidden="true" className={`desk-scene desk-scene--${view}`}>
      <div className="desk-scene-mat">
        <img
          alt=""
          src={`${assetBase}cutting-mat.svg`}
          width={1920}
          height={1111}
          loading={loading}
        />
      </div>
      {props.map(({ name, width, height }) => (
        <img
          key={name}
          alt=""
          className={`desk-prop desk-prop--${name}`}
          src={`${assetBase}desk/${name}.webp`}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          draggable={false}
        />
      ))}
    </div>
  )
}
