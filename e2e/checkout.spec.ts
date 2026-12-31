// The prices and titles below come from seed.sql.
import { expect, test, type Page } from '@playwright/test';
import { fakeGoogle, PAY_BUTTON, SIGN_IN_BUTTON } from './fakes/google';

const ADD = { name: 'Add to cart' };
const REMOVE = { name: 'Remove from cart' };

async function addToCart(page: Page, slug: string): Promise<void> {
    await page.goto(`/item/${slug}`);
    await page.getByRole('button', ADD).click();
    await expect(page.getByRole('button', REMOVE)).toBeVisible();
}

async function expectCart(
    page: Page,
    count: number,
    total: string
): Promise<void> {
    await expect(
        page.getByText(
            `You have count of items: ${count}. Total price is ${total}.`
        )
    ).toBeVisible();
}

test('a visitor signs in, fills the cart and places an order', async ({
    page,
}) => {
    // A new shopper each run: no cart or orders left from earlier ones.
    await fakeGoogle(page, `shopper-${Date.now()}@example.com`);

    await test.step('adding while signed out asks to sign in', async () => {
        await page.goto('/item/e2e-print');
        await page.getByRole('button', ADD).click();
        await expect(page.getByText('Login with Google')).toBeVisible();
    });

    await test.step('signing in', async () => {
        await page.getByRole('button', { name: SIGN_IN_BUTTON }).click();
        await expect(page.getByText('Login with Google')).toBeHidden();
        // The click before signing in added nothing.
        await expect(page.getByRole('button', ADD)).toBeVisible();
    });

    await test.step('adding after signing in', async () => {
        await addToCart(page, 'e2e-print');
        await addToCart(page, 'e2e-original');
    });

    await test.step('the cart keeps its items and totals', async () => {
        await page.goto('/checkout');
        await expectCart(page, 2, '€144.00');
        await page.reload();
        await expectCart(page, 2, '€144.00');
    });

    await test.step('removing from the cart', async () => {
        await page.getByRole('button', { name: /^Cart You have/ }).click();
        // Items are listed in the order they were added.
        await page
            .getByRole('button', { name: 'delete', exact: true })
            .last()
            .click();
        await expectCart(page, 1, '€24.00');

        await addToCart(page, 'e2e-original');
        await page.goto('/checkout');
        await expectCart(page, 2, '€144.00');
    });

    await test.step('placing the order', async () => {
        await page.getByRole('button', { name: /^Address/ }).click();
        const country = page.getByRole('combobox', { name: 'Country' });
        await country.click();
        await page.getByRole('option', { name: 'Romania' }).click();
        await page.getByRole('textbox', { name: 'City' }).fill('Bucharest');
        await page
            .getByRole('textbox', { name: 'Address' })
            .fill('Test street 1');
        await page.getByRole('textbox', { name: 'Zipcode' }).fill('010011');
        // A new shopper has no address yet: the first choice must be kept.
        // Checked after leaving the field, which shows the typed text until then.
        await expect(country).toHaveValue('Romania');
        await page.getByRole('button', { name: PAY_BUTTON }).click();
        await expect(
            page.getByRole('heading', { name: 'Order Success' })
        ).toBeVisible();
    });

    await test.step('the order is listed as Ordered', async () => {
        await page.goto('/account/order');
        await expect(page.getByText('Order Ordered')).toBeVisible();
        await expect(page.getByText('€144.00')).toBeVisible();
    });

    await test.step('the cart is empty again', async () => {
        await page.goto('/checkout');
        await expect(page.getByText('Your cart is empty.')).toBeVisible();
    });
});

test('a failed cart request leaves the shopper able to sign in again', async ({
    page,
}) => {
    await fakeGoogle(page, `retry-${Date.now()}@example.com`);
    const createBasket = /\/api\/v1\/basket$/;
    await page.route(createBasket, (route) =>
        route.request().method() === 'POST' ? route.abort() : route.fallback()
    );

    await page.goto('/item/e2e-print');
    await page.getByRole('button', ADD).click();
    await page.getByRole('button', { name: SIGN_IN_BUTTON }).click();
    await expect(page.getByText(/Error fetching data/)).toBeVisible();
    // Without a cart the shopper is not signed in, and the popup stays.
    await expect(
        page.getByRole('button', { name: SIGN_IN_BUTTON })
    ).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem('auth'))).toBeNull();

    await page.unroute(createBasket);
    await page.getByRole('button', { name: SIGN_IN_BUTTON }).click();
    await expect(page.getByText('Login with Google')).toBeHidden();
    await page.getByRole('button', ADD).click();
    await expect(page.getByRole('button', REMOVE)).toBeVisible();
});
