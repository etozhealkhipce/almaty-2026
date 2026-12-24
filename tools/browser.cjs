// The browser for the tools that take pictures. Once: npm i --no-save playwright-core && npx playwright-core install chromium
//   const {launch}=require('./browser.cjs');const b=await launch()
// GPU=1 draws with the graphics card of this machine (fast, for people with one), otherwise in software. CHROME=/path/to/chrome takes a browser of your own.
const fs=require('fs'),os=require('os'),path=require('path');
let pw;try{pw=require('playwright-core')}catch{console.error('playwright-core is missing: npm i --no-save playwright-core && npx playwright-core install chromium');process.exit(1)}
function chrome(){if(process.env.CHROME)return process.env.CHROME;const own=pw.chromium.executablePath();if(own&&fs.existsSync(own))return own;
 // another version of the same browser will do
 const base=process.env.PLAYWRIGHT_BROWSERS_PATH||path.join(os.homedir(),'.cache/ms-playwright');if(!fs.existsSync(base))return undefined;
 return fs.readdirSync(base).filter(x=>/^chromium-/.test(x)).flatMap(d=>['chrome-linux64/chrome','chrome-linux/chrome'].map(p=>path.join(base,d,p))).filter(p=>fs.existsSync(p)).pop()}
const GPU=process.env.GPU==='1';
exports.launch=()=>pw.chromium.launch({executablePath:chrome(),headless:process.env.HEADED!=='1',args:GPU?['--enable-gpu','--ignore-gpu-blocklist']:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--ignore-gpu-blocklist']});
