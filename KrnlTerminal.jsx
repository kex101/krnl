import React, { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Terminal } from 'xterm';
import 'xterm/css/xterm.css';
import { execCommand } from './commands';

export default function KrnlTerminal() {
    const termRef = useRef(null);

    useEffect(() => {
        const term = new Terminal({ rows: 30, cols: 100 });
        term.open(termRef.current);
        term.writeln('Welcome to Krnl Terminal!');
        term.write('$ ');

        let buffer = '';
    term.onKey(({ key, domEvent }) => {
        if (domEvent.key === 'Enter') {
            execCommand(buffer, term);
            buffer = '';
            term.write('\n$ ');
        } else if (domEvent.key === 'Backspace') {
            buffer = buffer.slice(0, -1);
            term.write('\b \b');
        } else {
            buffer += key;
            term.write(key);
        }
    });
    }, []);

    return <div ref={termRef} style={{ height: '100%', width: '100%' }} />;
}

// Render
const root = createRoot(document.getElementById('root'));
root.render(<KrnlTerminal />);
