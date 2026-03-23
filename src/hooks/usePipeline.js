import { useState, useCallback, useRef } from 'react';

const STAGES = [
  { id: 'build', label: 'Build', icon: 'Package' },
  { id: 'test', label: 'Test', icon: 'ShieldCheck' },
  { id: 'deploy', label: 'Deploy', icon: 'Rocket' }
];

const MOCK_LOGS = {
  build: [
    '> git clone github.com/maestro/api-core...',
    '> npm install',
    'Adding 154 packages...',
    'Found 0 vulnerabilities',
    '> npm run build',
    'Compiling modules...',
    'Optimizing for production...',
    'Build finished in 45s. Artifact: build.zip'
  ],
  test: [
    '> npm run test',
    'Running Unit Tests...',
    'PASS: User Auth Controller',
    'PASS: Data Transformation Layer',
    'Running Integration Tests...',
    'PASS: Database Connection',
    'All tests completed: 42 passed, 0 failed'
  ],
  deploy: [
    '> scp build.zip prod-server:/var/www',
    'Unpacking artifacts...',
    '> systemctl restart maestro-api',
    'Health check: OK',
    'Deployment successful at 2026-03-23 15:45:12'
  ]
};

export const usePipeline = (onStatusChange) => {
  const [activeStage, setActiveStage] = useState(null);
  const [stages, setStages] = useState(STAGES.map(s => ({ ...s, status: 'pending' })));
  const [logs, setLogs] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const logIntervalRef = useRef(null);

  const addLog = useCallback((log) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${log}`]);
  }, []);

  const runPipeline = useCallback(async () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs([]);
    setStages(prev => prev.map(s => ({ ...s, status: 'pending' })));
    onStatusChange?.('running');

    for (let i = 0; i < STAGES.length; i++) {
        const stage = STAGES[i];
        setActiveStage(stage.id);
        setStages(prev => prev.map(s => s.id === stage.id ? { ...s, status: 'running' } : s));
        
        const stageLogs = MOCK_LOGS[stage.id];
        for (const log of stageLogs) {
            addLog(log);
            await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1000));
        }

        setStages(prev => prev.map(s => s.id === stage.id ? { ...s, status: 'success' } : s));
    }

    setIsRunning(false);
    setActiveStage(null);
    onStatusChange?.('success');
    addLog('Pipeline completed successfully! 🎉');
  }, [isRunning, addLog]);

  return {
    activeStage,
    stages,
    logs,
    isRunning,
    runPipeline
  };
};
