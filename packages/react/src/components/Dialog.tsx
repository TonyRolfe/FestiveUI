import { useEffect, useId, useRef } from 'react';
import type { DialogHTMLAttributes, MouseEvent, ReactNode, SyntheticEvent } from 'react';
import { cx } from '@festive-ui/core';
import { Button } from './Button';
import type { ButtonVariant } from './Button';

export interface DialogProps extends Omit<DialogHTMLAttributes<HTMLDialogElement>, 'title' | 'open' | 'onClose'> {
  open: boolean;
  /** Called when the dialog asks to close: Escape, the close button or a click on the backdrop. */
  onClose: () => void;
  /** The dialog's heading and accessible name. */
  title: ReactNode;
  /** Buttons at the bottom. */
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** A band of the theme's stripes across the top. */
  festive?: boolean;
  /** Close when the backdrop is clicked. Defaults to true. Turn it off for dialogs with unsaved input. */
  closeOnBackdrop?: boolean;
  /** Hide the close button. Escape still closes the dialog. */
  hideClose?: boolean;
  /** Accessible name of the close button. Defaults to `Close`. */
  closeLabel?: string;
}

/**
 * A modal dialog built on the native `<dialog>` element, which provides the
 * focus trap, Escape handling, the backdrop and inertness of the page behind
 * it. Focus returns to the element that opened it.
 */
export function Dialog({
  open,
  onClose,
  title,
  footer,
  size = 'md',
  festive,
  closeOnBackdrop = true,
  hideClose,
  closeLabel = 'Close',
  className,
  children,
  ...rest
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = `fui-${useId()}-title`;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      // Environments without the modal API (very old browsers, some test DOMs) still show the dialog.
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    } else if (!open && dialog.open) {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    }
  }, [open]);

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    // Keep the dialog controlled: the parent decides whether it closes.
    event.preventDefault();
    onClose();
  };

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    // A click whose target is the dialog element itself landed on the backdrop.
    if (closeOnBackdrop && event.target === event.currentTarget) onClose();
  };

  return (
    // The dialog element handles Escape natively; the click handler only serves the backdrop.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      className={cx('fui-dialog', size !== 'md' && `fui-dialog--${size}`, festive && 'fui-dialog--festive', className)}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClose={() => {
        if (open) onClose();
      }}
      onClick={handleClick}
      {...rest}
    >
      <div className="fui-dialog__header">
        <h2 className="fui-dialog__title" id={titleId}>
          {title}
        </h2>
        {hideClose ? null : <button type="button" className="fui-close" aria-label={closeLabel} onClick={onClose} />}
      </div>
      <div className="fui-dialog__body">{children}</div>
      {footer ? <div className="fui-dialog__footer">{footer}</div> : null}
    </dialog>
  );
}

export interface ConfirmDialogProps extends Omit<DialogProps, 'footer' | 'onClose'> {
  onConfirm: () => void;
  onCancel: () => void;
  confirmLabel?: ReactNode;
  cancelLabel?: ReactNode;
  /** Style the confirm button for a destructive action. */
  danger?: boolean;
  /** Variant of the confirm button when not destructive. Defaults to `primary`. */
  confirmVariant?: ButtonVariant;
  /** Show the confirm button as busy and ignore further clicks. */
  loading?: boolean;
}

/**
 * Asks the user to confirm an action. Cancel comes first in the tab order
 * and receives initial focus, so a stray Enter never confirms something
 * destructive.
 */
export function ConfirmDialog({
  onConfirm,
  onCancel,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger,
  confirmVariant = 'primary',
  loading,
  size = 'sm',
  closeOnBackdrop = false,
  hideClose = true,
  children,
  ...rest
}: ConfirmDialogProps) {
  return (
    <Dialog
      role="alertdialog"
      size={size}
      closeOnBackdrop={closeOnBackdrop}
      hideClose={hideClose}
      onClose={onCancel}
      footer={
        <>
          {/* eslint-disable-next-line jsx-a11y/no-autofocus -- Focus placement inside a modal is the expected behaviour. */}
          <Button variant="ghost" onClick={onCancel} autoFocus>
            {cancelLabel}
          </Button>
          <Button variant={danger ? 'danger' : confirmVariant} onClick={onConfirm} loading={loading}>
            {confirmLabel}
          </Button>
        </>
      }
      {...rest}
    >
      {children}
    </Dialog>
  );
}
