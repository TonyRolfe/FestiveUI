import { useMemo, useState, type CSSProperties } from 'react';
import {
  HolidayProvider,
  useHoliday,
  useHolidayTheme,
  Button,
  ButtonGroup,
  TextInput,
  Checkbox,
  Switch,
  Badge,
  Alert,
  ProgressBar,
  Spinner,
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Tabs,
  Accordion,
  Table,
  GreetingBanner,
  GreetingCard,
  Countdown,
  CandleDisplay,
  AdventCalendar,
  ThemeScene,
  Effect,
  Wreath,
  Ornament,
  GiftBox,
  Tree,
  SnowGlobe,
  CssArt,
  HolidayIcon,
  resolveAmbientEffect,
} from '@festive-ui/react';
import { builtInThemes, iconCatalog, effects, artCatalog } from './catalogue';
import { DemoTile } from './DemoTile';
import { InstallChip } from './CopyBlock';
import { useThemeDemo } from './themeDemo';

function ThemeToolbar() {
  const { theme, mode, setTheme, setMode, decorations, setDecorations, animations, setAnimations } = useHoliday();
  const active = useHolidayTheme();

  return (
    <div className="fui-toolbar">
      <label className="fui-toolbar__field">
        <span>Theme</span>
        <select
          className="fui-select"
          value={theme}
          onChange={(event) => setTheme(event.target.value)}
          aria-label="Holiday theme"
        >
          {builtInThemes.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <label className="fui-toolbar__field">
        <span>Mode</span>
        <select className="fui-select" value={mode} onChange={(event) => setMode(event.target.value as 'light' | 'dark' | 'system')}>
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>
      <label className="fui-toolbar__field">
        <span>Decor</span>
        <select
          className="fui-select"
          value={decorations}
          onChange={(event) => setDecorations(event.target.value as typeof decorations)}
        >
          <option value="none">None</option>
          <option value="subtle">Subtle</option>
          <option value="moderate">Moderate</option>
          <option value="festive">Festive</option>
          <option value="extravagant">Extravagant</option>
        </select>
      </label>
      <label className="fui-toolbar__field">
        <span>Motion</span>
        <select
          className="fui-select"
          value={animations}
          onChange={(event) => setAnimations(event.target.value as typeof animations)}
        >
          <option value="disabled">Off</option>
          <option value="reduced">Reduced</option>
          <option value="enabled">Enabled</option>
          <option value="lively">Lively</option>
        </select>
      </label>
      {active?.note ? <p className="fui-toolbar__note">{active.note}</p> : null}
    </div>
  );
}

function Hero() {
  const { theme, remountKey } = useThemeDemo();
  return (
    <header className="fui-hero fui-fx-host">
      <ThemeScene key={remountKey} />
      <div className="fui-hero__inner">
        <p className="fui-hero__brand">FestiveUI</p>
        <h1 className="fui-hero__title">One application. Endless celebrations.</h1>
        <p className="fui-hero__lede">
          {theme
            ? `Live now: ${theme.name}. Holiday themes, accessible components, original icons, CSS effects and pure-CSS art — powered by cascade layers and design tokens.`
            : 'Holiday themes, accessible components, original icons, CSS effects and pure-CSS art — powered by cascade layers and design tokens.'}{' '}
          No Tailwind. No Bootstrap. Just CSS.
        </p>
        <div className="fui-hero__cta">
          <InstallChip command="npm install @festive-ui/react" />
          <ButtonLinkish href="#components">Browse live components</ButtonLinkish>
        </div>
        <p className="fui-hero__theme">{theme ? `Live theme: ${theme.name}` : null}</p>
      </div>
    </header>
  );
}

function ButtonLinkish({ href, children }: { href: string; children: string }) {
  return (
    <a className="fui-button fui-button--secondary" href={href}>
      <span className="fui-button__label">{children}</span>
    </a>
  );
}

function Stats() {
  return (
    <section className="fui-stats" aria-label="Framework size">
      <div>
        <strong>{builtInThemes.length}</strong>
        <span>holiday themes</span>
      </div>
      <div>
        <strong>{iconCatalog.length}</strong>
        <span>original icons</span>
      </div>
      <div>
        <strong>{effects.length}</strong>
        <span>CSS effects</span>
      </div>
      <div>
        <strong>{artCatalog.length}</strong>
        <span>CSS illustrations</span>
      </div>
    </section>
  );
}

function Install() {
  const { theme, themeId, copy } = useThemeDemo();
  const greeting = theme?.greeting ?? 'Season’s greetings';
  return (
    <section className="fui-section" id="install">
      <h2>Install in one line</h2>
      <p>Pull the React package for components and the provider, or compose the CSS packages yourself.</p>
      <div className="fui-install-grid">
        <pre className="fui-terminal">
          <code>{`npm install @festive-ui/react

import '@festive-ui/react/styles.css';
import { HolidayProvider, Button } from '@festive-ui/react';

<HolidayProvider theme="${themeId}" canvas>
  <Button variant="festive">${greeting}</Button>
</HolidayProvider>`}</code>
        </pre>
      </div>
      <p className="fui-section-note">{copy.greetingBody}</p>
    </section>
  );
}

function LiveGreeting() {
  const { theme, remountKey, copy } = useThemeDemo();
  return (
    <section className="fui-section fui-section--flush">
      <GreetingBanner
        eyebrow={theme?.group}
        body={theme?.description ?? copy.greetingBody}
        actions={
          <ButtonGroup>
            <Button variant="festive">Send wishes</Button>
            <Button variant="outline">Learn more</Button>
          </ButtonGroup>
        }
        atmosphere={<ThemeScene key={remountKey} effectLimit={2} showArt={false} />}
      />
    </section>
  );
}

function ComponentGallery() {
  const demo = useThemeDemo();
  const { theme, remountKey, copy, hasCandles, hasCalendar, hasCountdown, showEvergreenDecor, icons, art, ambient } =
    demo;
  const [openByTheme, setOpenByTheme] = useState<Record<string, number[]>>({});
  const openDays = openByTheme[demo.themeId] ?? [1];
  const setOpenDays = (next: number[]) => {
    setOpenByTheme((current) => ({ ...current, [demo.themeId]: next }));
  };

  const tableRows = useMemo(() => {
    if (!theme) {
      return [
        { symbol: '—', role: '—' },
        { symbol: '—', role: '—' },
      ];
    }
    return icons.slice(0, 4).map((name, index) => ({
      symbol: name,
      role: index === 0 ? 'Emblem' : 'Motif',
    }));
  }, [theme, icons]);

  const primaryArt = art[0];
  const effectNames = ambient.length > 0 ? ambient : (['snow'] as const);
  const primaryEffect = resolveAmbientEffect(effectNames[0] ?? 'snow');

  return (
    <section className="fui-section" id="components">
      <h2>Components, running live</h2>
      <p>
        Nothing below is a screenshot. Each tile follows <strong>{theme?.name ?? 'the active theme'}</strong> — same
        markup you can copy.
      </p>

      <div className="fui-demo-grid">
        <DemoTile
          title="Buttons"
          description="Primary through festive variants, with sizes and icon slots."
          code={`<Button variant="festive">${theme?.greeting ?? 'Happy holidays'}</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>`}
        >
          <ButtonGroup>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="accent">Accent</Button>
            <Button variant="festive">{theme?.greeting ?? 'Festive'}</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
          </ButtonGroup>
        </DemoTile>

        <DemoTile
          title="Inputs"
          description="Text fields, checkboxes and switches that inherit theme tokens."
          code={`<TextInput label="${copy.guestLabel}" placeholder="${copy.guestPlaceholder}" />
<Checkbox label="${copy.checkbox}" defaultChecked />
<Switch label="${copy.switchLabel}" defaultChecked />`}
        >
          <div className="fui-demo-stack">
            <TextInput label={copy.guestLabel} placeholder={copy.guestPlaceholder} />
            <Checkbox label={copy.checkbox} defaultChecked />
            <Switch label={copy.switchLabel} defaultChecked />
          </div>
        </DemoTile>

        <DemoTile
          title="Cards & badges"
          description="Raised surfaces with the theme stripe, plus compact status tags."
          code={`<Card striped>
  <CardHeader><CardTitle>${theme?.greeting ?? 'Happy holidays'}</CardTitle></CardHeader>
  <CardBody>${theme?.description ?? ''}</CardBody>
</Card>`}
        >
          <div className="fui-demo-stack">
            <Card striped>
              <CardHeader>
                <CardTitle>{theme?.greeting ?? 'Happy holidays'}</CardTitle>
              </CardHeader>
              <CardBody>{theme?.description}</CardBody>
            </Card>
            <div className="fui-demo-row">
              <Badge variant="success">Live</Badge>
              <Badge variant="info">{theme?.group ?? 'season'}</Badge>
              <Badge variant="warning">Tonight</Badge>
            </div>
          </div>
        </DemoTile>

        <DemoTile
          title="Feedback"
          description="Alerts and progress that stay readable across every theme."
          code={`<Alert variant="success" title="${copy.alertTitle}">${copy.alertBody}</Alert>
<ProgressBar value={72} label="${copy.progressLabel}" />
<Spinner label="${copy.spinnerLabel}" />`}
        >
          <div className="fui-demo-stack">
            <Alert variant="success" title={copy.alertTitle}>
              {copy.alertBody}
            </Alert>
            <ProgressBar value={72} label={copy.progressLabel} />
            <Spinner label={copy.spinnerLabel} />
          </div>
        </DemoTile>

        <DemoTile
          title="Tabs & accordion"
          description="Disclosure patterns built on accessible primitives."
          code={`<Tabs label="Gathering details" items={[{ id: 'menu', label: 'Menu', content: '…' }]} />
<Accordion items={[{ id: 'faq', title: 'Is this screenshot-free?', content: '…' }]} />`}
        >
          <div className="fui-demo-stack">
            <Tabs
              label="Gathering details"
              items={[
                { id: 'menu', label: 'Menu', content: copy.tabMenu },
                { id: 'music', label: 'Music', content: copy.tabMusic },
              ]}
            />
            <Accordion
              items={[
                { id: 'faq', title: 'Is this screenshot-free?', content: 'Yes. Every demo is live markup.' },
                {
                  id: 'theme',
                  title: 'Does the page follow the theme?',
                  content: 'Yes. Icons, art, candles, countdown and copy all read the active theme.',
                },
              ]}
            />
          </div>
        </DemoTile>

        <DemoTile
          title="Tables"
          description="Theme emblems as a small data table."
          code={`<Table
  columns={[
    { key: 'symbol', header: 'Symbol' },
    { key: 'role', header: 'Role' },
  ]}
  rows={theme.icons}
/>`}
        >
          <Table
            caption={`${theme?.name ?? 'Theme'} emblems`}
            columns={[
              { key: 'symbol', header: 'Symbol', rowHeader: true },
              { key: 'role', header: 'Role' },
            ]}
            rows={tableRows}
          />
        </DemoTile>

        {hasCountdown ? (
          <DemoTile
            title="Countdown"
            description={`Live timer for ${theme?.countdown?.label ?? 'the holiday'}.`}
            code={`<Countdown />`}
          >
            <Countdown key={remountKey} />
          </DemoTile>
        ) : null}

        {hasCandles ? (
          <DemoTile
            title="Candles"
            description={theme?.candles?.label ?? 'Theme candle arrangement.'}
            code={`<CandleDisplay />`}
          >
            <CandleDisplay key={remountKey} />
          </DemoTile>
        ) : null}

        {hasCalendar ? (
          <DemoTile
            title={theme?.calendar?.label ?? 'Calendar'}
            description="A door grid for this theme's counted sequence."
            code={`<AdventCalendar today={${demo.calendarToday}} />`}
          >
            <AdventCalendar
              key={remountKey}
              open={openDays}
              onOpenChange={setOpenDays}
              today={demo.calendarToday}
              reveals={Object.fromEntries(icons.slice(0, 3).map((name, index) => [index + 1, <HolidayIcon key={name} name={name} size={18} />]))}
            />
          </DemoTile>
        ) : null}

        <DemoTile
          title="Greeting card"
          description="A shareable card with CSS art from the active theme."
          code={`<GreetingCard striped art={<CssArt art="${primaryArt ?? 'lantern'}" size="8rem" />} />`}
        >
          <GreetingCard
            key={remountKey}
            striped
            art={primaryArt ? <CssArt art={primaryArt} size="8rem" /> : undefined}
            body={copy.cardBody}
            footer={<Button size="sm">Share</Button>}
          />
        </DemoTile>

        <DemoTile
          title="Decorations"
          description="Theme emblems and decorations that fit this holiday."
          code={
            showEvergreenDecor
              ? `<Wreath />\n<Ornament />\n<GiftBox />\n<Tree />`
              : icons
                  .slice(0, 4)
                  .map((name) => `<HolidayIcon name="${name}" />`)
                  .join('\n')
          }
        >
          <div className="fui-demo-row fui-demo-row--wrap">
            {showEvergreenDecor ? (
              <>
                <Wreath size="5.5rem" />
                <Ornament />
                <GiftBox size="4.5rem" />
                <Tree size="6.5rem" />
                <SnowGlobe size="7rem" scene={<HolidayIcon name={icons[0] ?? 'snowflake'} size={36} />} />
              </>
            ) : (
              icons.slice(0, 6).map((name) => (
                <span key={name} className="fui-demo-emblem" title={name}>
                  <HolidayIcon name={name} size={48} />
                </span>
              ))
            )}
            {art.slice(0, showEvergreenDecor ? 1 : 2).map((name) => (
              <CssArt key={name} art={name} size="6.5rem" />
            ))}
          </div>
        </DemoTile>

        <DemoTile
          title="Effects"
          description={`Ambient effects for ${theme?.name ?? 'this theme'}: ${effectNames.join(', ')}.`}
          code={`<div className="fui-fx-host">
  <Effect name="${primaryEffect}" />
</div>`}
        >
          <div key={remountKey} className="fui-fx-host fui-effect-stage">
            {effectNames.slice(0, 2).map((name) => (
              <Effect key={name} name={resolveAmbientEffect(name)} />
            ))}
            <div className="fui-effect-stage__panel">
              {theme?.name ?? 'Theme'} atmosphere
              {icons[0] ? (
                <>
                  {' '}
                  <HolidayIcon name={icons[0]} size={20} />
                </>
              ) : null}
            </div>
          </div>
        </DemoTile>
      </div>
    </section>
  );
}

function ThemesSection() {
  const { theme, setTheme } = useHoliday();
  return (
    <section className="fui-section" id="themes">
      <h2>One attribute changes the season</h2>
      <p>
        Themes are sets of custom properties. Pick one and this whole page follows — colours, icons, art, candles and
        ambient motion — because it reads the same tokens and metadata your app will.
      </p>
      <div className="fui-theme-grid">
        {builtInThemes.map((item) => (
          <button
            key={item.id}
            type="button"
            className="fui-theme-swatch"
            data-active={theme === item.id || undefined}
            onClick={() => setTheme(item.id)}
            style={
              {
                '--swatch-1': item.swatches[0],
                '--swatch-2': item.swatches[1],
                '--swatch-3': item.swatches[2],
                '--swatch-4': item.swatches[3],
              } as CSSProperties
            }
          >
            <span className="fui-theme-swatch__chips" aria-hidden="true" />
            <span className="fui-theme-swatch__name">{item.name}</span>
            <span className="fui-theme-swatch__desc">{item.description}</span>
          </button>
        ))}
      </div>
      <pre className="fui-terminal fui-terminal--compact">
        <code>{`<html data-festive-theme="${theme}" data-festive-mode="system">`}</code>
      </pre>
    </section>
  );
}

function IconsSection() {
  const { theme, icons } = useThemeDemo();
  return (
    <section className="fui-section" id="icons">
      <h2>
        {icons.length} icons for {theme?.name ?? 'this theme'}
      </h2>
      <p>
        Emblem set from the active theme. The library has {iconCatalog.length} original icons overall — outline, filled
        and multicolour.
      </p>
      <div className="fui-icon-grid">
        {icons.map((name) => (
          <div key={name} className="fui-icon-cell" title={name}>
            <HolidayIcon name={name} size={28} />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ArtSection() {
  const { theme, art } = useThemeDemo();
  const pieces = artCatalog.filter((item) => art.includes(item.name));
  return (
    <section className="fui-section" id="art">
      <h2>CSS art for {theme?.name ?? 'this theme'}</h2>
      <p>Illustrations suggested by the active theme. No images — just HTML structure and CSS.</p>
      <div className="fui-art-grid">
        {pieces.map((item) => (
          <figure key={item.name} className="fui-art-cell">
            <CssArt art={item.name} size="9rem" />
            <figcaption>{item.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function LayersNote() {
  return (
    <section className="fui-section" id="architecture">
      <h2>Small, layered, honest about motion</h2>
      <p>
        Styles live in cascade layers, so your own CSS wins without specificity fights. Decorative motion stops when
        the visitor asks for reduced motion — or when you flip the toolbar above. Changing theme, decor or motion
        remounts the atmosphere so animations restart cleanly.
      </p>
      <ul className="fui-layer-list">
        <li>reset → base → theme → components → utilities</li>
        <li>Tokens scope to <code>data-festive-*</code> attributes</li>
        <li>Enterprise mode keeps accents, calms surfaces</li>
      </ul>
    </section>
  );
}

function SiteFooter() {
  const { theme } = useThemeDemo();
  return (
    <footer className="fui-site-footer">
      <p>
        <strong>FestiveUI</strong> · MIT · v0.1.0 beta
        {theme ? ` · ${theme.name}` : null}
      </p>
      <p>Built for the IBM Austin Holiday CSS Challenge. Commit and publish when you are ready.</p>
    </footer>
  );
}

function Showcase() {
  return (
    <div className="fui-showcase">
      <main>
        <ThemeToolbar />
        <Hero />
        <Stats />
        <Install />
        <LiveGreeting />
        <ComponentGallery />
        <ThemesSection />
        <IconsSection />
        <ArtSection />
        <LayersNote />
      </main>
      <SiteFooter />
    </div>
  );
}

export function App() {
  return (
    <HolidayProvider
      theme="christmas-classic"
      mode="system"
      decorations="festive"
      animations="enabled"
      canvas
      tokens={{
        'font-display': '"Fraunces", "Iowan Old Style", Georgia, serif',
        'font-body': '"Source Sans 3", system-ui, sans-serif',
        'font-mono': '"JetBrains Mono", ui-monospace, monospace',
      }}
    >
      <Showcase />
    </HolidayProvider>
  );
}
