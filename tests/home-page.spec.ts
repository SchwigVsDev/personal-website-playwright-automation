import {test, expect} from '@playwright/test';

test('has title', async ({page}) => {
    await page.goto('https://www.mathew-schweigardt.com');

    await expect(page).toHaveTitle(/Mathew Schweigardt | Test Automation and Software Developer/);
});

test.describe('validate content', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('https://www.mathew-schweigardt.com');
    });

    test('hero content', async ({page}) => {
        await expect(page.getByText('Mathew Schweigardt')).toBeVisible();
        await expect(page.getByText('Software Development and Test Automation Specialist. ')).toBeVisible();
    });

    test.describe('skills section', () => {
        test('skills header', async ({page}) => {
            await expect(page.getByText('Skills')).toBeVisible();
        });

        test('test automation', async ({page}) => {
            await expect(page.getByRole('heading').filter({hasText: 'Test Automation'})).toBeVisible();
            await expect(page.getByRole('paragraph').filter({hasText: 'Primarily focused on Selenium using Java for testing web pages, coupled with Cucumber to provide easy to understand, plain-language Test Cases'})).toBeVisible();
        });

        test('api testing', async ({page}) => {
            await expect(page.getByRole('heading').filter({hasText: 'API Testing'})).toBeVisible();
            await expect(page.getByRole('paragraph').filter({hasText: 'Experience leveraging Postman to validate Payloads and Responses as well as maintaining virtualized services for aiding Performance Testing efforts'})).toBeVisible();
        });

        test('web development', async ({page}) => {
            await expect(page.getByRole('heading').filter({hasText: 'Web Development'})).toBeVisible();
            await expect(page.getByRole('paragraph').filter({hasText: 'Previously focused on Angular based projects, recently I began exploring headless Content Management System options and the React based Next.js'})).toBeVisible();
        });

        test('languages', async ({page}) => {
            await expect(page.getByRole('heading').filter({hasText: 'Programming Languages'})).toBeVisible();
            await expect(page.getByRole('paragraph').filter({hasText: 'Professional experience in Java, JavaScript, Typescript and Gherkin (Cucumber) with previous exposure and experience with C#, Python, SQL and C++'})).toBeVisible();
        });

        test('contact me cta', async ({page}) => {
            await expect(page.getByRole('heading').filter({hasText: 'Contact Me'})).toBeVisible();
            await expect(page.getByRole('paragraph').filter({hasText: 'Feel free to reach out for more information'})).toBeVisible();
        });
    });
});