const layers = [
  ['7ee5005fe9fa9a79.svg', 0, 0], ['98d6eac423080cac.svg', 8.1, 10.8],
  ['f36391db39b56a6a.svg', 8.1, 52.65], ['3076f1d900c571f2.svg', 29.7, 18.9],
  ['db5848c146917768.svg', 29.7, 68.85], ['c5ca84db9c01ff7d.svg', 72.9, 2.7],
  ['5e6c8b4fa54742cb.svg', 5.4, 51.3], ['742e1a728d0728b7.svg', 1.35, 70.2],
  ['c37695883c60688b.svg', 74.25, 2.7], ['b69688cebf6df9b2.svg', 2.7, 49.95],
  ['87dcc33667ad2172.svg', 1.35, 1.35],
] as const;

export function PortableComputer() {
  return <div className="portable-computer theme-sensitive" role="img" aria-label="Pixel illustration of a vintage portable computer">
    {layers.map(([file, left, top]) => <img key={file} src={`/assets/${file}`} alt="" style={{ left, top }} />)}
  </div>;
}

export function FloatingLetter() {
  return <div className="letter-art" aria-hidden="true">
    <div className="letter-float"><img className="theme-sensitive" src="/assets/ac9a25563f8e078b.svg" alt="" width="548" height="276" /></div>
    <div className="letter-shadow"><img className="theme-sensitive" src="/assets/1f545f15413b23b3.svg" alt="" width="543.9" height="73.5" /></div>
  </div>;
}
