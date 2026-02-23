import './style.css';

export default function Home() {
  return (
    <>
      <div className="stats-container">
        
        <div className="stats-title">
          <div className="icon">📊</div>
          <h2>Statistics</h2>
        </div>

        <div className="stats-boxes">
          
          <div className="box">
            <h3>Profile</h3>
            <p>100% Completed</p>
          </div>

          <div className="box">
            <h3>Courses</h3>
            <p>1 Enrolled</p>
          </div>

          <div className="box">
            <h3>Classes</h3>
            <p>76 Joined</p>
          </div>

          <div className="box">
            <h3>Tests</h3>
            <p>6 Attempted</p>
          </div>

        </div>

      </div>
    </>
  );
}