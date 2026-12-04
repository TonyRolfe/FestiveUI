import { useMemo, useState } from 'react';
import type { HTMLAttributes, ReactNode, TableHTMLAttributes } from 'react';
import { cx } from '@festive-ui/core';

export type SortDirection = 'ascending' | 'descending';

export interface TableSort {
  key: string;
  direction: SortDirection;
}

export interface TableColumn<Row> {
  /** Unique key. Also the property read from each row unless `render` or `value` is given. */
  key: string;
  header: ReactNode;
  /** Text used for the stacked layout's cell labels. Defaults to `header` when that is a string. */
  label?: string;
  /** Right-align and use tabular figures. */
  numeric?: boolean;
  /** Let the user sort by this column. */
  sortable?: boolean;
  /** The value to sort by. Defaults to the row property named by `key`. */
  value?: (row: Row) => string | number | null | undefined;
  /** The cell content. Defaults to the row property named by `key`. */
  render?: (row: Row) => ReactNode;
  /** Render the cell as a row header (`<th scope="row">`). Use for the column that identifies the row. */
  rowHeader?: boolean;
}

export interface TableProps<Row> extends Omit<TableHTMLAttributes<HTMLTableElement>, 'children'> {
  columns: readonly TableColumn<Row>[];
  rows: readonly Row[];
  /** A caption naming the table. Strongly recommended. */
  caption?: ReactNode;
  /** Hide the caption visually while keeping it for assistive technology. */
  captionHidden?: boolean;
  /** A stable key for each row. Defaults to the row index. */
  getRowKey?: (row: Row, index: number) => string | number;
  striped?: boolean;
  /** Highlight the row under the pointer. */
  hover?: boolean;
  compact?: boolean;
  /** Turn each row into a labelled block when the table's container is narrow. */
  stack?: boolean;
  /** The sort, when controlled. */
  sort?: TableSort | null;
  /** The initial sort, when uncontrolled. */
  defaultSort?: TableSort | null;
  onSortChange?: (sort: TableSort | null) => void;
  /** Shown in place of rows when there are none. */
  empty?: ReactNode;
  /** Props for the scrolling wrapper around the table. */
  wrapProps?: HTMLAttributes<HTMLDivElement>;
}

function readValue<Row>(row: Row, column: TableColumn<Row>): string | number | null | undefined {
  if (column.value) return column.value(row);
  const raw = (row as Record<string, unknown>)[column.key];
  return typeof raw === 'number' || typeof raw === 'string' ? raw : raw == null ? null : String(raw);
}

function compare(a: string | number | null | undefined, b: string | number | null | undefined): number {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
}

/**
 * A data table with optional sorting and a stacked layout for narrow
 * containers. It renders real table markup; when stacking is enabled it also
 * states the table roles explicitly, because changing `display` would
 * otherwise remove table semantics in some browsers.
 */
export function Table<Row>({
  columns,
  rows,
  caption,
  captionHidden,
  getRowKey,
  striped,
  hover,
  compact,
  stack,
  sort,
  defaultSort = null,
  onSortChange,
  empty = 'Nothing to show.',
  wrapProps,
  className,
  ...rest
}: TableProps<Row>) {
  const [internal, setInternal] = useState<TableSort | null>(defaultSort);
  const active = sort === undefined ? internal : sort;

  const sorted = useMemo(() => {
    if (!active) return rows;
    const column = columns.find((item) => item.key === active.key);
    if (!column) return rows;
    const factor = active.direction === 'ascending' ? 1 : -1;
    return rows
      .map((row, index) => ({ row, index }))
      .sort((a, b) => factor * compare(readValue(a.row, column), readValue(b.row, column)) || a.index - b.index)
      .map((entry) => entry.row);
  }, [rows, columns, active]);

  const toggleSort = (key: string) => {
    const next: TableSort | null =
      active?.key !== key
        ? { key, direction: 'ascending' }
        : active.direction === 'ascending'
          ? { key, direction: 'descending' }
          : null;
    if (sort === undefined) setInternal(next);
    onSortChange?.(next);
  };

  // Explicit roles restore table semantics when CSS changes the display type.
  const role = (name: string) => (stack ? name : undefined);

  return (
    <div {...wrapProps} className={cx('fui-table-wrap', wrapProps?.className)}>
      <table
        role={role('table')}
        className={cx(
          'fui-table',
          striped && 'fui-table--striped',
          hover && 'fui-table--hover',
          compact && 'fui-table--compact',
          stack && 'fui-table--stack',
          className,
        )}
        {...rest}
      >
        {caption ? <caption className={captionHidden ? 'fui-sr-only' : undefined}>{caption}</caption> : null}
        <thead role={role('rowgroup')}>
          <tr role={role('row')}>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                role={role('columnheader')}
                className={column.numeric ? 'fui-table__numeric' : undefined}
                aria-sort={column.sortable ? (active?.key === column.key ? active.direction : 'none') : undefined}
              >
                {column.sortable ? (
                  <button type="button" className="fui-table__sort" onClick={() => toggleSort(column.key)}>
                    {column.header}
                  </button>
                ) : (
                  column.header
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role={role('rowgroup')}>
          {sorted.length === 0 ? (
            <tr role={role('row')}>
              <td role={role('cell')} colSpan={columns.length}>
                {empty}
              </td>
            </tr>
          ) : (
            sorted.map((row, index) => (
              <tr key={getRowKey ? getRowKey(row, index) : index} role={role('row')}>
                {columns.map((column) => {
                  const content = column.render
                    ? column.render(row)
                    : ((row as Record<string, unknown>)[column.key] as ReactNode);
                  const label = column.label ?? (typeof column.header === 'string' ? column.header : undefined);
                  const cellClass = column.numeric ? 'fui-table__numeric' : undefined;
                  return column.rowHeader ? (
                    <th key={column.key} scope="row" role={role('rowheader')} className={cellClass} data-label={label}>
                      {content}
                    </th>
                  ) : (
                    <td key={column.key} role={role('cell')} className={cellClass} data-label={label}>
                      {content}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
