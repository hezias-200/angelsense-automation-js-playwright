const fs = require('fs');
const path = require('path');
exports.Logger = class Logger {
    constructor() {
        this.logDir = path.join(__dirname, '..', 'logs');
        this.ensureLogDirectory();
    }

    static getInstance() {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }

    ensureLogDirectory() {
        if (!fs.existsSync(this.logDir)) {
            fs.mkdirSync(this.logDir, { recursive: true });
        }
    }

    getLogFileName() {
        const date = new Date();
        return `log_${date.toISOString().split('T')[0]}.log`;
    }

    formatMessage(level, message, data = {}) {
        const dataString = Object.keys(data).length ? `\nData: ${JSON.stringify(data, null, 2)}` : '';
        return `[${new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Jerusalem' }).replace(' ', 'T')}] [${level}] ${message}${dataString}\n`;
    }

    writeToFile(message) {
        const logFile = path.join(this.logDir, this.getLogFileName());
        fs.appendFileSync(logFile, message);
    }

    info(message, data = {}) {
        const formattedMessage = this.formatMessage('INFO', message, data);
        console.log(formattedMessage);
        this.writeToFile(formattedMessage);
    }

    error(message, data = {}) {
        const formattedMessage = this.formatMessage('ERROR', message, data);
        console.error(formattedMessage);
        this.writeToFile(formattedMessage);
    }

    debug(message, data = {}) {
        if (process.env.DEBUG) {
            const formattedMessage = this.formatMessage('DEBUG', message, data);
            console.debug(formattedMessage);
            this.writeToFile(formattedMessage);
        }
    }

    warn(message, data = {}) {
        const formattedMessage = this.formatMessage('WARN', message, data);
        console.warn(formattedMessage);
        this.writeToFile(formattedMessage);
    }
}

