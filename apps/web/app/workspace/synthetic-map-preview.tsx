'use client';

export function SyntheticMapPreview() {
  return (
    <figure className="report-map-preview">
      <figcaption>
        <span>
          <strong>Map preview</strong>
          <small>Illustrative only</small>
        </span>
        <span className="report-map-preview-badge">SYNTHETIC EXAMPLE</span>
      </figcaption>
      <svg
        className="report-map-art"
        viewBox="0 0 700 220"
        role="img"
        aria-label="Illustrative street map with fictional aggregated report patterns"
      >
        <rect width="700" height="220" fill="#edf2ec" />
        <path
          d="M-10 48 174 80 342 37 502 68 716 20M-20 180 160 142 334 178 497 131 720 169"
          className="report-map-road"
        />
        <path
          d="m88-12 28 245M235-10l-20 243M389-9l37 244M550-16l-5 250M-15 109l730-16"
          className="report-map-road report-map-road-small"
        />
        <path
          d="M37 34 147 58 276 25 360 50 349 111 218 129 87 112ZM396 78l120-26 123 15-12 72-113 28-111-25Z"
          className="report-map-block"
        />
        <ellipse cx="241" cy="91" rx="91" ry="46" className="report-map-cluster" />
        <ellipse
          cx="481"
          cy="121"
          rx="74"
          ry="39"
          className="report-map-cluster report-map-cluster-secondary"
        />
        <circle cx="202" cy="83" r="5" className="report-map-point" />
        <circle cx="231" cy="105" r="5" className="report-map-point" />
        <circle cx="269" cy="74" r="5" className="report-map-point" />
        <circle cx="465" cy="116" r="5" className="report-map-point" />
        <circle cx="499" cy="128" r="5" className="report-map-point" />
        <text x="23" y="24">
          FICTIONAL AREA
        </text>
        <text x="532" y="199">
          NOT TO SCALE
        </text>
      </svg>
      <div className="report-map-legend" aria-hidden="true">
        <span>
          <i className="report-map-legend-point" /> Example records
        </span>
        <span>
          <i className="report-map-legend-cluster" /> Illustrative concentration
        </span>
      </div>
      <p>No real incidents, Nairobi boundaries, live data, or GPS location are shown.</p>
    </figure>
  );
}
