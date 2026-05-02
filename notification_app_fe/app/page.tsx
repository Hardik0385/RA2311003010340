'use client'

import { useEffect, useState } from 'react'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Alert from '@mui/material/Alert'
import FilterBar from '../components/FilterBar'
import NotificationCard from '../components/NotificationCard'
import { getNotifications, type Notification } from '../lib/api'

const LIMIT = 10

export default function HomePage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [filter, setFilter] = useState('All')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [seen, setSeen] = useState<Set<string>>(new Set())
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('seen')
    if (stored) setSeen(new Set(JSON.parse(stored)))
  }, [])

  useEffect(() => {
    setPage(1)
    setNotifications([])
  }, [filter])

  useEffect(() => {
    load()
  }, [filter, page])

  async function load() {
    setLoading(true)
    setError('')
    try {
      const params: { limit: number; page: number; notification_type?: string } = {
        limit: LIMIT,
        page,
      }
      if (filter !== 'All') params.notification_type = filter

      const data = await getNotifications(params)
      const incoming = data.notifications ?? []

      if (page === 1) {
        setNotifications(incoming)
      } else {
        setNotifications(prev => [...prev, ...incoming])
      }

      setHasMore(incoming.length === LIMIT)

      const newSeen = new Set(seen)
      incoming.forEach(n => newSeen.add(n.ID))
      setSeen(newSeen)
      localStorage.setItem('seen', JSON.stringify(Array.from(newSeen)))
    } catch {
      setError('Failed to load notifications. Check your token in .env.local')
    } finally {
      setLoading(false)
    }
  }

  function handleFilterChange(val: string) {
    setFilter(val)
  }

  return (
    <Container maxWidth="sm" sx={{ py: 3 }}>
      <Typography variant="h6" mb={0.5} color="text.primary">
        Notifications
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2.5}>
        Showing {filter === 'All' ? 'all types' : filter} notifications
      </Typography>

      <FilterBar selected={filter} onChange={handleFilterChange} />

      <Box mt={2.5}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        {notifications.map(n => (
          <NotificationCard
            key={n.ID}
            type={n.Type}
            message={n.Message}
            timestamp={n.Timestamp}
            isNew={!seen.has(n.ID)}
          />
        ))}

        {loading && (
          <Box display="flex" justifyContent="center" py={3}>
            <CircularProgress size={28} />
          </Box>
        )}

        {!loading && notifications.length === 0 && !error && (
          <Typography color="text.secondary" textAlign="center" py={4}>
            No notifications found.
          </Typography>
        )}

        {!loading && hasMore && notifications.length > 0 && (
          <Box display="flex" justifyContent="center" mt={2}>
            <Button variant="outlined" onClick={() => setPage(p => p + 1)}>
              Load more
            </Button>
          </Box>
        )}
      </Box>
    </Container>
  )
}
