import { useState, useEffect, forwardRef } from 'react';

interface LogEntry {
  id: string;
  timestamp: string;
  level: 'INFO' | 'SUCCESS' | 'ERROR' | 'WARN' | 'LOADING';
  message: string;
}

interface LogViewerProps extends React.HTMLAttributes<HTMLDivElement> {
  maxLines?: number;
}

export const LogViewer = forwardRef<HTMLDivElement, LogViewerProps>(
  ({ maxLines = 100, className = '', ...props }, ref) => {
    const [logs, setLogs] = useState<LogEntry[]>([]);

    // Simulation von Log-Einträgen
    useEffect(() => {
      const mockLogs: LogEntry[] = [
        { id: '1', timestamp: '12:00:00', level: 'SUCCESS', message: 'Backend gestartet' },
        { id: '2', timestamp: '12:00:15', level: 'INFO', message: 'API bereit auf http://127.0.0.1:8000' },
        { id: '3', timestamp: '12:00:30', level: 'LOADING', message: 'Leads werden geladen...' },
        { id: '4', timestamp: '12:01:00', level: 'SUCCESS', message: '10 Leads importiert' },
        { id: '5', timestamp: '12:05:00', level: 'ERROR', message: 'Datenbank-Verbindung fehlgeschlagen' },
        { id: '6', timestamp: '12:05:30', level: 'WARN', message: 'Cache veraltet' },
        { id: '7', timestamp: '12:10:00', level: 'SUCCESS', message: 'Cache geleert' },
        { id: '8', timestamp: '12:15:00', level: 'INFO', message: 'Stundenplan aktualisiert' },
        { id: '9', timestamp: '12:20:00', level: 'SUCCESS', message: 'Export abgeschlossen' },
        { id: '10', timestamp: '12:25:00', level: 'SUCCESS', message: 'TikTok Login erfolgreich' },
      ];

      setLogs(mockLogs);
    }, []);

    const getLevelIcon = (level: LogEntry['level']) => {
      const icons = {
        INFO: '●',
        SUCCESS: '✓',
        ERROR: '✕',
        WARN: '⚠',
        LOADING: '⟳',
      };
      return icons[level] || '●';
    };

    const getLevelColor = (level: LogEntry['level']) => {
      const colors = {
        INFO: 'text-info',
        SUCCESS: 'text-success',
        ERROR: 'text-error',
        WARN: 'text-warning',
        LOADING: 'text-secondary',
      };
      return colors[level] || 'text-secondary';
    };

    return (
      <div
        ref={ref}
        className={`luxury-card h-full flex flex-col ${className}`}
        {...props}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-lg pb-sm border-b border-border">
          <h3 className="heading-3 flex items-center gap-sm">
            <span>📋</span>
            Activity Log
          </h3>
          <div className="flex items-center gap-xs">
            <span className="text-xs text-muted">
              {logs.length} Einträge
            </span>
            <button
              onClick={() => setLogs([])}
              className="text-muted hover:text-primary transition-colors p-xs"
              title="Log leeren"
            >
              🗑️
            </button>
          </div>
        </div>

        {/* Log Entries */}
        <div className="flex-1 overflow-auto font-mono text-sm space-y-xs">
          {logs.slice(-maxLines).map((log) => (
            <div key={log.id} className="flex items-start gap-sm hover:bg-bg-hover p-xs rounded">
              <span className="text-xs text-muted w-16 shrink-0">
                {log.timestamp}
              </span>
              <span className={`w-4 text-center ${getLevelColor(log.level)}`}>
                {getLevelIcon(log.level)}
              </span>
              <span className="text-secondary flex-1 break-words">
                {log.message}
              </span>
            </div>
          ))}

          {logs.length === 0 && (
            <div className="text-center text-muted py-xl">
              Keine Logs vorhanden
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-lg pt-sm border-t border-border">
          <div className="flex justify-between text-xs text-muted">
            <span>Maximale Einträge: {maxLines}</span>
            <span>Aktualisiert: gerade eben</span>
          </div>
        </div>
      </div>
    );
  }
);

LogViewer.displayName = 'LogViewer';
