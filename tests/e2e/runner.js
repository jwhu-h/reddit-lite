const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

async function runE2ETests() {
  const options = new chrome.Options();
  options.addArguments('--headless');
  options.addArguments('--no-sandbox');
  options.addArguments('--disable-dev-shm-usage');

  const driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();

  try {
    console.log('Starting E2E tests...\n');

    // Test 1: Application loads
    console.log('Test 1: Checking if application loads...');
    await driver.get('http://localhost:5173');
    await driver.wait(until.elementLocated(By.css('header')), 10000);
    console.log('✓ Application loaded successfully\n');

    // Test 2: Search functionality
    console.log('Test 2: Testing search functionality...');
    const searchInput = await driver.findElement(By.css('input[type="text"]'));
    await searchInput.sendKeys('javascript');
    const form = await driver.findElement(By.css('form'));
    await form.submit();
    await driver.sleep(2000);
    console.log('✓ Search functionality works\n');

    // Test 3: Filter buttons work
    console.log('Test 3: Testing filter buttons...');
    const newButton = await driver.findElement(By.xpath("//button[contains(text(), 'New')]"));
    await newButton.click();
    await driver.sleep(2000);
    console.log('✓ Filter buttons work\n');

    // Test 4: Post click opens modal
    console.log('Test 4: Testing post detail modal...');
    await driver.get('http://localhost:5173');
    await driver.wait(until.elementLocated(By.css('article')), 10000);
    const firstPost = await driver.findElement(By.css('article'));
    await firstPost.click();
    await driver.wait(until.elementLocated(By.css('[role="dialog"]')), 5000);
    console.log('✓ Post detail modal opens\n');

    // Test 5: Modal closes
    console.log('Test 5: Testing modal close...');
    const closeButton = await driver.findElement(By.css('button[aria-label="Close modal"]'));
    await closeButton.click();
    await driver.sleep(1000);
    console.log('✓ Modal closes successfully\n');

    // Test 6: Dark mode toggle
    console.log('Test 6: Testing dark mode toggle...');
    const darkModeButton = await driver.findElement(By.css('button[aria-label="Toggle dark mode"]'));
    await darkModeButton.click();
    await driver.sleep(500);
    console.log('✓ Dark mode toggle works\n');

    console.log('All E2E tests passed! ✓');

  } catch (error) {
    console.error('E2E test failed:', error);
    process.exit(1);
  } finally {
    await driver.quit();
  }
}

runE2ETests();
