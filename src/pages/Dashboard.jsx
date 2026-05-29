import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Flame, Clock, CalendarDays } from 'lucide-react';
import styled from 'styled-components';
import { Win95Panel, TitleBar, TitleBarText, InnerPanel } from '../styles/Shared';

const DashboardContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
`;

const TopStatsRow = styled.div`
  display: flex;
  gap: var(--spacing-md);
  flex-wrap: wrap;
`;

const StyledStatCard = styled(Win95Panel)`
  flex: 1;
  min-width: 200px;
`;

const StatContent = styled.div`
  padding: var(--spacing-lg);
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
`;

const IconWrapper = styled(InnerPanel)`
  padding: var(--spacing-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.$color};
`;

const StatTitle = styled.div`
  font-size: 1.1rem;
`;

const StatValue = styled.div`
  font-size: 1.8rem;
  font-weight: bold;
`;

const ChartGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: var(--spacing-md);
`;

const ChartPanel = styled(Win95Panel)`
`;

const ChartContent = styled.div`
  padding: var(--spacing-md);
  background: var(--win-gray);
`;

const ChartContainer = styled(InnerPanel)`
  height: 300px;
  padding: var(--spacing-md);
  background: var(--win-white);
`;

const StatCard = ({ icon: Icon, title, value, color }) => (
  <StyledStatCard>
    <TitleBar>
      <TitleBarText>{title.replace(' ', '_')}.sys</TitleBarText>
    </TitleBar>
    <StatContent>
      <IconWrapper $color={color}>
        <Icon size={32} />
      </IconWrapper>
      <div>
        <StatTitle>{title}</StatTitle>
        <StatValue>{value}</StatValue>
      </div>
    </StatContent>
  </StyledStatCard>
);

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5001/stats')
      .then(res => res.json())
      .then(setStats)
      .catch(console.error);
  }, []);

  if (!stats) return <div style={{ textAlign: 'center' }}>Loading stats...</div>;

  const weeklyData = Object.keys(stats.by_weekday).map(day => ({
    name: day,
    minutes: stats.by_weekday[day]
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <Win95Panel style={{ padding: '0' }}>
          <TitleBar style={{ marginBottom: 0, padding: '2px 4px' }}>
            <TitleBarText>info.txt</TitleBarText>
          </TitleBar>
          <div style={{ padding: '4px 8px', background: 'var(--win-white)', border: '2px solid var(--win-dark-gray)' }}>
            <p>{`${label} : ${payload[0].value} min`}</p>
          </div>
        </Win95Panel>
      );
    }
    return null;
  };

  return (
    <DashboardContainer>
      
      <TopStatsRow>
        <StatCard icon={Flame} title="Current Streak" value={`${stats.streak} Days`} color="red" />
        <StatCard icon={Clock} title="Total Focus" value={`${stats.total_hours}h`} color="var(--win-dark-blue)" />
        <StatCard icon={CalendarDays} title="This Week" value={`${stats.sessions_this_week} Sessions`} color="purple" />
      </TopStatsRow>

      <ChartGrid>
        <ChartPanel>
          <TitleBar>
            <TitleBarText>Subject_Chart.bmp</TitleBarText>
          </TitleBar>
          <ChartContent>
            <ChartContainer>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.by_subject} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--win-gray)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--win-black)" fontSize={16} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--win-black)" fontSize={16} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--win-gray)' }} />
                  <Bar dataKey="minutes" fill="var(--win-dark-blue)" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </ChartContent>
        </ChartPanel>

        <ChartPanel>
          <TitleBar>
            <TitleBarText>Weekly_Pattern.bmp</TitleBarText>
          </TitleBar>
          <ChartContent>
            <ChartContainer>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--win-gray)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--win-black)" fontSize={16} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--win-black)" fontSize={16} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--win-gray)' }} />
                  <Bar dataKey="minutes" fill="purple" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </ChartContent>
        </ChartPanel>
      </ChartGrid>
    </DashboardContainer>
  );
}
