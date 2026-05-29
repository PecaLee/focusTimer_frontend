import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import styled from 'styled-components';
import { Win95Panel, TitleBar, TitleBarText, Button, InnerPanel } from '../styles/Shared';

const HistoryContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
`;

const FilterSection = styled(Win95Panel)`
`;

const FilterContent = styled.div`
  padding: var(--spacing-md);
  display: flex;
  gap: var(--spacing-md);
  flex-wrap: wrap;
`;

const FilterGroup = styled.div`
  flex: 1;
  min-width: 200px;
`;

const FilterLabel = styled.label`
  display: block;
  margin-bottom: var(--spacing-xs);
`;

const FilterSelect = styled.select`
  width: 100%;
`;

const SessionListPanel = styled(Win95Panel)`
`;

const ListContent = styled(InnerPanel)`
  margin: var(--spacing-sm);
  height: 400px;
  overflow-y: auto;
`;

const EmptyMessage = styled.p`
  text-align: center;
  padding: var(--spacing-xl) 0;
`;

const SessionTable = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  text-align: left;
  padding: 4px 8px;
  background: var(--win-gray);
  border-top: 1px solid var(--win-white);
  border-left: 1px solid var(--win-white);
  border-right: 1px solid var(--win-black);
  border-bottom: 1px solid var(--win-black);
  position: sticky;
  top: 0;
`;

const Td = styled.td`
  padding: 4px 8px;
  border-bottom: 1px solid var(--win-gray);
`;

const Tr = styled.tr`
  &:hover {
    background: var(--win-dark-blue);
    color: var(--win-white);
  }
`;

export default function History() {
  const [sessions, setSessions] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [filterSubject, setFilterSubject] = useState('');
  const [filterRange, setFilterRange] = useState('all');

  useEffect(() => {
    fetch('http://localhost:5001/subjects')
      .then(res => res.json())
      .then(setSubjects)
      .catch(console.error);
  }, []);

  useEffect(() => {
    let url = 'http://localhost:5001/sessions?';
    const params = new URLSearchParams();
    if (filterSubject) params.append('subject_id', filterSubject);
    if (filterRange !== 'all') params.append('range', filterRange);
    
    fetch(url + params.toString())
      .then(res => res.json())
      .then(setSessions)
      .catch(console.error);
  }, [filterSubject, filterRange]);

  const deleteSession = async (id) => {
    if (!window.confirm('Are you sure you want to delete this session?')) return;
    try {
      await fetch(`http://localhost:5001/sessions/${id}`, { method: 'DELETE' });
      setSessions(sessions.filter(s => s.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <HistoryContainer>
      <FilterSection>
        <TitleBar>
          <TitleBarText>Filter_Options.ini</TitleBarText>
        </TitleBar>
        <FilterContent>
          <FilterGroup>
            <FilterLabel>Subject</FilterLabel>
            <FilterSelect value={filterSubject} onChange={e => setFilterSubject(e.target.value)}>
              <option value="">All Subjects</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </FilterSelect>
          </FilterGroup>
          <FilterGroup>
            <FilterLabel>Time Range</FilterLabel>
            <FilterSelect value={filterRange} onChange={e => setFilterRange(e.target.value)}>
              <option value="all">All Time</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </FilterSelect>
          </FilterGroup>
        </FilterContent>
      </FilterSection>

      <SessionListPanel>
        <TitleBar>
          <TitleBarText>Session_Log.txt</TitleBarText>
        </TitleBar>
        <ListContent>
          {sessions.length === 0 ? (
            <EmptyMessage>No sessions found.</EmptyMessage>
          ) : (
            <SessionTable>
              <thead>
                <tr>
                  <Th>Subject</Th>
                  <Th>Date</Th>
                  <Th>Duration</Th>
                  <Th>Action</Th>
                </tr>
              </thead>
              <tbody>
                {sessions.map(session => (
                  <Tr key={session.id}>
                    <Td>{session.subject_name || 'Deleted'}</Td>
                    <Td>{new Date(session.created_at).toLocaleString()}</Td>
                    <Td>{session.duration} min</Td>
                    <Td>
                      <Button 
                        onClick={() => deleteSession(session.id)}
                        style={{ padding: '2px 6px' }}
                      >
                        <Trash2 size={14} color="red" />
                      </Button>
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </SessionTable>
          )}
        </ListContent>
      </SessionListPanel>
    </HistoryContainer>
  );
}
