export function AreaMapPanel() {
  return (
    <figure className="admin-area-map" aria-labelledby="admin-area-map-title">
      <figcaption>
        <span className="workspace-eyebrow">MAP LAYER</span>
        <span className="admin-map-status">No locations plotted</span>
      </figcaption>
      <div className="admin-area-map-canvas">
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M8 11.5 19 7l10 4 11-4v29.5L29 41l-10-4-11 4V11.5Z" />
          <path d="M19 7v30M29 11v30M13 17h2m-2 8h2m17-8h2m-2 8h2" />
        </svg>
        <strong id="admin-area-map-title">Area map not connected</strong>
        <p>
          Reports include broad-area text, not coordinates. Reviewed boundary data is needed before
          counts can be placed on a map.
        </p>
      </div>
      <p className="admin-area-map-footnote">
        Area counts remain available in the adjacent report summary.
      </p>
    </figure>
  );
}
