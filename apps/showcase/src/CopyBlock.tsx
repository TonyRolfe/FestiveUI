import { useState } from 'react';
import { Button } from '@festive-ui/react';

export function CopyBlock({ code, label = 'Copy' }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fui-demo-code">
      <div className="fui-demo-code__bar">
        <span className="fui-demo-code__label">Markup</span>
        <Button size="sm" variant="ghost" type="button" onClick={onCopy}>
          {copied ? 'Copied' : label}
        </Button>
      </div>
      <pre className="fui-demo-code__pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function InstallChip({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button type="button" className="fui-install-chip" onClick={onCopy} aria-label={`Copy ${command}`}>
      <code>{command}</code>
      <span>{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}
