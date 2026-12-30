import { buildMailto } from './Contact';

const OWNER = 'owner@example.com';

it('addresses the message to the site owner, not the visitor', () => {
  const url = buildMailto(OWNER, {
    name: 'Visitor',
    email: 'visitor@example.com',
    subject: 'Hello',
    message: 'Hi there',
  });
  expect(url.startsWith('mailto:owner@example.com?')).toBe(true);
  expect(decodeURIComponent(url)).toContain('visitor@example.com');
});

it('keeps special characters intact', () => {
  const url = buildMailto(OWNER, {
    name: 'Visitor',
    email: 'visitor@example.com',
    subject: 'Q&A #1',
    message: 'Fish & chips?\n100% yes',
  });
  const params = new URLSearchParams(url.split('?')[1]);
  expect(params.get('subject')).toBe('Q&A #1');
  expect(params.get('body')).toContain('Fish & chips?\r\n100% yes');
});
