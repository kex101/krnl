import React from 'react';
import { WebView } from 'react-native-webview';

export default function KrnlTerminalMobile() {
    return (
        <WebView
        originWhitelist={['*']}
        source={{ html: `
            <html>
            <body style="margin:0;background:black;color:white;font-family:monospace;">
            <pre id="term">Welcome to Krnl Mobile Terminal!\n$ </pre>
            <script>
            const term = document.getElementById('term');
            let buffer = '';
    document.addEventListener('keydown', e => {
        if(e.key==='Enter'){term.innerText += '\\n$ '; buffer='';}
        else if(e.key==='Backspace'){buffer=buffer.slice(0,-1); term.innerText=term.innerText.slice(0,-1);}
        else{buffer+=e.key; term.innerText+=e.key;}
    });
    </script>
    </body>
    </html>
    `}}
    style={{ flex: 1 }}
    />
    );
}
