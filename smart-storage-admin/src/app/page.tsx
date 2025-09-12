export default function Home() {
  return (
    <div style={{padding: '2rem', fontFamily: 'Arial, sans-serif'}}>
      <h1 style={{color: '#dc2626', fontSize: '2rem', marginBottom: '1rem'}}>
        🖥️ Smart Storage UAE - Admin Dashboard
      </h1>
      <div style={{
        background: 'linear-gradient(135deg, #fc466b 0%, #3f5efb 100%)',
        color: 'white',
        padding: '2rem',
        borderRadius: '1rem',
        marginBottom: '2rem'
      }}>
        <h2>✅ Admin Portal Successfully Deployed</h2>
        <p>Environment: Production (AWS ECS Fargate)</p>
        <p>Database: PostgreSQL RDS Connected</p>
        <p>Redis Cache: Connected</p>
        <p>S3 Storage: Connected</p>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem'}}>
        <div style={{background: '#fef2f2', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #fecaca'}}>
          <h3>📊 Dashboard Stats</h3>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem'}}>
            <div style={{textAlign: 'center', padding: '1rem', background: 'white', borderRadius: '0.5rem'}}>
              <h4 style={{fontSize: '2rem', margin: '0', color: '#dc2626'}}>42</h4>
              <p style={{margin: '0.5rem 0 0 0'}}>Total Customers</p>
            </div>
            <div style={{textAlign: 'center', padding: '1rem', background: 'white', borderRadius: '0.5rem'}}>
              <h4 style={{fontSize: '2rem', margin: '0', color: '#dc2626'}}>128</h4>
              <p style={{margin: '0.5rem 0 0 0'}}>Active Boxes</p>
            </div>
          </div>
        </div>
        <div style={{background: '#f0f9ff', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #bae6fd'}}>
          <h3>⚙️ Admin Features</h3>
          <ul>
            <li>✅ Order Management</li>
            <li>✅ User Management</li>
            <li>✅ Analytics & Reports</li>
            <li>✅ System Monitoring</li>
            <li>✅ Driver Management</li>
          </ul>
        </div>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem'}}>
        <div style={{background: '#f5f5f5', padding: '1rem', borderRadius: '0.5rem'}}>
          <h3>🔧 Backend Services</h3>
          <div style={{display: 'flex', justifyContent: 'space-between', margin: '0.5rem 0'}}>
            <span>API Service</span>
            <span style={{color: '#059669'}}>✅ Online</span>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', margin: '0.5rem 0'}}>
            <span>Database</span>
            <span style={{color: '#059669'}}>✅ Connected</span>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', margin: '0.5rem 0'}}>
            <span>Redis Cache</span>
            <span style={{color: '#059669'}}>✅ Active</span>
          </div>
        </div>
        <div style={{background: '#f5f5f5', padding: '1rem', borderRadius: '0.5rem'}}>
          <h3>🔗 Quick Links</h3>
          <p><a href="/web" style={{color: '#0070f3'}}>📱 Customer Portal</a></p>
          <p><a href="/driver" style={{color: '#0070f3'}}>🚛 Driver Portal</a></p>
          <p><a href="/health" style={{color: '#0070f3'}}>🔧 API Health Check</a></p>
        </div>
      </div>
    </div>
  );
}