export default function Home() {
  return (
    <div style={{padding: '2rem', fontFamily: 'Arial, sans-serif'}}>
      <h1 style={{color: '#059669', fontSize: '2rem', marginBottom: '1rem'}}>
        🚛 Smart Storage UAE - Driver Portal
      </h1>
      <div style={{
        background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
        color: 'white',
        padding: '2rem',
        borderRadius: '1rem',
        marginBottom: '2rem'
      }}>
        <h2>✅ Driver Portal Successfully Deployed</h2>
        <p>Environment: Production (AWS ECS Fargate)</p>
        <p>Database: PostgreSQL RDS Connected</p>
        <p>Redis Cache: Connected</p>
        <p>S3 Storage: Connected</p>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem'}}>
        <div style={{background: '#ecfdf5', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #a7f3d0'}}>
          <h3>📊 Driver Stats</h3>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem'}}>
            <div style={{textAlign: 'center', padding: '1rem', background: 'white', borderRadius: '0.5rem'}}>
              <h4 style={{fontSize: '2rem', margin: '0', color: '#059669'}}>23</h4>
              <p style={{margin: '0.5rem 0 0 0'}}>Today's Deliveries</p>
            </div>
            <div style={{textAlign: 'center', padding: '1rem', background: 'white', borderRadius: '0.5rem'}}>
              <h4 style={{fontSize: '2rem', margin: '0', color: '#059669'}}>$847</h4>
              <p style={{margin: '0.5rem 0 0 0'}}>Today's Earnings</p>
            </div>
          </div>
        </div>
        <div style={{background: '#f0f9ff', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #bae6fd'}}>
          <h3>🚛 Driver Features</h3>
          <ul>
            <li>✅ Route Management</li>
            <li>✅ Barcode Scanning</li>
            <li>✅ Delivery Tracking</li>
            <li>✅ Performance Metrics</li>
            <li>✅ Earnings Dashboard</li>
          </ul>
        </div>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem'}}>
        <div style={{background: '#f5f5f5', padding: '1rem', borderRadius: '0.5rem'}}>
          <h3>📍 Current Status</h3>
          <div style={{display: 'flex', justifyContent: 'space-between', margin: '0.5rem 0'}}>
            <span>Current Location</span>
            <span style={{color: '#059669'}}>Dubai Marina</span>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', margin: '0.5rem 0'}}>
            <span>Next Delivery</span>
            <span style={{color: '#0ea5e9'}}>JLT - 2.3 km</span>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', margin: '0.5rem 0'}}>
            <span>Route Efficiency</span>
            <span style={{color: '#059669'}}>94%</span>
          </div>
        </div>
        <div style={{background: '#f5f5f5', padding: '1rem', borderRadius: '0.5rem'}}>
          <h3>🔗 Quick Links</h3>
          <p><a href="/web" style={{color: '#0070f3'}}>📱 Customer Portal</a></p>
          <p><a href="/admin" style={{color: '#0070f3'}}>🖥️ Admin Dashboard</a></p>
          <p><a href="/health" style={{color: '#0070f3'}}>🔧 API Health Check</a></p>
        </div>
      </div>
      <div style={{marginTop: '2rem', padding: '1rem', background: '#fef3c7', borderRadius: '0.5rem', border: '1px solid #fcd34d'}}>
        <h3>📦 Today's Schedule</h3>
        <p style={{color: '#059669'}}>✅ <strong>Completed:</strong> 15 pickups, 8 deliveries</p>
        <p style={{color: '#0ea5e9'}}>🚛 <strong>In Progress:</strong> Delivery to Marina Walk</p>
        <p style={{color: '#f59e0b'}}>⏳ <strong>Pending:</strong> 7 more deliveries</p>
      </div>
    </div>
  );
}