import {test, expect} from '@playwright/test';

test.describe('navigation', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('https://www.mathew-schweigardt.com');
    });

    test('landing page', async ({page}) => {
        await expect(page).toHaveURL('https://www.mathew-schweigardt.com');
    });

    test('navigation bar', async ({page}) => {
        await page.locator('//nav/a[text()=\'Contact\']').click();
        await expect(page).toHaveURL('https://www.mathew-schweigardt.com/contact');

        await page.getByRole('link', {name: 'Home'}).filter({hasText: 'Home'}).click();
        await expect(page).toHaveURL('https://www.mathew-schweigardt.com/home');
    });

    test('test automation more', async ({page}) => {
        await page.getByRole('link').filter({hasText: 'More'}).click();
        await expect(page).toHaveURL('https://www.mathew-schweigardt.com/test-automation');
    });

    test('contact me cta', async ({page}) => {
        await page.locator('//div/a[text()=\'Contact\']').click();
        await expect(page).toHaveURL('https://www.mathew-schweigardt.com/contact');
    });

    test.describe('footer social media links', () => {
        test('linkedin', async ({page}) => {
            await page.getByRole('link').filter({hasText: 'LinkedIn'}).click();
            // await expect(page).toHaveURL('https://www.linkedin.com/in/mathew-schweigardt/');
            await expect(page).toHaveURL(/^https:\/\/www.linkedin.com\//);
        });

        test('github', async ({page, context}) => {
            const pagePromise = context.waitForEvent('page');
            await page.getByRole('link').filter({hasText: 'GitHub'}).click();

            const nextPAge = await pagePromise;
            await expect(nextPAge).toHaveURL('https://github.com/SchwigVsDev');
        });
    });
});