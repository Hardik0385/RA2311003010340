'use client'

import { useEffect, useState } from 'react'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import ToggleButton from '@mui/material/ToggleButton'
import CircularProgress from '@mui/material/CircularProgress'
import Alert from '@mui/material/Alert'
import NotificationCard from '../../components/NotificationCard'
import { getAllNotifications, type Notification } from '../../lib/api'
import { getTopN } from '../../lib/score'

export default function PriorityPage() {
  const [all, setAll] = useState<Notification[]>([])
  const [n, setN] = useState(10)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [seen, setSeen] = useState<Set<string>>(new Set())

  useEffect(() => {
    const stored = localStorage.getItem('seen')
    if (stored) setSeen(new Set(JSON.parse(stored)))
    fetchAll()
  }, [])

  async function fetchAll() {
    setLoading(true)
    setError('')
    try {
      const items = await getAllNotifications()
      setAll(items)
    } catch {
      setError('Failed to load notifications. Check your token in .env.local')
    } finally {
      setLoading(false)
    }
  }

  const prioritized = getTopN(all, n)

  return (
    <Container maxWidth="sm" sx={{ py: 3 }}>
      <Typography variant="h6" mb={0.5}>
        Priority Inbox
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2.5}>
        Top notifications ranked by type weight and recency
      </Typography>

      <Box mb={2.5}>
        <Typography variant="caption" color="text.secondary" mb={1} display="block">
          Show top
        </Typography>
        <ToggleButtonGroup
          value={n}
          exclusive
          onChange={(_, val) => val && setN(val)}
          size="small"
        >
          <ToggleButton value={10}>10</ToggleButton>
          <ToggleButton value={15}>15</ToggleButton>
          <ToggleButton value={20}>20</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Box display="flex" justifyContent="center" py={4}>
          <CircularProgress size={28} />
        </Box>
      ) : (
        prioritized.map((item, i) => (
          <Box key={item.ID} position="relative">
            <Typography
              variant="caption"
              sx={{
                position: 'absolute',
                left: -28,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'text.disabled',
                fontWeight: 600,
                display: { xs: 'none', sm: 'block' },
              }}
            >
              #{i + 1}
            </Typography>
            <NotificationCard
              type={item.Type}
              message={item.Message}
              timestamp={item.Timestamp}
              isNew={!seen.has(item.ID)}
              score={item.score}
            />
          </Box>
        ))
      )}

      {!loading && prioritized.length === 0 && !error && (
        <Typography color="text.secondary" textAlign="center" py={4}>
          No notifications available.
        </Typography>
      )}
    </Container>
  )
}
