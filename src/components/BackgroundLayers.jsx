export default function BackgroundLayers() {
  return (
    <div aria-hidden="true">
      <div className="pointer-events-none absolute inset-0 z-0 bg-grid-lines" />
      <div className="pointer-events-none absolute inset-0 z-0 orange-radial-glow" />
      <div className="pointer-events-none absolute inset-0 z-0 starry-dust" />
      <div className="pointer-events-none absolute inset-0 z-0 first-screen-vignette" />
    </div>
  );
}
