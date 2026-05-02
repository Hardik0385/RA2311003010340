import type { Metadata } from 'next'
import Box from '@mui/material/Box'
import ThemeRegistry from '../components/ThemeRegistry'
import Navbar from '../components/Navbar'

export const metadata: Metadata = {
  title: 'Campus Notifications',
  description: 'Stay on top of all campus events, results and placements',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, backgroundColor: '#f1f5f9' }}>
        <ThemeRegistry>
          <Navbar />
          <Box sx={{ minHeight: 'calc(100vh - 64px)' }}>{children}</Box>
        </ThemeRegistry>
      </body>
    </html>
  )
}
