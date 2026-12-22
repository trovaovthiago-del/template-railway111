const puppeteer = require('puppeteer');

(async () => {
    console.log("🚀 Iniciando navegador...");

    const browser = await puppeteer.launch({
        headless: 'new',
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox'
        ]
    });

    const page = await browser.newPage();
    
    console.log("🌐 Acessando walter.gg...");
    await page.goto('https://walter.gg', { waitUntil: 'networkidle2' });

    await page.evaluate(() => {
        console.log("✅ Template ativado SOMENTE no walter.gg!");
        
        const estilo = document.createElement('style');
        estilo.textContent = `
            body {
                background: #111 !important;
                color: #eee !important;
            }
        `;
        document.head.appendChild(estilo);
    });

    console.log("✅ Pronto! Template injetado no walter.gg!");

})();
