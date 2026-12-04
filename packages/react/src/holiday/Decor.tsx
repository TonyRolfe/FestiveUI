import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cx } from '@festive-ui/core';
import { Effect } from '../effects/Effect';

export interface LightStringProps extends HTMLAttributes<HTMLDivElement> {
  /** Dense bulb spacing. */
  dense?: boolean;
  /** Hang along the bottom edge instead of the top. */
  bottom?: boolean;
}

/** A decorative string of twinkling lights. Prefer Atmosphere for full-scene ambience. */
export function LightString({ dense, bottom, className, ...rest }: LightStringProps) {
  return (
    <div
      className={cx('fui-lights', dense && 'fui-lights--dense', bottom && 'fui-lights--bottom', className)}
      aria-hidden="true"
      {...rest}
    >
      <Effect name="lights" modifiers={[dense ? 'fui-fx-lights--dense' : '', bottom ? 'fui-fx-lights--bottom' : ''].filter(Boolean)} />
    </div>
  );
}

export interface WreathProps extends HTMLAttributes<HTMLSpanElement> {
  size?: number | string;
}

/** A simple evergreen wreath with a bow. */
export function Wreath({ size, className, style, ...rest }: WreathProps) {
  const sized = sizeStyle('--fui-wreath-size', size, style);
  return (
    <span className={cx('fui-wreath', className)} style={sized} role="img" aria-label="Wreath" {...rest}>
      <span className="fui-wreath__ring" aria-hidden="true" />
      <span className="fui-wreath__bow" aria-hidden="true" />
    </span>
  );
}

export interface OrnamentProps extends HTMLAttributes<HTMLSpanElement> {
  size?: number | string;
  color?: string;
}

/** A hanging bauble ornament. */
export function Ornament({ size, color, className, style, ...rest }: OrnamentProps) {
  const sized = sizeStyle('--fui-ornament-size', size, style, color ? { '--fui-ornament-color': color } : undefined);
  return (
    <span className={cx('fui-ornament', className)} style={sized} role="img" aria-label="Ornament" {...rest}>
      <span className="fui-ornament__loop" aria-hidden="true" />
      <span className="fui-ornament__cap" aria-hidden="true" />
      <span className="fui-ornament__ball" aria-hidden="true" />
    </span>
  );
}

export type GarlandProps = HTMLAttributes<HTMLDivElement>;

/** A hanging evergreen garland strip. */
export function Garland({ className, ...rest }: GarlandProps) {
  return (
    <div className={cx('fui-garland', className)} aria-hidden="true" {...rest}>
      <Effect name="garland" />
    </div>
  );
}

export interface RibbonProps extends HTMLAttributes<HTMLSpanElement> {
  color?: string;
}

/** A gift-bow ribbon decoration. */
export function Ribbon({ color, className, style, ...rest }: RibbonProps) {
  const sized = color ? ({ ...style, '--fui-ribbon-color': color } as CSSProperties) : style;
  return (
    <span className={cx('fui-ribbon', className)} style={sized} role="img" aria-label="Ribbon" {...rest}>
      <span className="fui-ribbon__loop fui-ribbon__loop--left" aria-hidden="true" />
      <span className="fui-ribbon__loop fui-ribbon__loop--right" aria-hidden="true" />
      <span className="fui-ribbon__knot" aria-hidden="true" />
      <span className="fui-ribbon__tail fui-ribbon__tail--left" aria-hidden="true" />
      <span className="fui-ribbon__tail fui-ribbon__tail--right" aria-hidden="true" />
    </span>
  );
}

export interface FireplaceProps extends HTMLAttributes<HTMLDivElement> {
  /** Content inside the firebox (embers effect, stockings, …). */
  opening?: ReactNode;
  /** Text on the mantel. */
  mantel?: ReactNode;
}

/** A fireplace stage for embers, stockings and winter scenes. */
export function Fireplace({ opening, mantel, className, children, ...rest }: FireplaceProps) {
  return (
    <div className={cx('fui-fireplace', className)} {...rest}>
      <div className="fui-fireplace__opening">
        {opening}
        {children}
      </div>
      {mantel !== undefined && mantel !== null ? <div className="fui-fireplace__mantel">{mantel}</div> : null}
    </div>
  );
}

export type SnowBoxProps = HTMLAttributes<HTMLDivElement>;

/** A content box with a snow-capped top edge (pair with `fui-fx-snowcap` if desired). */
export function SnowBox({ className, children, ...rest }: SnowBoxProps) {
  return (
    <div className={cx('fui-snow-box fui-fx-snowcap', className)} {...rest}>
      {children}
    </div>
  );
}

export interface GiftBoxProps extends HTMLAttributes<HTMLSpanElement> {
  size?: number | string;
  color?: string;
  ribbon?: string;
}

/** A wrapped gift box with a bow. */
export function GiftBox({ size, color, ribbon, className, style, ...rest }: GiftBoxProps) {
  const extras: Record<string, string> = {};
  if (color) extras['--fui-gift-color'] = color;
  if (ribbon) extras['--fui-gift-ribbon'] = ribbon;
  const sized = sizeStyle('--fui-gift-size', size, style, extras);
  return (
    <span className={cx('fui-gift', className)} style={sized} role="img" aria-label="Gift" {...rest}>
      <span className="fui-gift__box" aria-hidden="true" />
      <span className="fui-gift__lid" aria-hidden="true" />
      <span className="fui-gift__ribbon-v" aria-hidden="true" />
      <span className="fui-gift__ribbon-h" aria-hidden="true" />
      <span className="fui-gift__bow" aria-hidden="true" />
    </span>
  );
}

export interface TreeProps extends HTMLAttributes<HTMLSpanElement> {
  size?: number | string;
}

/** A simple three-tier Christmas tree with a star. */
export function Tree({ size, className, style, ...rest }: TreeProps) {
  const sized = sizeStyle('--fui-tree-size', size, style);
  return (
    <span className={cx('fui-tree', className)} style={sized} role="img" aria-label="Christmas tree" {...rest}>
      <span className="fui-tree__star" aria-hidden="true" />
      <span className="fui-tree__tier fui-tree__tier--1" aria-hidden="true" />
      <span className="fui-tree__tier fui-tree__tier--2" aria-hidden="true" />
      <span className="fui-tree__tier fui-tree__tier--3" aria-hidden="true" />
      <span className="fui-tree__trunk" aria-hidden="true" />
    </span>
  );
}

export interface SnowGlobeProps extends HTMLAttributes<HTMLSpanElement> {
  size?: number | string;
  /** Scene inside the dome. */
  scene?: ReactNode;
}

/** A snow globe with an optional inner scene and falling snow. */
export function SnowGlobe({ size, scene, className, style, children, ...rest }: SnowGlobeProps) {
  const sized = sizeStyle('--fui-globe-size', size, style);
  return (
    <span className={cx('fui-snow-globe', className)} style={sized} role="img" aria-label="Snow globe" {...rest}>
      <span className="fui-snow-globe__dome">
        {scene}
        {children}
        <Effect name="snow" />
      </span>
      <span className="fui-snow-globe__base" aria-hidden="true" />
    </span>
  );
}

export type ConfettiStageProps = HTMLAttributes<HTMLDivElement>;

/** A positioned host that layers confetti over its children. */
export function ConfettiStage({ className, children, ...rest }: ConfettiStageProps) {
  return (
    <div className={cx('fui-confetti fui-fx-host', className)} {...rest}>
      <Effect name="confetti" />
      {children}
    </div>
  );
}

function sizeStyle(
  property: string,
  size: number | string | undefined,
  style: CSSProperties | undefined,
  extras?: Record<string, string>,
): CSSProperties | undefined {
  if (size === undefined && !extras) return style;
  return {
    ...style,
    ...extras,
    ...(size !== undefined ? { [property]: typeof size === 'number' ? `${size}px` : size } : null),
  } as CSSProperties;
}
