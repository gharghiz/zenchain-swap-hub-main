import React from 'react';
import { AlertCircle, CheckCircle, Loader, ExternalLink } from 'lucide-react';

interface StatusDisplayProps {
  status: 'idle' | 'pending' | 'success' | 'error';
  message?: string;
  txHash?: string;
}

const StatusDisplay: React.FC<StatusDisplayProps> = ({ status, message, txHash }) => {
  if (status === 'idle') return null;

  const getStatusIcon = () => {
    switch (status) {
      case 'pending':
        return <Loader className="w-5 h-5 animate-spin text-warning" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-destructive" />;
      default:
        return null;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'pending':
        return 'border-warning/20 bg-warning/5';
      case 'success':
        return 'border-success/20 bg-success/5';
      case 'error':
        return 'border-destructive/20 bg-destructive/5';
      default:
        return 'border-card-border';
    }
  };

  return (
    <div className={`rounded-lg border p-4 ${getStatusColor()}`}>
      <div className="flex items-start gap-3">
        {getStatusIcon()}
        <div className="flex-1 space-y-2">
          <p className="text-sm font-medium">
            {message || 'Transaction in progress...'}
          </p>
          
          {txHash && (
            <div className="flex items-center gap-2">
              <a
                href={`https://zentrace.io/tx/${txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:text-primary-hover transition-colors flex items-center gap-1"
              >
                View on Explorer
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatusDisplay;