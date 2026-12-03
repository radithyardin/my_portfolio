export default function NoiseOverlay() {
  return (
    <div
      className="fixed z-[5] pointer-events-none"
      style={{
        // Ukuran pas layar & tanpa animasi: dulu 200% layar dan bergerak tiap
        // 0.15 detik, sehingga browser harus repaint seluruh layar terus-menerus.
        inset: 0,
        opacity: 0.025,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,      }}
    />
  )
}
