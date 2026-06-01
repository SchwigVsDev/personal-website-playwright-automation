import {test, expect} from '@playwright/test';

test('has title', async ({page}) => {
    await page.goto('https://www.mathew-schweigardt.com/test-automation');

    await expect(page).toHaveTitle(/Test Automation/);
});

test.describe('validate content', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('https://www.mathew-schweigardt.com/test-automation');
    });

    test('hero content', async ({page}) => {
        await expect(page.getByRole('heading').filter({hasText: 'Test Automation'})).toBeVisible();
    });

    test('experience', async ({page}) => {
        await expect(page.getByRole('heading').filter({hasText: 'Experience in Action'})).toBeVisible();
        await expect(page.getByRole('paragraph').filter({hasText: 'During my time at PNC Bank'})).toBeVisible();
    });

    test.describe('summary section', () => {
        test('summary header', async ({page}) => {
            await expect(page.getByRole('heading').filter({hasText: 'To Summerize:'})).toBeVisible();
        });

        test('communication', async ({page}) => {
            await expect(page.getByRole('heading').filter({hasText: 'Communication'})).toBeVisible();
            await expect(page.getByRole('paragraph').filter({hasText: 'Working with all members of a Development team is paramount to understanding and ensuring that tests accurately reflect the needs and requirements outlined by your Business oriented team members or your end-clients.'})).toBeVisible();
        });

        test('planning', async ({page}) => {
            await expect(page.getByRole('heading').filter({hasText: 'Planning & Design'})).toBeVisible();
            await expect(page.getByRole('paragraph').filter({hasText: 'The Test Requirements outlined in your Test Plans are accurate to the expected functionality of a given application. Your tests should include and cover as many scenarios as possible, even those that may seem outlandish or unlikely. Many times a user will find many different and unexpected ways to interact with an application.'})).toBeVisible();
        });

        test('development', async ({page}) => {
            await expect(page.getByRole('heading').filter({hasText: 'Development'})).toBeVisible();
            await expect(page.getByRole('paragraph').filter({hasText: 'Whether you hold the title of "Test Automation Engineer" or "Software Development Engineer in Test (SDET)" your main goal is to find the best and most efficient way to automate your tasks, spending less time manually evaluating an application and more time making the software tools work for you.'})).toBeVisible();
        });

        test('task', async ({page}) => {
            await expect(page.getByRole('heading').filter({hasText: 'Testing Tasks'})).toBeVisible();
            await expect(page.getByRole('paragraph').filter({hasText: 'Whether following the "Given-When-Then" format of BDD or a more loose format in USDD, your Testing Tasks should aim to be clear and concise, containing all information needed to complete and replicate a given Test (Manual or Automated).'})).toBeVisible();
        });
    });
});