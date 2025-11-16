// Krnl: Full Linux Command Simulator (200+ commands)
// This is a JS-based simulation; commands do not execute real binaries

const simulatedFS = {
    '/': ['home', 'usr', 'bin', 'etc', 'var', 'tmp', 'lib'],
    '/home': ['kex101'],
    '/home/kex101': ['Desktop', 'Documents', 'Downloads', 'Music', 'Videos']
};

let cwd = '/home/kex101';

export function execCommand(input, term) {
    const args = input.trim().split(/\s+/);
    const cmd = args[0].toLowerCase();

    const linuxCommands = new Set([
        // Core file commands
        'ls','cd','pwd','mkdir','rmdir','touch','rm','cp','mv','cat','echo','head','tail','less','more','find','stat','file','chmod','chown','ln','basename','dirname','readlink','realpath','tree','whoami','id','groups','hostname','date','uptime','cal',

        // Text manipulation
        'grep','sed','awk','sort','uniq','cut','wc','diff','cmp','comm','tr','paste','split','join','strings','head','tail','nl','fmt','rev','od','tee',

        // System info
        'uname','top','htop','ps','df','du','free','uptime','dmesg','mount','umount','lsblk','blkid','lscpu','lsusb','lspci','ip','ifconfig','ping','netstat','ss','traceroute','who','w','last','uptime','jobs','fg','bg','kill','killall',

        // Package managers (simulated)
        'apt','apt-get','yum','dnf','pacman','zypper','brew','port','snap','flatpak','pkg',

        // Networking
        'wget','curl','scp','rsync','ftp','sftp','telnet','ssh','nc','dig','nslookup','ping','traceroute',

        // Compression
        'tar','gzip','gunzip','bzip2','bunzip2','xz','unxz','zip','unzip','7z','7za','ar','cpio',

        // Shell operations
        'alias','unalias','export','env','printenv','set','unset','source','history','clear','exit',

        // Disk and fs operations
        'mount','umount','df','du','fsck','mkfs','sync','fdisk','parted','lsblk',

        // Process management
        'ps','top','htop','jobs','fg','bg','kill','killall','nice','renice','sleep','wait','uptime',

        // Misc
        'date','time','who','groups','id','uptime','hostname','uptime','cal','echo','yes','sleep',

        // Git
        'git','git-init','git-clone','git-add','git-commit','git-push','git-pull','git-status','git-log','git-branch','git-checkout','git-merge','git-rebase','git-reset','git-diff','git-tag',

        // Docker
        'docker','docker-run','docker-build','docker-pull','docker-push','docker-images','docker-ps','docker-stop','docker-rm','docker-network','docker-volume',

        // Node/npm
        'node','npm','npx','yarn','pnpm','node -v','npm -v','yarn -v','pnpm -v',

        // Python/pip
        'python','python3','pip','pip3','pip install','pip uninstall','pip list','pip freeze',

        // Editors
        'vim','nano','emacs','code','gedit','kate','micro',

        // Systemctl & service
        'systemctl','service','journalctl','shutdown','reboot','halt','poweroff','dmesg',

        // Misc Linux commands
        'clear','sleep','yes','watch','expr','bc','seq','date','factor','basename','dirname','uptime','hostname','who','id'
    ]);

    const packageManagers = ['apt','apt-get','yum','dnf','pacman','zypper','brew','snap','flatpak','pkg'];

    // Helper: simulate ls
    function ls() {
        if (simulatedFS[cwd]) term.writeln(simulatedFS[cwd].join('  '));
        else term.writeln('');
    }

    switch(cmd) {
        case 'help':
            term.writeln('Krnl Terminal Simulator - Available Commands:');
            term.writeln([...linuxCommands].sort().join(', '));
            break;

        case 'ls': ls(); break;

        case 'pwd': term.writeln(cwd); break;

        case 'cd':
            if (!args[1] || args[1] === '~') cwd = '/home/kex101';
            else if (args[1] === '/') cwd = '/';
            else if (simulatedFS[cwd] && simulatedFS[cwd].includes(args[1])) cwd = cwd + '/' + args[1];
            else term.writeln(`cd: ${args[1]}: No such file or directory`);
            break;

        case 'mkdir':
            if (!args[1]) term.writeln('mkdir: missing operand');
            else {
                if (!simulatedFS[cwd]) simulatedFS[cwd] = [];
                simulatedFS[cwd].push(args[1]);
                term.writeln(`mkdir: created directory '${args[1]}'`);
            }
            break;

        case 'touch':
            if (!args[1]) term.writeln('touch: missing file operand');
            else {
                if (!simulatedFS[cwd]) simulatedFS[cwd] = [];
                simulatedFS[cwd].push(args[1]);
                term.writeln(`touch: created file '${args[1]}'`);
            }
            break;

        case 'rm':
            if (!args[1]) term.writeln('rm: missing operand');
            else {
                if (simulatedFS[cwd]) {
                    const index = simulatedFS[cwd].indexOf(args[1]);
                    if (index >= 0) {
                        simulatedFS[cwd].splice(index, 1);
                        term.writeln(`rm: removed '${args[1]}'`);
                    } else term.writeln(`rm: cannot remove '${args[1]}': No such file or directory`);
                } else term.writeln(`rm: cannot remove '${args[1]}': No such file or directory`);
            }
            break;

        case 'echo': term.writeln(args.slice(1).join(' ')); break;

        case 'clear': term.clear(); break;

        case 'exit': term.writeln('Exiting Krnl Terminal...'); break;

        default:
            if (packageManagers.includes(cmd)) term.writeln(`Simulated package manager: ${input}`);
            else if (linuxCommands.has(cmd)) term.writeln(`${cmd}: simulated execution`);
            else term.writeln(`${cmd}: command not found`);
    }
}
