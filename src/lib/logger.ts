// Production logger utility
// Wraps console methods but allows future integration with Winston, Datadog, Sentry, etc.

export const logger = {
    info: (message: string, ...meta: any[]) => {
        if (process.env.NODE_ENV !== 'test') {
            console.info(`[INFO] ${new Date().toISOString()} - ${message}`, ...meta);
        }
    },
    warn: (message: string, ...meta: any[]) => {
        if (process.env.NODE_ENV !== 'test') {
            console.warn(`[WARN] ${new Date().toISOString()} - ${message}`, ...meta);
        }
    },
    error: (message: string, error?: any, ...meta: any[]) => {
        if (process.env.NODE_ENV !== 'test') {
            console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, error || '', ...meta);
        }
    },
    debug: (message: string, ...meta: any[]) => {
        if (process.env.NODE_ENV === 'development') {
            console.debug(`[DEBUG] ${new Date().toISOString()} - ${message}`, ...meta);
        }
    }
};
