'use client'

import Chip from '@mui/material/Chip'
import Box from '@mui/material/Box'

const options = ['All', 'Event', 'Result', 'Placement']

type Props = {
  selected: string
  onChange: (val: string) => void
}

export default function FilterBar({ selected, onChange }: Props) {
  return (
    <Box display="flex" flexWrap="wrap" gap={1}>
      {options.map(opt => (
        <Chip
          key={opt}
          label={opt}
          onClick={() => onChange(opt)}
          color={selected === opt ? 'primary' : 'default'}
          variant={selected === opt ? 'filled' : 'outlined'}
          sx={{ cursor: 'pointer', fontWeight: selected === opt ? 600 : 400 }}
        />
      ))}
    </Box>
  )
}
