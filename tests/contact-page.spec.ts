import { test, expect } from '@playwright/test';

test('has title', async({page}) => {
    await page.goto('https://www.mathew-schweigardt.com/contact');

    await expect(page).toHaveTitle(/Contact | Feel Free to Send Me Your Contact Information/)
});

test('submit contact form', async({page}) => {
    await page.goto('https://www.mathew-schweigardt.com/contact');

    await page.getByLabel('Full Name').fill('John Doe');

    await page.getByLabel('Email').fill('johndoe@example.com');

    await page.getByLabel('Phone').fill('5555097902');

    await page.getByLabel('Message').fill('This is a test message using Playwright Test Automation');

    await page.getByRole('button', {name: 'Submit'}).click();

    await expect(page.getByText('The contact form has been submitted successfully.')).toBeVisible();
});