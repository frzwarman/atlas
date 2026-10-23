import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import './dialogs.css'

let activeDialogs = 0
let previousOverflow = ''
let externalTrigger: HTMLElement | null = null

interface DialogProps {
  open: boolean
  onClose: () => void
  labelledBy: string
  children: ReactNode
  className?: string
}

export function Dialog({ open, onClose, labelledBy, children, className = '' }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const onCloseRef = useRef(onClose)
  const backdropPointer = useRef(false)
  onCloseRef.current = onClose

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !open) return
    const focused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    if (focused && focused !== document.body && !focused.closest('dialog')) externalTrigger = focused
    const previousFocus = externalTrigger
    if (activeDialogs === 0) {
      previousOverflow = document.documentElement.style.overflow
      document.documentElement.style.overflow = 'hidden'
      window.dispatchEvent(new Event('atlas:dialog-open'))
    }
    activeDialogs += 1
    if (!dialog.open) dialog.showModal()
    return () => {
      dialog.close()
      activeDialogs = Math.max(0, activeDialogs - 1)
      if (activeDialogs === 0) {
        document.documentElement.style.overflow = previousOverflow
        window.dispatchEvent(new Event('atlas:dialog-close'))
      }
      queueMicrotask(() => {
        if (!document.querySelector('dialog[open]')) {
          if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true })
          if (externalTrigger === previousFocus) externalTrigger = null
        }
      })
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className={`atlas-dialog ${className}`}
      aria-labelledby={labelledBy}
      data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); onCloseRef.current() }}
      onPointerDown={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        backdropPointer.current = event.target === event.currentTarget
          && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)
      }}
      onClick={() => {
        if (backdropPointer.current) onCloseRef.current()
        backdropPointer.current = false
      }}
    >
      <button type="button" className="atlas-dialog-close" onClick={onClose} aria-label="Close dialog"><X size={20} strokeWidth={1.5} /></button>
      {children}
    </dialog>
  )
}
