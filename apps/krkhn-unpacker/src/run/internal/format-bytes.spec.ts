import { describe, expect, it } from 'vitest';

import { formatBytes } from './format-bytes';

describe('formatBytes', () => {
  it('should format 776 bytes as 776 B', () => {
    expect(formatBytes(776)).toBe('776 B');
  });

  it('should format 800 bytes as 800 B', () => {
    expect(formatBytes(800)).toBe('800 B');
  });

  it('should format 0 bytes as 0 B', () => {
    expect(formatBytes(0)).toBe('0 B');
  });

  it('should format 1000 bytes as 1 kB', () => {
    expect(formatBytes(1000)).toBe('1 kB');
  });

  it('should round kilobytes to one decimal place', () => {
    expect(formatBytes(1250)).toBe('1.3 kB');
  });

  it('should format 280001 bytes as 280 kB', () => {
    expect(formatBytes(280001)).toBe('280 kB');
  });

  it('should format 1481338 bytes as 1.5 MB', () => {
    expect(formatBytes(1481338)).toBe('1.5 MB');
  });

  it('should format 1056200000 bytes as 1056.2 MB', () => {
    expect(formatBytes(1056200000)).toBe('1056.2 MB');
  });

  it('should format 1000000 bytes as 1 MB', () => {
    expect(formatBytes(1e6)).toBe('1 MB');
  });
});
