// @ts-check
import { test, expect } from '@playwright/test';
// const {test, expect } = require('@playwright/test');
import {hello, helloWorld} from './demo/hello';
// const {hello, helloWorld} = require('./demo/hello');

test('My first test', async ({page}) => {
    await page.goto('https://google.ro')
    await expect(page).toHaveTitle('Google')
});


// console.log (hello());
// console.log (helloWorld());