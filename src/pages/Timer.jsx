import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import styled from 'styled-components';
import { Win95Panel, TitleBar, TitleBarText, Button, InnerPanel } from '../styles/Shared';

const FOCUS_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

const TimerWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-xl);
`;

const TimerWindow = styled(Win95Panel)`
  width: 100%;
  max-width: 450px;
  padding: 2px;
`;

const WindowContent = styled.div`
  padding: var(--spacing-md);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-md);
`;

const TimeDisplay = styled(InnerPanel)`
  width: 100%;
  text-align: center;
  font-size: 6rem;
  padding: var(--spacing-md) 0;
  color: ${props => props.$mode === 'focus' ? 'var(--win-dark-blue)' : 'var(--win-teal)'};
  text-shadow: 2px 2px 0px var(--win-gray);
`;

const ProgressBarContainer = styled(InnerPanel)`
  width: 100%;
  height: 24px;
  padding: 2px;
  display: flex;
  background: var(--win-white);
`;

const ProgressBlocks = styled.div`
  display: flex;
  height: 100%;
  width: ${props => props.$progress}%;
  background-color: var(--win-dark-blue);
  background-image: linear-gradient(
    90deg,
    transparent 0px,
    transparent 14px,
    var(--win-white) 14px,
    var(--win-white) 16px
  );
  background-size: 16px 100%;
`;

const Controls = styled.div`
  display: flex;
  gap: var(--spacing-md);
  margin-top: var(--spacing-sm);
`;

const SubjectForm = styled.form`
  display: flex;
  gap: var(--spacing-sm);
  width: 100%;
  flex-wrap: wrap;
`;

const SubjectInput = styled.input`
  flex: 1;
  min-width: 120px;
`;

const SubjectSelectRow = styled.div`
  display: flex;
  gap: var(--spacing-sm);
  width: 100%;
`;

const SubjectSelect = styled.select`
  flex: 1;
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
`;

const ModalWindow = styled(Win95Panel)`
  width: 300px;
  box-shadow: 2px 2px 10px rgba(0,0,0,0.5), inset -1px -1px 0px var(--win-dark-gray);
`;

export default function Timer() {
  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('focus');
  
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [newSubjectName, setNewSubjectName] = useState('');
  const [isAddingSubject, setIsAddingSubject] = useState(false);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    fetch('http://localhost:5001/subjects')
      .then(res => res.json())
      .then(data => {
        setSubjects(data);
        if (data.length > 0) setSelectedSubject(data[0].id.toString());
      })
      .catch(err => console.error("Failed to fetch subjects:", err));
  }, []);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      setIsActive(false);
      handleTimerComplete();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  useEffect(() => {
    if (isActive) {
      const randomUrl = `https://picsum.photos/1920/1080?random=${Math.random()}`;
      document.body.style.backgroundImage = `url(${randomUrl})`;
      document.body.style.backgroundSize = 'cover';
      document.body.style.backgroundPosition = 'center';
      document.body.style.backgroundRepeat = 'no-repeat';
      document.body.style.backgroundAttachment = 'fixed';
    } else {
      document.body.style.backgroundImage = 'none';
    }
    
    return () => {
      document.body.style.backgroundImage = 'none';
    };
  }, [isActive]);

  const handleTimerComplete = async () => {
    if (mode === 'focus') {
      if (selectedSubject) {
        try {
          await fetch('http://localhost:5001/sessions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              subject_id: parseInt(selectedSubject),
              duration: 25
            })
          });
        } catch (err) {
          console.error("Failed to save session:", err);
        }
      }
      setMode('break');
      setTimeLeft(BREAK_TIME);
      setIsActive(true);
    } else {
      setMode('focus');
      setTimeLeft(FOCUS_TIME);
    }
  };

  const toggleTimer = () => {
    if (!isActive && mode === 'focus' && !selectedSubject) {
      setShowError(true);
      return;
    }
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? FOCUS_TIME : BREAK_TIME);
  };

  const handleAddSubject = async (e) => {
    e.preventDefault();
    const trimmedName = newSubjectName.trim();
    if (!trimmedName) return;
    
    // Check for existing subject (case-insensitive)
    const existingSubject = subjects.find(
      sub => sub.name.toLowerCase() === trimmedName.toLowerCase()
    );
    
    if (existingSubject) {
      setSelectedSubject(existingSubject.id.toString());
      setNewSubjectName('');
      setIsAddingSubject(false);
      return;
    }

    try {
      const res = await fetch('http://localhost:5001/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trimmedName })
      });
      const data = await res.json();
      setSubjects([...subjects, data]);
      setSelectedSubject(data.id.toString());
      setNewSubjectName('');
      setIsAddingSubject(false);
    } catch (err) {
      console.error("Failed to create subject:", err);
    }
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  const total = mode === 'focus' ? FOCUS_TIME : BREAK_TIME;
  const progress = ((total - timeLeft) / total) * 100;
  const isSessionOngoing = isActive || timeLeft < FOCUS_TIME;

  return (
    <TimerWrapper>
      {mode === 'focus' && (
        <TimerWindow>
          <TitleBar>
            <TitleBarText>Subject_Select.dll</TitleBarText>
          </TitleBar>
          <WindowContent>
            {isAddingSubject ? (
              <SubjectForm onSubmit={handleAddSubject}>
                <SubjectInput 
                  type="text" 
                  value={newSubjectName}
                  onChange={e => setNewSubjectName(e.target.value)}
                  placeholder="New subject..."
                  autoFocus
                  disabled={isSessionOngoing}
                />
                <Button type="submit" $primary disabled={isSessionOngoing}>Add</Button>
                <Button type="button" onClick={() => setIsAddingSubject(false)} disabled={isSessionOngoing}>Cancel</Button>
              </SubjectForm>
            ) : (
              <SubjectSelectRow>
                <SubjectSelect 
                  value={selectedSubject} 
                  onChange={e => setSelectedSubject(e.target.value)}
                  disabled={isSessionOngoing}
                >
                  {subjects.length === 0 && <option value="">No subjects...</option>}
                  {subjects.map(sub => (
                    <option key={sub.id} value={sub.id}>{sub.name}</option>
                  ))}
                </SubjectSelect>
                <Button onClick={() => setIsAddingSubject(true)} disabled={isSessionOngoing}>
                  New
                </Button>
              </SubjectSelectRow>
            )}
          </WindowContent>
        </TimerWindow>
      )}

      <TimerWindow>
        <TitleBar>
          <TitleBarText>{mode === 'focus' ? 'FocusTimer.exe' : 'BreakTime.exe'}</TitleBarText>
        </TitleBar>
        
        <WindowContent>
          <TimeDisplay $mode={mode}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </TimeDisplay>

          <ProgressBarContainer>
            <ProgressBlocks $progress={progress} />
          </ProgressBarContainer>

          <Controls>
            <Button $primary onClick={toggleTimer} style={{ width: '120px' }}>
              {isActive ? <><Pause size={16}/> Pause</> : <><Play size={16}/> Start</>}
            </Button>
            <Button onClick={resetTimer}>
              <RotateCcw size={16}/>
            </Button>
          </Controls>
        </WindowContent>
      </TimerWindow>

      {showError && (
        <ModalOverlay>
          <ModalWindow>
            <TitleBar>
              <TitleBarText>Error.exe</TitleBarText>
              <Button onClick={() => setShowError(false)} style={{ padding: '0 4px', fontSize: '1rem' }}>X</Button>
            </TitleBar>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px', padding: '24px 16px 16px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ 
                  background: 'red', color: 'white', width: '32px', height: '32px', 
                  borderRadius: '50%', display: 'flex', alignItems: 'center', 
                  justifyContent: 'center', fontWeight: 'bold', fontSize: '1.5rem',
                  border: '2px solid var(--win-white)', flexShrink: 0
                }}>X</div>
                <div>Please select a subject first.</div>
              </div>
              <Button onClick={() => setShowError(false)} style={{ width: '80px' }}>OK</Button>
            </div>
          </ModalWindow>
        </ModalOverlay>
      )}
    </TimerWrapper>
  );
}
