import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('la page a le bon titre', async ({ page }) => {
  await expect(page).toHaveTitle('Portfolio de Josselin Fauconnier');
});

test('le h1 est visible et parle de présentation', async ({ page }) => {
  const titre = page.getByRole('heading', { level: 1 });

  await expect(titre).toBeVisible();
  await expect(titre).toContainText('Présentation');
});

test('la navigation contient 4 liens', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'Navigation sur le site' });

  await expect(nav.getByRole('link')).toHaveCount(4);
});

test('cliquer sur Projets mène à la section projets', async ({ page }) => {
  await page.getByRole('link', { name: 'Projets' }).click();

  await expect(page).toHaveURL(/#project$/);
});

test('les liens de contact sont corrects', async ({ page }) => {
  const linkedin = page.getByRole('link', { name: 'LinkedIn' });
  await expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/josselin-fauconnier-540231373/');
  await expect(linkedin).toHaveAttribute('target', '_blank');
  await expect(linkedin).toHaveAttribute('rel', 'noopener');

  const mail = page.getByRole('link', { name: 'Pour me contacter par mail' });
  await expect(mail).toHaveAttribute('href', /^mailto:/);
});
