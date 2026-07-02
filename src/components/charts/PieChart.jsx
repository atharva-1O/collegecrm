import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useTheme } from '../../context/ThemeContext'
import { CHART_COLORS, getChartTheme } from '../../utils/helpers'

const DEFAULT_COLORS = [
  CHART_COLORS.primary, CHART_COLORS.secondary, CHART_COLORS.accent,
  CHART_COLORS.success, CHART_COLORS.warning, CHART_COLORS.danger,
  CHART_COLORS.purple, CHART_COLORS.pink,
]

export default function PieChartComponent({
  data,
  dataKey = 'value',
  nameKey = 'name',
  height = 300,
  colors = DEFAULT_COLORS,
  donut = false,
  showCenterLabel = false,
  centerLabel = '',
}) {
  const { darkMode } = useTheme()
  const theme = getChartTheme(darkMode)
  const [animated, setAnimated] = useState(false)
  const total = data.reduce((sum, d) => sum + (d[dataKey] || 0), 0)

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100)
    return () => clearTimeout(t)
  }, [data])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: animated ? 1 : 0, scale: animated ? 1 : 0.95 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{ height }}
      className="relative"
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey={dataKey}
            nameKey={nameKey}
            cx="50%"
            cy="50%"
            innerRadius={donut ? '58%' : 0}
            outerRadius="78%"
            paddingAngle={3}
            animationBegin={200}
            animationDuration={1200}
            animationEasing="ease-out"
          >
            {data.map((_, index) => (
              <Cell key={index} fill={colors[index % colors.length]} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: theme.tooltipBg,
              border: `1px solid ${theme.tooltipBorder}`,
              borderRadius: '12px',
              color: theme.tooltipText,
            }}
            formatter={(value, name) => [`${value} (${total ? Math.round((value / total) * 100) : 0}%)`, name]}
          />
          <Legend wrapperStyle={{ color: theme.tick, fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
      {showCenterLabel && donut && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-bold text-text-primary">{centerLabel || total}</span>
          <span className="text-xs text-text-secondary">Total</span>
        </div>
      )}
    </motion.div>
  )
}

export function DonutChart(props) {
  return <PieChartComponent {...props} donut showCenterLabel />
}
