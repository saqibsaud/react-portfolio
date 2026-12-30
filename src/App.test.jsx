import { existsSync, readFileSync } from 'node:fs';
import { render, within } from '@testing-library/react';
import App from './App';
import data from './data/resumeData.json';

it('shows every project with its description', () => {
  const { container } = render(<App />);
  const portfolio = within(container.querySelector('#portfolio'));
  data.projects.forEach(({ title, description }) => {
    expect(portfolio.getByRole('heading', { name: title })).toBeTruthy();
    expect(portfolio.getByText(description)).toBeTruthy();
  });
});

it('has every file the data refers to', () => {
  const files = [
    data.main.resumedownload,
    `images/${data.main.image}`,
    ...data.projects.map(({ image }) => `images/portfolio/${image}`),
  ];
  expect(files.filter((file) => !existsSync(`public/${file}`))).toEqual([]);
});

it('keeps the static Netlify form in step with the real one', () => {
  render(<App />);
  const names = (root) =>
    [...root.querySelectorAll('form[name=contact] [name]')].map((el) => el.name).filter((n) => n !== 'form-name');
  const page = new DOMParser().parseFromString(readFileSync('index.html', 'utf8'), 'text/html');
  expect(names(page)).toEqual(names(document));
});
