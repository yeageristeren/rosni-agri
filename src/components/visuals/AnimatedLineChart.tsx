import React from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

interface ChartData {
  year: string
  yieldGain: number
  waterSavings: number
}

const mockData: ChartData[] = [
  { year: '2021', yieldGain: 12, waterSavings: 15 },
  { year: '2022', yieldGain: 18, waterSavings: 22 },
  { year: '2023', yieldGain: 28, waterSavings: 31 },
  { year: '2024', yieldGain: 35, waterSavings: 42 },
  { year: '2025', yieldGain: 48, waterSavings: 50 },
  { year: '2026', yieldGain: 56, waterSavings: 64 },
]

export const AnimatedLineChart: React.FC = () => {
  return (
    <div className="w-full h-[300px] md:h-[400px] p-space-6 bg-pure-white border border-light-gray rounded-card-custom shadow-card-custom select-none">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-space-2 mb-space-6">
        <div>
          <h3 className="text-heading-3 font-semibold text-deep-forest-green">Resource Efficiency Gains</h3>
          <p className="text-caption text-muted-gray">Yield improvement vs. fresh water consumption reduction (%)</p>
        </div>
        <div className="flex gap-space-4 mt-space-2 md:mt-0">
          <div className="flex items-center gap-space-2">
            <span className="w-3 h-3 rounded-full bg-cyan-blue" />
            <span className="text-caption text-near-black font-medium">Crop Yield Increase</span>
          </div>
          <div className="flex items-center gap-space-2">
            <span className="w-3 h-3 rounded-full bg-leaf-green" />
            <span className="text-caption text-near-black font-medium">Water Savings</span>
          </div>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart
          data={mockData}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#12a5da" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#12a5da" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#79c25c" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#79c25c" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#efefef" vertical={false} />
          <XAxis 
            dataKey="year" 
            stroke="#69727d" 
            fontSize={12}
            tickLine={false} 
            axisLine={false} 
            dy={10}
          />
          <YAxis 
            stroke="#69727d" 
            fontSize={12}
            tickLine={false} 
            axisLine={false} 
            tickFormatter={(v) => `${v}%`}
            dx={-5}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#ffffff', 
              border: '1px solid #efefef', 
              borderRadius: '12px',
              boxShadow: '0px 5px 15px 0px rgba(0, 0, 0, 0.08)',
              fontFamily: 'Roboto, sans-serif'
            }}
            labelStyle={{ fontWeight: '600', color: '#134300', marginBottom: '4px' }}
          />
          <Area 
            name="Yield Increase"
            type="monotone" 
            dataKey="yieldGain" 
            stroke="#12a5da" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorYield)" 
          />
          <Area 
            name="Water Savings"
            type="monotone" 
            dataKey="waterSavings" 
            stroke="#79c25c" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorWater)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
