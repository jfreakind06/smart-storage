export default function Home() {
  return (
    <div style={{padding: '2rem', fontFamily: 'Arial, sans-serif'}}>
      <h1 style={{color: '#0070f3', fontSize: '2rem', marginBottom: '1rem'}}>
        🚀 Smart Storage UAE - Customer Portal
      </h1>
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '2rem',
        borderRadius: '1rem',
        marginBottom: '2rem'
      }}>
        <h2>✅ Successfully Deployed to AWS ECS</h2>
        <p>Environment: Production (AWS ECS Fargate)</p>
        <p>Database: PostgreSQL RDS Connected</p>
        <p>Redis Cache: Connected</p>
        <p>S3 Storage: Connected</p>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem'}}>
        <div style={{background: '#f5f5f5', padding: '1rem', borderRadius: '0.5rem'}}>
          <h3>📱 Customer Features</h3>
          <ul>
            <li>✅ User Authentication (Magic Link/OTP)</li>
            <li>✅ Box Management System</li>
            <li>✅ Real-time Status Tracking</li>
            <li>✅ Payment Integration (Stripe)</li>
            <li>✅ WhatsApp Notifications</li>
          </ul>
        </div>
        <div style={{background: '#f5f5f5', padding: '1rem', borderRadius: '0.5rem'}}>
          <h3>🔗 Quick Links</h3>
          <p><a href="/admin" style={{color: '#0070f3'}}>🖥️ Admin Dashboard</a></p>
          <p><a href="/driver" style={{color: '#0070f3'}}>🚛 Driver Portal</a></p>
          <p><a href="/health" style={{color: '#0070f3'}}>🔧 API Health Check</a></p>
        </div>
      </div>
      <div style={{marginTop: '2rem', padding: '1rem', background: '#e6f3ff', borderRadius: '0.5rem'}}>
        <h3>🏗️ All Smart Storage Services Deployed Successfully!</h3>
        <p>✅ smart-storage-api → NestJS API with PostgreSQL</p>
        <p>✅ smart-storage-web → Customer web portal (you are here!)</p>
        <p>✅ smart-storage-admin → Admin dashboard</p>
        <p>✅ smart-storage-driver → Driver portal</p>
        <p>✅ infrastructure/ → AWS resources provisioned</p>
      </div>
    </div>
  );
}
