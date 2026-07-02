import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { useTheme } from '../../context/ThemeContext'
import { getChartTheme } from '../../utils/helpers'

export default function BarChartComponent({ data, dataKey = 'value', xKey = 'name', bars = [], height = 300, color = '#2563EB' }) {
  const { darkMode } = useTheme()
  const theme = getChartTheme(darkMode)
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100)
    return () => clearTimeout(t)
  }, [])

  const barConfigs = bars.length
    ? bars
    : [{ dataKey, fill: color, name: dataKey }]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: animated ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      style={{ height }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <ReBarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
          <XAxis dataKey={xKey} tick={{ fontSize: 12, fill: theme.tick }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: theme.tick }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: theme.tooltipBg,
              border: `1px solid ${theme.tooltipBorder}`,
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              color: theme.tooltipText,
            }}
          />
          {barConfigs.length > 1 && <Legend wrapperStyle={{ color: theme.tick }} />}
          {barConfigs.map((bar) => (
            <Bar
              key={bar.dataKey}
              dataKey={bar.dataKey}
              fill={bar.fill || color}
              name={bar.name}
              radius={[6, 6, 0, 0]}
              animationDuration={1000}
            />
          ))}
        </ReBarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
