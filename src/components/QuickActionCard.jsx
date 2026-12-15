import '../stylesheets/QuickActionCard.css';

const actions = [
  {
    label: 'Add New Course',
    tone: 'blue',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="m10 8 6 4-6 4V8Z" />
      </svg>
    ),
  },
  {
    label: 'Schedule Tasks',
    tone: 'purple',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="5" width="16" height="16" rx="2" />
        <path d="M8 3v4m8-4v4M4 9h16M8 13h2m4 0h2m-8 4h2m4 0h2" />
      </svg>
    ),
  },
  {
    label: 'Manage Users',
    tone: 'green',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M3.5 19v-1.5A5.5 5.5 0 0 1 9 12a5.5 5.5 0 0 1 5.5 5.5V19h-11Zm12-6.5a4.5 4.5 0 0 1 5 4.5v2h-4" />
      </svg>
    ),
  },
  {
    label: 'View Reports',
    tone: 'orange',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 20h16" />
        <rect x="5" y="11" width="3.5" height="8" rx="1" />
        <rect x="10.25" y="7" width="3.5" height="12" rx="1" />
        <rect x="15.5" y="3" width="3.5" height="16" rx="1" />
      </svg>
    ),
  },
];

const QuickActionCard = () => (
  <section className="quick-action-card" aria-labelledby="quick-action-title">
    <header className="quick-action-header">
      <svg className="quick-action-bolt" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 2 5 13h5l-.5 9L19 10h-5l-.5-8Z" />
      </svg>
      <h2 id="quick-action-title">Quick Actions</h2>
    </header>

    <div className="quick-action-grid">
      {actions.map((action) => (
        <button
          className={`quick-action-button quick-action-${action.tone}`}
          key={action.label}
          type="button"
        >
          <span className="quick-action-icon">{action.icon}</span>
          <span>{action.label}</span>
        </button>
      ))}
    </div>
  </section>
);

export default QuickActionCard;
