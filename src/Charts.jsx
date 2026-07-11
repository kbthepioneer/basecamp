import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

const COLORS = ['#7fb069', '#4a9c3f', '#2d7a1f', '#a8c4a2', '#d4e4d0', '#1b5e0f'];

const Charts = ({ parks, activeChart }) => {
  if (!parks || parks.length === 0) return null;

  const activityData = [...parks]
    .sort((a, b) => b.activities.length - a.activities.length)
    .slice(0, 10)
    .map(p => ({
      name: p.fullName.length > 20 ? p.fullName.slice(0, 20) + '...' : p.fullName,
      activities: p.activities.length
    }));

  const freeCount = parks.filter(p =>
    p.entranceFees.length === 0 || p.entranceFees[0]?.cost === '0.0000'
  ).length;
  const paidCount = parks.length - freeCount;

  const feeData = [
    { name: 'Free Entry', value: freeCount },
    { name: 'Paid Entry', value: paidCount },
  ];

  return (
    <div className="charts-container">
      {activeChart === 'bar' && (
        <div className="chart-box">
          <h3>🏆 Top 10 Parks by Number of Activities</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={activityData} margin={{ top: 10, right: 20, left: 0, bottom: 80 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#243d28" />
              <XAxis dataKey="name" tick={{ fill: '#a8c4a2', fontSize: 10 }} angle={-45} textAnchor="end" />
              <YAxis tick={{ fill: '#a8c4a2' }} />
              <Tooltip contentStyle={{ backgroundColor: '#1b2e1f', border: '1px solid #7fb069', color: 'white' }} />
              <Bar dataKey="activities" fill="#7fb069" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeChart === 'pie' && (
        <div className="chart-box">
          <h3>💵 Free vs Paid Entry Parks</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={feeData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {feeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1b2e1f', border: '1px solid #7fb069', color: 'white' }} />
              <Legend wrapperStyle={{ color: '#a8c4a2' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default Charts;