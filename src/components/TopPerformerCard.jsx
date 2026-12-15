import '../stylesheets/TopPerformerCard.css';

const performers = [
  {
    name: 'Rohan Kumar',
    score: '98%',
    medal: '🥇',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Priya Sharma',
    score: '95%',
    medal: '🥈',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'Aman Singh',
    score: '93%',
    medal: '🥉',
    photo: 'https://randomuser.me/api/portraits/men/75.jpg',
  },
];

const TopPerformerCard = () => (
  <section className="top-performer-card" aria-labelledby="top-performer-title">
    <h2 id="top-performer-title">
      <span aria-hidden="true">🏅</span>
      Top Performing Students
    </h2>

    <ol className="top-performer-list">
      {performers.map((performer) => (
        <li className="top-performer-row" key={performer.name}>
          <span className="top-performer-medal" aria-label={`${performer.score} score`}>
            {performer.medal}
          </span>
          <span className="top-performer-avatar">
            <span aria-hidden="true">{performer.name.charAt(0)}</span>
            <img
              src={performer.photo}
              alt=""
              loading="lazy"
              onError={(event) => {
                event.currentTarget.hidden = true;
              }}
            />
          </span>
          <span className="top-performer-name">{performer.name}</span>
          <strong className="top-performer-score">{performer.score}</strong>
        </li>
      ))}
    </ol>
  </section>
);

export default TopPerformerCard;
