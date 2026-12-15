import '../stylesheets/RecentEnrollmentsCard.css';

const enrollments = [
  { student: 'Priya Sharma', initials: 'P', course: 'Docker & Kubernetes', date: 'Dec 2, 2026', status: 'Active' },
  { student: 'Rohit Kumar', initials: 'R', course: 'AWS DevOps Engineer', date: 'Dec 2, 2026', status: 'Active' },
  { student: 'Sneha Verma', initials: 'S', course: 'CI/CD with Jenkins', date: 'Dec 1, 2026', status: 'Active' },
  { student: 'Aman Singh', initials: 'A', course: 'Linux for DevOps', date: 'Dec 1, 2026', status: 'Active' },
];

const RecentEnrollmentsCard = () => (
  <section className="recent-enrollments-card" aria-labelledby="recent-enrollments-title">
    <header className="recent-enrollments-header">
      <h2 id="recent-enrollments-title">Recent Enrollments</h2>
      <span className="recent-enrollments-view-all">
        View All <span aria-hidden="true">→</span>
      </span>
    </header>

    <div className="recent-enrollments-table-wrapper">
      <table className="recent-enrollments-table">
        <thead>
          <tr>
            <th scope="col">Student</th>
            <th scope="col">Course</th>
            <th scope="col">Date</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {enrollments.map((enrollment) => (
            <tr key={enrollment.student}>
              <td>
                <div className="recent-enrollment-student">
                  <span className="recent-enrollment-avatar" aria-hidden="true">
                    {enrollment.initials}
                  </span>
                  <span>{enrollment.student}</span>
                </div>
              </td>
              <td>{enrollment.course}</td>
              <td>{enrollment.date}</td>
              <td>
                <span className="recent-enrollment-status">{enrollment.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

export default RecentEnrollmentsCard;
