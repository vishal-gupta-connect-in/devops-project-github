import '../stylesheets/StatsCard.css';

const chartPoints = {
  newStudents: [
    [52, 132], [126, 111], [200, 91], [274, 82], [350, 83],
    [426, 76], [500, 76], [578, 49], [668, 16],
  ],
  returningStudents: [
    [52, 151], [126, 134], [200, 116], [274, 103], [350, 104],
    [426, 98], [500, 97], [578, 70], [668, 48],
  ],
};

const toPath = (points) => points
  .map(([x, y], index) => `${index === 0 ? 'M' : 'L'} ${x} ${y}`)
  .join(' ');

const StatsCard = () => (
  <section className="stats-card" aria-labelledby="enrollment-title">
    <header className="stats-card-header">
      <div className="stats-card-title">
        <svg
          className="stats-card-icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M3 13h5v8H3zM10 8h5v13h-5zM17 3h5v18h-5z" />
        </svg>
        <h2 id="enrollment-title">Enrollment Overview</h2>
      </div>

      <div className="stats-card-legend" aria-label="Chart legend">
        <span className="stats-legend-item">
          <span className="stats-legend-dot new-students-dot" />
          New Students
        </span>
        <span className="stats-legend-item">
          <span className="stats-legend-dot returning-students-dot" />
          Returning Students
        </span>
      </div>
    </header>

    <svg
      className="stats-chart"
      viewBox="0 0 720 220"
      role="img"
      aria-label="Enrollment trend from November 1 to November 30. New students rise to about 3.8 thousand and returning students to about 3.1 thousand."
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="returning-students-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#9560ff" stopOpacity=".2" />
          <stop offset="100%" stopColor="#9560ff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {[20, 58, 96, 134, 172].map((y) => (
        <line
          className="stats-chart-gridline"
          key={`horizontal-${y}`}
          x1="52"
          x2="690"
          y1={y}
          y2={y}
        />
      ))}
      {[52, 200, 350, 500, 668].map((x) => (
        <line
          className="stats-chart-gridline stats-chart-gridline-vertical"
          key={`vertical-${x}`}
          x1={x}
          x2={x}
          y1="20"
          y2="172"
        />
      ))}

      <path
        className="stats-chart-area"
        d={`${toPath(chartPoints.returningStudents)} L 668 172 L 52 172 Z`}
      />
      <path
        className="stats-chart-line new-students-line"
        d={toPath(chartPoints.newStudents)}
      />
      <path
        className="stats-chart-line returning-students-line"
        d={toPath(chartPoints.returningStudents)}
      />

      {chartPoints.newStudents.map(([cx, cy]) => (
        <circle className="stats-chart-point new-students-point" cx={cx} cy={cy} r="3.5" key={`new-${cx}`} />
      ))}
      {chartPoints.returningStudents.map(([cx, cy]) => (
        <circle className="stats-chart-point returning-students-point" cx={cx} cy={cy} r="3.5" key={`returning-${cx}`} />
      ))}

      {[
        ['4K', 24],
        ['3K', 62],
        ['2K', 100],
        ['1K', 138],
        ['0', 176],
      ].map(([label, y]) => (
        <text className="stats-chart-y-label" x="0" y={y} key={label}>
          {label}
        </text>
      ))}

      {[
        ['Nov 1', 52],
        ['Nov 7', 200],
        ['Nov 14', 350],
        ['Nov 21', 500],
        ['Nov 30', 668],
      ].map(([label, x]) => (
        <text
          className="stats-chart-x-label"
          x={x}
          y="204"
          textAnchor="middle"
          key={label}
        >
          {label}
        </text>
      ))}
    </svg>
  </section>
);

export default StatsCard;