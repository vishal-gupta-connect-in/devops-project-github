import '../stylesheets/TopCoursesCard.css';

const courses = [
  {
    name: 'Docker & Kubernetes Mastery',
    students: '3,200 students',
    logo: 'docker',
    logoSrc: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Docker_%28container_engine%29_logo_%28cropped%29.png/250px-Docker_%28container_engine%29_logo_%28cropped%29.png',
  },
  {
    name: 'AWS DevOps Engineer Guide',
    students: '2,850 students',
    logo: 'aws',
    logoSrc: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/250px-Amazon_Web_Services_Logo.svg.png',
  },
  {
    name: 'CI/CD with Jenkins',
    students: '2,120 students',
    logo: 'jenkins',
    logoSrc: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Jenkins_logo.png/250px-Jenkins_logo.png',
  },
  {
    name: 'Linux for DevOps',
    students: '1,980 students',
    logo: 'linux',
    logoSrc: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Linux_mascot_tux.png/250px-Linux_mascot_tux.png',
  },
  {
    name: 'Terraform Fundamentals',
    students: '1,750 students',
    logo: 'terraform',
    logoSrc: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Terraform-logo.png/250px-Terraform-logo.png',
  },
];

const TopCoursesCard = () => (
  <section className="top-courses-card" aria-labelledby="top-courses-title">
    <header className="top-courses-header">
      <div className="top-courses-heading">
        <svg
          className="top-courses-crown"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="m3 7 4.2 3.2L12 3l4.8 7.2L21 7l-2 12H5L3 7Zm3.1 14h11.8v1H6.1v-1Z" />
        </svg>
        <h2 id="top-courses-title">Top Courses</h2>
      </div>
      <span className="top-courses-view-all">
        View All
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4 10h11m-5-5 5 5-5 5" />
        </svg>
      </span>
    </header>

    <ol className="top-courses-list">
      {courses.map((course, index) => (
        <li className="top-course" key={course.logo}>
          <span className="top-course-rank">{index + 1}</span>
          <span className={`top-course-logo top-course-logo-${course.logo}`}>
            <img src={course.logoSrc} alt="" loading="lazy" />
          </span>
          <svg
            className="top-course-chevron"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <path d="m6 3 5 5-5 5" />
          </svg>
          <div className="top-course-details">
            <h3>{course.name}</h3>
            <p>{course.students}</p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default TopCoursesCard;