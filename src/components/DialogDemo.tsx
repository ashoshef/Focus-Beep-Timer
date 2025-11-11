import { Dialog } from '@headlessui/react'
import { useState } from 'react'

export default function DialogDemo() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            <button onClick={() => setIsOpen(true)}>Open modal</button>

            <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="dialog">
                <div className="dialog-backdrop" aria-hidden />
                <div className="dialog-panel">
                    <Dialog.Title>Focus Beep Timer</Dialog.Title>
                    <Dialog.Description>
                        Example Headless UI dialog (unstyled).
                    </Dialog.Description>

                    <p>Put your content and controls here.</p>

                    <div style={{ marginTop: 12 }}>
                        <button onClick={() => setIsOpen(false)}>Close</button>
                    </div>
                </div>
            </Dialog>
        </>
    )
}