/* eslint-disable @next/next/no-img-element */
export default function PaintPhoto({ src, nom }: { src: string; nom: string }) {
  return (
    <figure className="paint-frame">
      <i className="tape tape-a" />
      <i className="tape tape-b" />
      <div className="paint-picture">
        <div className="sketch">
          <img src={src} alt={`Portrait of ${nom}`} />
          <img src={src} alt="" className="sketch-light" />
        </div>
        <svg viewBox="0 0 300 375" aria-hidden="true">
          <mask id="coups" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="375">
            <path pathLength="1" d="M-30 30 L330 10 L-30 110 L330 95 L-30 190 L330 180 L-30 275 L330 260 L-30 355 L330 345 L-30 400" />
          </mask>
          <image href={src} width="300" height="375" preserveAspectRatio="xMidYMid slice" mask="url(#coups)" />
        </svg>
      </div>
      <figcaption>{nom}</figcaption>
    </figure>
  );
}
