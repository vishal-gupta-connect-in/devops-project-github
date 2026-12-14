
import Card from '../../components/Card';
import QuickActionCard from '../../components/QuickActionCard';
import RecentEnrollmentsCard from '../../components/RecentEnrollmentsCard';
import StatsCard from '../../components/StatsCard';
import TopPerformerCard from '../../components/TopPerformerCard';
import TopCoursesCard from '../../components/TopCoursesCard';
import './AdminPage.css';





const cardValues = [
  {id : 1 , title:"Total Students" , value:"12,580" , icon:"🎓" , color:"#e0f2fe" },
  {id : 2,title:"Total Courses", value:"48" , icon:"📚" , color:"#dcfce7"},
  { id : 3,title:"Active Learners", value:"2,340" , icon:"👥" , color:"#f3e8ff"},
 { id : 4,title:"Top Performer", value:"Rohan Kumar" , icon:"🏆" , color:"#ffedd5"}
]

const AdminPage = () => {
  return (
    <div className="admin">
      <aside className="sidebar">

        <div className="sidebar-menu">
          <h2>🚀 DevOps</h2>

          <ul>
            <li className='active'>Dashboard</li>
            <li>Courses</li>
            <li>Students</li>
            <li>Quizzes & Tasks</li>
          </ul>
        </div>

        <div className="sidebar-bottom">
          <p>Logout </p>
          <p>⚙️</p>
        </div>

      </aside>
      <main className="main-content">

        <nav className="navbar">
          <p>Search Bar Component</p>
          <p>Avatar | Admin</p>
        </nav>

        <section className="dashboard-content">
            <div className='dash'>
                <div className='dash-left'>
                    <h1>Dashboard</h1>
                    <p>Welcome back, Admin!</p>
                </div>
               <div className='dash-right'>
                <span>📆</span>
                <p>Last 30 Days</p>
                </div> 

            </div>
          
        </section>
        
        <div className="cards-grid">
          {cardValues.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              value={item.value}
              icon={item.icon}
              color={item.color}
            />
          ))}
        </div>
        <div className='mid-card'>
          <StatsCard/>
          <TopCoursesCard/>
        </div>
        <div className="dashboard-bottom-grid">
          <RecentEnrollmentsCard />
          <TopPerformerCard />
          <QuickActionCard />
        </div>


      </main>

    </div>
  );
};

export default AdminPage;
