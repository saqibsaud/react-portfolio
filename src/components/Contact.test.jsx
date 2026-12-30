import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact, { buildMailto } from './Contact';

const data = { email: 'owner@example.com', contactmessage: 'Hello' };

const fillAndSend = async () => {
  render(<Contact data={data} />);
  await userEvent.type(screen.getByLabelText(/^Name/), 'Visitor');
  await userEvent.type(screen.getByLabelText(/^Email/), 'visitor@example.com');
  await userEvent.type(screen.getByLabelText(/^Message/), 'Fish & chips');
  await userEvent.click(screen.getByRole('button', { name: 'Send message' }));
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('posts the message to Netlify Forms and confirms it', async () => {
  const fetch = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal('fetch', fetch);
  await fillAndSend();
  expect(await screen.findByText(/message was sent/)).toBeTruthy();
  const body = new URLSearchParams(fetch.mock.calls[0][1].body);
  expect(body.get('form-name')).toBe('contact');
  expect(body.get('email')).toBe('visitor@example.com');
  expect(body.get('message')).toBe('Fish & chips');
});

it.each([
  ['the post is rejected', () => Promise.resolve({ ok: false, status: 404 })],
  ['the network is down', () => Promise.reject(new TypeError('offline'))],
])('keeps the text and offers email when %s', async (_, respond) => {
  vi.stubGlobal('fetch', vi.fn(respond));
  await fillAndSend();
  const link = await screen.findByRole('link', { name: /email it to me/ });
  expect(link.getAttribute('href')).toMatch(/^mailto:owner@example\.com\?/);
  expect(screen.getByLabelText(/^Message/).value).toBe('Fish & chips');
});

it('addresses the fallback email to the site owner and keeps special characters', () => {
  const url = buildMailto('owner@example.com', {
    name: 'Visitor',
    email: 'visitor@example.com',
    subject: 'Q&A #1',
    message: 'Fish & chips?\n100% yes',
  });
  const params = new URLSearchParams(url.split('?')[1]);
  expect(url.startsWith('mailto:owner@example.com?')).toBe(true);
  expect(params.get('subject')).toBe('Q&A #1');
  expect(params.get('body')).toBe('Fish & chips?\r\n100% yes\r\n\r\nFrom: Visitor <visitor@example.com>');
});
