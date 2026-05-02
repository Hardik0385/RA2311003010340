'use client'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'

type Props = {
  type: string
  message: string
  timestamp: string
  isNew: boolean
  score?: number
}

const typeColor: Record<string, string> = {
  Event: '#2563eb',
  Result: '#059669',
  Placement: '#d97706',
}

function timeAgo(ts: string) {
  const diff = Date.now() - new Date(ts).getTime()
  const h = Math.floor(diff / 3600000)
  if (h < 1) return 'Just now'
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

export default function NotificationCard({ type, message, timestamp, isNew, score }: Props) {
  const color = typeColor[type] ?? '#6b7280'

  return (
    <Card
      sx={{
        mb: 1.5,
        border: '1px solid #e2e8f0',
        borderLeft: `4px solid ${color}`,
        borderRadius: '10px',
        transition: 'box-shadow 0.2s',
        '&:hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.1)' },
      }}
    >
      <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
        <Box display="flex" alignItems="center" gap={1} mb={0.5} flexWrap="wrap">
          {isNew && (
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: '#2563eb',
                flexShrink: 0,
              }}
            />
          )}
          <Chip
            label={type}
            size="small"
            sx={{
              bgcolor: `${color}18`,
              color,
              fontWeight: 600,
              fontSize: '0.68rem',
              height: 22,
            }}
          />
          {score !== undefined && (
            <Chip
              label={`Score: ${score.toFixed(3)}`}
              size="small"
              variant="outlined"
              sx={{ fontSize: '0.65rem', height: 20 }}
            />
          )}
          <Typography variant="caption" color="text.secondary" ml="auto">
            {timeAgo(timestamp)}
          </Typography>
        </Box>
        <Typography variant="body2" color="text.primary" sx={{ pl: isNew ? 2.5 : 0 }}>
          {message}
        </Typography>
      </CardContent>
    </Card>
  )
}
