import { expect, type Locator, type Page, test } from '@playwright/test';

const placeholder = 'Search for a movie';

async function box(locator: Locator) {
  const bounds = await locator.boundingBox();
  if (!bounds) throw new Error(`Not on screen: ${locator}`);
  return bounds;
}

// Taps a point as a user would, so whatever is on top there receives it.
async function press(page: Page, x: number, y: number, hasTouch: boolean) {
  if (hasTouch) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page.getByPlaceholder(placeholder)).toBeVisible();
});

test('the app opens and the tab bar leads to Search', async ({ page }) => {
  await page.getByRole('tab').nth(1).click();
  await expect(page).toHaveURL(/\/search$/);
});

test('the background and logo are styled', async ({ page }) => {
  const width = page.viewportSize()!.width;
  await expect(page.getByTestId('home-screen')).toHaveCSS('background-color', 'rgb(3, 0, 20)');

  const art = await box(page.locator('img[src*="/bg."]'));
  expect(art).toMatchObject({ x: 0, y: 0, width });

  const logo = await box(page.locator('img[src*="/logo."]'));
  expect(logo).toMatchObject({ width: 48, height: 40 });
  expect(Math.abs(logo.x + logo.width / 2 - width / 2)).toBeLessThanOrEqual(2);
  const bar = await box(page.getByTestId('search-bar'));
  expect(logo.y + logo.height).toBeLessThanOrEqual(bar.y);
  expect(art.y + art.height).toBeGreaterThan(bar.y);
});

test('the search bar is a styled row', async ({ page }) => {
  const width = page.viewportSize()!.width;
  const searchBar = page.getByTestId('search-bar');
  await expect(searchBar).toHaveCSS('background-color', 'rgb(15, 13, 35)');
  await expect(searchBar).toHaveCSS('flex-direction', 'row');
  await expect(searchBar).toHaveCSS('border-radius', '9999px');

  const bar = await box(searchBar);
  expect(bar.x).toBe(20);
  expect(width - (bar.x + bar.width)).toBe(20);

  const icon = await box(searchBar.locator('img'));
  const input = page.getByPlaceholder(placeholder);
  const field = await box(input);
  expect(icon).toMatchObject({ width: 20, height: 20 });
  expect(icon.x + icon.width).toBeLessThanOrEqual(field.x);
  expect(field.x + field.width).toBeLessThanOrEqual(bar.x + bar.width);
  expect(await input.evaluate((el) => getComputedStyle(el, '::placeholder').color)).toBe(
    'rgb(168, 181, 219)',
  );

  // React Native Web tints an image with an SVG flood filter.
  await expect(searchBar.locator('svg feFlood, feFlood').first()).toHaveAttribute(
    'flood-color',
    /#ab8bff/i,
  );
});

test('the tab bar fits and highlights Home', async ({ page }) => {
  const viewport = page.viewportSize()!;
  const bar = await box(page.getByRole('tablist'));
  expect(bar.y + bar.height).toBeLessThanOrEqual(viewport.height);

  // The image's wrapper must stay inside the pill around it, which must stay inside the bar.
  const image = page.locator('img[src*="/highlight."]').first().locator('..');
  const pill = await box(image.locator('..'));
  expect(await box(image)).toEqual(pill);
  expect(pill.x).toBeGreaterThanOrEqual(bar.x);
  expect(pill.y).toBeGreaterThanOrEqual(bar.y);
  expect(pill.x + pill.width).toBeLessThanOrEqual(bar.x + bar.width);
  expect(pill.y + pill.height).toBeLessThanOrEqual(bar.y + bar.height);

  const label = page.getByText('Home', { exact: true });
  await expect(label).toHaveCSS('color', 'rgb(21, 19, 18)');
  const text = await box(label);
  expect(text.x).toBeGreaterThan(pill.x);
  expect(text.x + text.width).toBeLessThanOrEqual(pill.x + pill.width);

  // The other tabs keep their highlighted layer fully transparent.
  for (const name of ['search', 'saved', 'profile']) {
    const shown = await page.getByText(name, { exact: true }).evaluate((el) => {
      for (let node: Element | null = el; node; node = node.parentElement) {
        if (getComputedStyle(node).opacity === '0') return false;
      }
      return true;
    });
    expect(shown, `${name} label`).toBe(false);
  }

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

for (const target of ['text field', 'icon', 'right padding']) {
  test(`pressing the ${target} of the search bar opens Search, also a second time`, async ({
    page,
    hasTouch,
  }) => {
    for (let visit = 0; visit < 2; visit++) {
      const searchBar = page.getByTestId('search-bar');
      const bar = await box(searchBar);
      const part =
        target === 'text field'
          ? await box(page.getByPlaceholder(placeholder))
          : target === 'icon'
            ? await box(searchBar.locator('img'))
            : { x: bar.x + bar.width - 12, y: bar.y, width: 0, height: bar.height };
      await press(page, part.x + part.width / 2, part.y + part.height / 2, hasTouch);

      await expect(page).toHaveURL(/\/search$/);
      await expect(page.getByText('Search', { exact: true })).toBeVisible();
      await page.getByRole('tab').first().click();
      await expect(page.getByPlaceholder(placeholder)).toBeVisible();
    }
  });
}

// The narrowest common phone widths, which the two projects do not cover.
for (const width of [320, 360, 375]) {
  test(`the active tab highlight fits its icon and label at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });

    for (const [index, name] of ['Home', 'search', 'saved', 'profile'].entries()) {
      await page.getByRole('tab').nth(index).click();
      await expect(page.getByRole('tab').nth(index)).toHaveAttribute('aria-selected', 'true');

      const label = page.getByText(name, { exact: true });
      const highlight = label.locator('..');
      // Polls because the highlight fades and resizes into place after a tab change.
      await expect(async () => {
        const pill = await box(highlight);
        const icon = await box(highlight.locator('img:not([src*="/highlight."])'));
        const text = await box(label);
        // Stays clear of the rounded ends, not just inside the outer rectangle.
        expect(icon.x - pill.x, `${name} icon`).toBeGreaterThanOrEqual(6);
        expect(pill.x + pill.width - (text.x + text.width), `${name} label`).toBeGreaterThanOrEqual(6);
        expect(icon.x + icon.width).toBeLessThanOrEqual(text.x);
      }).toPass();
    }
  });
}
