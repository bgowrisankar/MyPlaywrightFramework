/**
 * Logger Utility
 * Provides colored console logging for different log levels
 */

enum LogLevel {
  INFO = 'INFO',
  DEBUG = 'DEBUG',
  WARN = 'WARN',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS',
}

class Logger {
  private static readonly RESET = '\x1b[0m';
  private static readonly BRIGHT = '\x1b[1m';
  private static readonly DIM = '\x1b[2m';

  private static readonly FG_BLUE = '\x1b[34m';
  private static readonly FG_CYAN = '\x1b[36m';
  private static readonly FG_YELLOW = '\x1b[33m';
  private static readonly FG_RED = '\x1b[31m';
  private static readonly FG_GREEN = '\x1b[32m';

  private static readonly BG_RED = '\x1b[41m';
  private static readonly BG_YELLOW = '\x1b[43m';

  private static getTimestamp(): string {
    return new Date().toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  }

  private static formatMessage(level: LogLevel, message: string): string {
    const timestamp = this.getTimestamp();
    return `${this.BRIGHT}[${timestamp}]${this.RESET} ${level}: ${message}`;
  }

  static info(message: string): void {
    const msg = this.formatMessage(LogLevel.INFO, message);
    console.log(`${this.FG_BLUE}${msg}${this.RESET}`);
  }

  static debug(message: string): void {
    const msg = this.formatMessage(LogLevel.DEBUG, message);
    console.log(`${this.FG_CYAN}${msg}${this.RESET}`);
  }

  static warn(message: string): void {
    const msg = this.formatMessage(LogLevel.WARN, message);
    console.log(`${this.BG_YELLOW}${this.FG_RED}${msg}${this.RESET}`);
  }

  static error(message: string, error?: Error): void {
    const msg = this.formatMessage(LogLevel.ERROR, message);
    console.error(`${this.BG_RED}${this.BRIGHT}${msg}${this.RESET}`);
    if (error) {
      console.error(`${this.FG_RED}${error.message}${this.RESET}`);
      console.error(error.stack);
    }
  }

  static success(message: string): void {
    const msg = this.formatMessage(LogLevel.SUCCESS, message);
    console.log(`${this.FG_GREEN}${msg}${this.RESET}`);
  }

  static separator(): void {
    console.log(`${this.BRIGHT}${'='.repeat(60)}${this.RESET}`);
  }

  static section(title: string): void {
    this.separator();
    console.log(`${this.BRIGHT}${this.FG_CYAN}${title.toUpperCase()}${this.RESET}`);
    this.separator();
  }
}

export default Logger;
