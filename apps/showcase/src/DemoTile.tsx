import { useState, type ReactNode } from 'react';
import { Button } from '@festive-ui/react';
import { CopyBlock } from './CopyBlock';

export function DemoTile({
  title,
  description,
  code,
  children,
}: {
  title: string;
  description: string;
  code: string;
  children: ReactNode;
}) {
  const [showCode, setShowCode] = useState(false);

  return (
    <article className="fui-demo-tile">
      <header className="fui-demo-tile__header">
        <div>
          <h3 className="fui-demo-tile__title">{title}</h3>
          <p className="fui-demo-tile__desc">{description}</p>
        </div>
        <Button size="sm" variant="outline" type="button" onClick={() => setShowCode((value) => !value)}>
          {showCode ? 'Hide markup' : 'See the markup'}
        </Button>
      </header>
      <div className="fui-demo-tile__stage">{children}</div>
      {showCode ? <CopyBlock code={code} /> : null}
    </article>
  );
}
