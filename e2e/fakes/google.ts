import type { Page } from '@playwright/test';

export const SIGN_IN_BUTTON = 'Sign in with Google (e2e)';
export const PAY_BUTTON = 'Buy with Google Pay (e2e)';

/**
 * Replaces Google Sign-In and Google Pay with plain buttons. The client code
 * that handles their answers runs unchanged.
 */
export async function fakeGoogle(page: Page, email: string): Promise<void> {
    // The client still loads these scripts and waits for them.
    await page.route(/^https:\/\/(accounts|pay)\.google\.com\//, (route) =>
        route.fulfill({ contentType: 'text/javascript', body: '' })
    );
    await page.addInitScript(installFakeGoogle, {
        credential: `e2e:${email}`,
        signInLabel: SIGN_IN_BUTTON,
        payLabel: PAY_BUTTON,
    });
}

interface FakeOptions {
    credential: string;
    signInLabel: string;
    payLabel: string;
}

// Runs in the browser, so it can use nothing from outside its own body.
function installFakeGoogle({
    credential,
    signInLabel,
    payLabel,
}: FakeOptions): void {
    let signIn: (response: { credential: string }) => void = () => {};

    function button(label: string, onClick: (event: Event) => void) {
        const element = document.createElement('button');
        element.type = 'button';
        element.textContent = label;
        element.addEventListener('click', onClick);
        return element;
    }

    class PaymentsClient {
        createButton({ onClick }: { onClick: (event: Event) => void }) {
            return button(payLabel, onClick);
        }

        isReadyToPay() {
            return Promise.resolve({
                result: true,
                paymentMethodPresent: true,
            });
        }

        prefetchPaymentData() {}

        loadPaymentData() {
            return Promise.resolve({ apiVersion: 2, apiVersionMinor: 0 });
        }
    }

    const id = {
        initialize(options: { callback: typeof signIn }) {
            signIn = options.callback;
        },
        renderButton(parent: HTMLElement) {
            parent.replaceChildren(
                button(signInLabel, () => signIn({ credential }))
            );
        },
        prompt() {},
        cancel() {},
        disableAutoSelect() {},
    };

    Object.assign(window, {
        google: { accounts: { id }, payments: { api: { PaymentsClient } } },
    });
}
