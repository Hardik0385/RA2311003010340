'use client'

import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { useRouter, usePathname } from 'next/navigation'

export default function Navbar() {
  const router = useRouter()
  const path = usePathname()

  return (
    <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid #e2e8f0' }}>
      <Toolbar sx={{ gap: { xs: 1, sm: 2 }, px: { xs: 1, sm: 2 } }}>
        <Typography variant="h6" fontWeight={700} sx={{ flexGrow: 1, color: '#1e293b', cursor: 'pointer', fontSize: { xs: '1rem', sm: '1.25rem' } }} onClick={() => router.push('/')}>
          CampusNotify
        </Typography>
        <Button
          size="small"
          color="inherit"
          variant={path === '/' ? 'outlined' : 'text'}
          onClick={() => router.push('/')}
          sx={{ minWidth: 'auto', px: { xs: 1, sm: 2 }, fontSize: { xs: '0.75rem', sm: '0.8125rem' } }}
        >
          All
        </Button>
        <Button
          size="small"
          color="primary"
          variant={path === '/priority' ? 'contained' : 'outlined'}
          onClick={() => router.push('/priority')}
          sx={{ minWidth: 'auto', px: { xs: 1, sm: 2 }, fontSize: { xs: '0.75rem', sm: '0.8125rem' } }}
        >
          Priority Inbox
        </Button>
      </Toolbar>
    </AppBar>
  )
}
