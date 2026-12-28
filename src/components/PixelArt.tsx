const layers = [
  ['portable-computer-tone-0.svg', 0, 0],
  ['portable-computer-tone-35.svg', 8.1, 10.8],
  ['portable-computer-tone-65.svg', 8.1, 52.65],
  ['portable-computer-tone-75.svg', 29.7, 18.9],
  ['portable-computer-tone-150.svg', 29.7, 68.85],
  ['portable-computer-tone-160.svg', 72.9, 2.7],
  ['portable-computer-tone-180.svg', 5.4, 51.3],
  ['portable-computer-tone-205.svg', 1.35, 70.2],
  ['portable-computer-tone-225.svg', 74.25, 2.7],
  ['portable-computer-tone-240.svg', 2.7, 49.95],
  ['portable-computer-tone-245.svg', 1.35, 1.35],
] as const;

export function PortableComputer() {
  return (
    <div
      className="portable-computer theme-sensitive"
      role="img"
      aria-label="Pixel illustration of a vintage portable computer"
    >
      {layers.map(([file, left, top]) => (
        <img key={file} src={`/assets/${file}`} alt="" style={{ left, top }} />
      ))}
    </div>
  );
}

export function FloatingLetter() {
  return (
    <div className="letter-art" aria-hidden="true">
      <div className="letter-float">
        <img className="theme-sensitive" src="/assets/letter.svg" alt="" width="548" height="276" />
      </div>
      <div className="letter-shadow">
        <img
          className="theme-sensitive"
          src="/assets/letter-shadow.svg"
          alt=""
          width="543.9"
          height="73.5"
        />
      </div>
    </div>
  );
}
