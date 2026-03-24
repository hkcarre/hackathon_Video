import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';

const data = [
  { time: '00:00', actual: 400, counterfactual: 400 },
  { time: '04:00', actual: 450, counterfactual: 420 },
  { time: '08:00', actual: 600, counterfactual: 450 },
  { time: '12:00', actual: 800, counterfactual: 500 },
  { time: '16:00', actual: 750, counterfactual: 520 },
  { time: '20:00', actual: 900, counterfactual: 550 },
  { time: '23:59', actual: 950, counterfactual: 580 },
];

export const CausalChart = () => {
  return (
    <div className="w-full h-[400px] glass rounded-3xl p-8">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00AEEF" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#00AEEF" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorLift" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00D37B" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#00D37B" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
          <XAxis 
            dataKey="time" 
            stroke="#ffffff40" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
          />
          <YAxis 
            stroke="#ffffff40" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0A1428', border: '1px solid #ffffff20', borderRadius: '12px' }}
            itemStyle={{ color: '#fff' }}
          />
          <Area 
            type="monotone" 
            dataKey="actual" 
            stroke="#00AEEF" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorActual)" 
          />
          <Line 
            type="monotone" 
            dataKey="counterfactual" 
            stroke="#ffffff40" 
            strokeWidth={2} 
            strokeDasharray="5 5" 
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex justify-center gap-8 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-criteo-blue" />
          <span className="text-xs text-white/60 font-mono uppercase tracking-wider">Actual Performance</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full border border-white/40 border-dashed" />
          <span className="text-xs text-white/60 font-mono uppercase tracking-wider">Counterfactual (Baseline)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-performance-green" />
          <span className="text-xs text-white/60 font-mono uppercase tracking-wider">Incremental Lift</span>
        </div>
      </div>
    </div>
  );
};
