
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [containers, setContainers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchContainers = () => {
    setLoading(true)
    setError('')

    fetch('/api/containers')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to retrieve containers')
        }
        return response.json()
      })
      .then(data => setContainers(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchContainers()
  }, [])

  const runningCount = containers.filter(
    container => container.state === 'running'
  ).length

  const stoppedCount = containers.filter(
    container => container.state !== 'running'
  ).length

  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <div>
          <h1>CloudNexus</h1>
          <p>Cloud Infrastructure Provisioning and Management</p>
        </div>

        <button onClick={fetchContainers} disabled={loading}>
          {loading ? 'Loading...' : 'Refresh Containers'}
        </button>
      </header>

      <main>
        <h2>Docker Container Dashboard</h2>

        <div className="summary-cards">
          <div className="summary-card">
            <h3>Total Containers</h3>
            <p>{containers.length}</p>
          </div>

          <div className="summary-card running-card">
            <h3>Running</h3>
            <p>{runningCount}</p>
          </div>

          <div className="summary-card stopped-card">
            <h3>Stopped</h3>
            <p>{stoppedCount}</p>
          </div>
        </div>

        <h2>Container Management</h2>

        {loading && <p>Loading containers...</p>}

        {error && <p className="error-message">Error: {error}</p>}

        {!loading && !error && containers.length === 0 && (
          <p>No containers found.</p>
        )}

        {!loading && !error && containers.length > 0 && (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Container Name</th>
                  <th>Image</th>
                  <th>Container ID</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>

              <tbody>
                {containers.map(container => (
                  <tr key={container.id}>
                    <td>{container.names?.join(', ')}</td>
                    <td>{container.image}</td>
                    <td>{container.id.substring(0, 12)}</td>
                    <td>
                      <span className={
                        container.state === 'running'
                          ? 'status running'
                          : 'status stopped'
                      }>
                        {container.state}
                      </span>
                    </td>
                    <td>{container.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      <footer>
        <p>CloudNexus | Docker Infrastructure Management Platform</p>
      </footer>

    </div>
  )
}

export default App
