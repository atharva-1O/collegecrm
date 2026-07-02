import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  LineChart as ReLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { useTheme } from '../../context/ThemeContext'
import { getChartTheme } from '../../utils/helpers'

export default function LineChartComponent({ data, lines = [], xKey = 'name', height = 300 }) {
  const { darkMode } = useTheme()
  const theme = getChartTheme(darkMode)
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100)
    return () => clearTimeout(t)
  }, [])

  const defaultLines = lines.length
    ? lines
    : [{ dataKey: 'value', stroke: '#2563EB', name: 'Value' }]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: animated ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      style={{ height }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <ReLineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
          <XAxis dataKey={xKey} tick={{ fontSize: 12, fill: theme.tick }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: theme.tick }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: theme.tooltipBg,
              border: `1px solid ${theme.tooltipBorder}`,
              borderRadius: '12px',
              color: theme.tooltipText,
            }}
          />
          {defaultLines.length > 1 && <Legend wrapperStyle={{ color: theme.tick }} />}
          {defaultLines.map((line) => (
            <Line
              key={line.dataKey}
              type="monotone"
              dataKey={line.dataKey}
              stroke={line.stroke || '#2563EB'}
              name={line.name}
              strokeWidth={2}
              dot={{ r: 4, fill: line.stroke || '#2563EB' }}
              animationDuration={1200}
            />
          ))}
        </ReLineChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
