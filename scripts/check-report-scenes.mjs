import { chromium } from "playwright-core";
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { strict as assert } from "node:assert";
import { resolve } from "node:path";

const base = "http://127.0.0.1:3000";
const coverOnly = process.argv.includes("--cover-only");
const out = resolve(process.argv[2] || "../local-check/retouch");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({channel: "chrome", headless: true});
try {
  const catalog = await browser.newPage();
  await catalog.goto(base + "/pets", {waitUntil:"domcontentloaded"});
  await catalog.waitForFunction(()=>[...document.querySelectorAll(".pets-cover h1 span")].some(el=>el.offsetWidth && getComputedStyle(el).backgroundColor !== "rgba(0, 0, 0, 0)"));
  const amber = await catalog.evaluate(()=>[...document.querySelectorAll(".pets-cover h1 span")].filter(el=>el.offsetWidth).map(el=>getComputedStyle(el).backgroundColor).find(c=>c && c !== "rgba(0, 0, 0, 0)"));
  console.log("Catalog",amber);
  assert.equal(amber,"rgb(245, 158, 11)");
  await catalog.close();
  const sizes = [[1440,900],[390,844],[768,1024],[320,640],[1280,720]];
  if (coverOnly) sizes.push([1920,1080]);
  for(const [width,height] of sizes) {
    for(const annual of (coverOnly ? [false] : [false,true])){
      const key = (annual ? "y" : "r")+width;
      const page = await browser.newPage({viewport:{width,height},reducedMotion:"no-preference",isMobile:width<600,hasTouch:width<600});
      await page.goto(base+"/reports"+(annual?"/2024":""),{waitUntil:"domcontentloaded"});
      await page.locator(annual ? ".reports-portrait" : ".poster-hug img").evaluate(i=>i.decode());
      await page.evaluate(()=>document.fonts.ready);
      await page.waitForTimeout(1700);
      await page.evaluate(()=>document.querySelector("nextjs-portal")?.setAttribute("hidden",""));
      const mark = await page.locator(".reports-cover h1 em").evaluate((el,annual)=>getComputedStyle(el,annual ? null : "::before").background,annual);
      assert.ok(mark.includes(amber),mark);
      assert.equal(await page.locator(".reports-key svg, .reports-curio svg, .reports-year-facts svg").count(),0);
      assert.equal(await page.locator(".yard,.reports-till,.route-home").count(),annual ? 0 : 3);
      assert.equal(await page.locator(".annual-calendar,.annual-homes,.annual-mail").count(),annual ? 3 : 0);
      assert.equal(await page.locator(".reports-page").evaluate(el=>getComputedStyle(el).getPropertyValue("--grid")), "");
      if(annual){
        assert.equal(await page.locator(".reports-portrait").getAttribute("src"),"/reports/studio/bobbi-autumn.webp");
        assert.deepEqual(await page.locator(".calendar-leaf b").allTextContents(),await page.locator(".annual-index b").allTextContents());
      }else{
        assert.equal(await page.locator(".reports-cover h1").textContent(),"Отчёты");
        const poster = page.locator(".shelter-poster img");
        // Natural image coordinates of the visible faces. Transparent portions of
        // the masks intentionally extend beyond the stage and underneath the copy.
        const faces = [
          ["portraits/belly", [[.39,.22],[.66,.57]]],
          ["studio/embrace", [[.65,.21],[.81,.18]]],
          ["portraits/smile", [[.54,.45]]],
          ["portraits/sunny", [[.46,.44]]],
          ["portraits/panda", [[.53,.39]]],
          ["portraits/kitten", [[.48,.5]]],
        ];
        assert.deepEqual(await poster.evaluateAll(imgs=>imgs.map(img=>img.getAttribute("src"))),
          faces.map(([name])=>"/reports/"+name+".jpg"));
        const actions = await page.locator(".reports-cover-links").boundingBox();
        const stage = await page.locator(".reports-stage").boundingBox();
        for (const [i,layer] of (await poster.all()).entries()) {
          assert.ok(await layer.getAttribute("alt"));
          assert.match(await layer.evaluate(img=>getComputedStyle(img).maskImage), /\.svg/);
          const box = await layer.boundingBox();
          for (const [x,y] of faces[i][1]) {
            const cx=box.x + box.width*x, cy=box.y + box.height*y;
            assert.ok(cy > actions.y + actions.height || cx < actions.x || cx > actions.x + actions.width,faces[i][0]);
            assert.ok(cx > 0 && cx < width && cy > 0 && cy < stage.y+stage.height,faces[i][0]);
          }
        }
        assert.equal(await page.locator(".reports-page :is(.reports-stage,.yard,.reports-till),footer").evaluateAll(
          els=>els.some(el=>getComputedStyle(el).backgroundImage.includes("paper-grain"))),false);
      }
      assert.ok(await page.locator(".shelter-poster img,.calendar-set img,.mail-set img").evaluateAll(async els=>{
        await Promise.all(els.map(el=>{el.loading="eager";return el.decode()}));
        return els.every(el=>Math.abs(el.clientWidth/el.clientHeight-el.naturalWidth/el.naturalHeight)<.025);
      }));
      assert.equal(await page.locator(".reports-snapshots").count(),0);
      if (annual) assert.equal(await page.locator(".reports-meadow > span").count(),3);
      else assert.match(await page.locator(".poster-hug img").evaluate(el=>getComputedStyle(el).maskImage),/embrace-mask/);
      assert.equal(await page.locator(".spread").count(), annual ? 1 : 0);
      assert.equal(await page.locator(".shelter-facts .fact").count(), annual ? 0 : 3);
      const capture = async (label, selector, progress) => {
        await page.locator(selector).first().evaluate((el,p)=>{
          const r=el.getBoundingClientRect();
          scrollTo({top:scrollY+r.top+(innerHeight+r.height)*p-innerHeight,behavior:"instant"});
        },progress);
        await page.waitForTimeout(500);
        await page.evaluate(()=>Promise.all([...document.images].filter(el=>{
          const r=el.getBoundingClientRect();
          return r.top < innerHeight && r.bottom > 0 && r.left < innerWidth && r.right > 0;
        }).map(el=>{el.loading="eager";return el.decode().catch(()=>{})})));
        const img=await page.screenshot({type:"jpeg",quality:94});
        const path=resolve(out,key+"-"+label);
        await sharp(img).jpeg({quality:95}).toFile(path+".jpg");
        await sharp(img).resize(width<600?240:width===768?360:630).jpeg({quality:90}).toFile(path+"-s.jpg");
      };
      await capture("0",".reports-cover",await page.evaluate(()=>innerHeight/(innerHeight+document.querySelector(".reports-cover").offsetHeight)));
      if (coverOnly) {
        const sheet = () => page.locator(".poster-hills").evaluate(el=>getComputedStyle(el).transform);
        const pack = () => page.locator(".poster-friends").evaluate(el=>getComputedStyle(el).transform);
        // Use the paw on the original, not the transparent margins of the photo.
        const paw = await page.locator(".friend-kitten").boundingBox();
        const ball = await page.locator(".field-ball").boundingBox();
        const pawX = paw.x + paw.width * 365 / 420;
        const pawY = paw.y + paw.height * 345 / 602;
        assert.ok(Math.abs(pawX - ball.x - ball.width / 2) < ball.width * .2);
        assert.ok(Math.abs(pawY - ball.y) < ball.height * .12);
        const toys = () => page.locator(".field-ball,.field-butterfly").evaluateAll(els =>
          els.map(el=>getComputedStyle(el).transform));
        const start = await toys();
        // The contour is traced against the bottom of spring.webp. A missing
        // mask can expose the whole landscape over the pets or hide the grass.
        const meadow = await page.locator(".field-grass").evaluate(async el => {
          const css = getComputedStyle(el);
          const urls = [css.backgroundImage, css.maskImage].map(value =>
            new URL(value.match(/url\("([^"]+)"\)/)[1]));
          const texture = new Image();
          texture.src = urls[0].href;
          await texture.decode();
          const mask = new Image();
          mask.src = urls[1].href;
          await mask.decode();
          return [urls[0].pathname, texture.naturalWidth, texture.naturalHeight, urls[1].pathname];
        });
        assert.deepEqual(meadow, ["/reports/studio/spring.webp",1536,1024,"/reports/portraits/grass-edge.svg"]);
        const firstPack = await pack();
        const firstFrame = await sheet();
        // Compare in local coordinates so scrolling and push-in alone can't pass.
        await page.evaluate(()=>scrollTo({
          top:Math.min(innerHeight,document.querySelector(".reports-cover").offsetHeight)*.39,
          behavior:"instant",
        }));
        await page.waitForTimeout(300);
        const travel = await page.locator(".field-ball,.field-butterfly").evaluateAll(els =>
          els.map(el=>new DOMMatrixReadOnly(getComputedStyle(el).transform).m41));
        assert.ok(travel[0] > width*.1 && travel[1] > 0, "ball and butterfly leave the starting position");
        await capture("exit",".reports-cover",.68);
        assert.notEqual(await sheet(),firstFrame);
        assert.notEqual(await pack(),firstPack);
        await page.evaluate(()=>scrollTo({top:0,behavior:"instant"}));
        await page.waitForTimeout(300);
        assert.equal(await sheet(),firstFrame);
        assert.equal(await pack(),firstPack);
        assert.deepEqual(await toys(),start);
        await page.emulateMedia({reducedMotion:"reduce"});
        await capture("still",".reports-cover",.68);
        assert.equal(await sheet(),"none");
        assert.equal(await pack(), "none");
        assert.deepEqual(await toys(),["none","none"]);
        assert.ok(await page.evaluate(()=>document.body.scrollWidth <= innerWidth));
        console.log(key,"cover ok");
        await page.close();
        continue;
      }
      const first=annual ? ".annual-calendar" : ".yard";
      const position=()=>page.locator(annual ? ".calendar-leaf:first-child" : ".yard-guide")
        .evaluate((el,annual)=>annual ? getComputedStyle(el).transform : getComputedStyle(el).translate,annual);
      await capture("approach",first,.35);
      const approach=await position();
      await capture("count",first,annual ? .5 : .57);
      assert.notEqual(await position(),approach);
      await capture("back",first,.35);
      assert.equal(approach,await position());
      if (!annual && width >= 841) {
        for (const [label,p,index] of [["gate",.40,0],["waiting",.50,1],["settled",.61,2],["backgate",.40,0]]) {
          await capture(label,".yard",p);
          const visible = await page.locator(".yard-reading").evaluateAll(els=>els.map(el=>{
            const r = el.getBoundingClientRect();
            return getComputedStyle(el).opacity === "1" && r.top >= 0 && r.bottom <= innerHeight;
          }));
          assert.deepEqual(visible,[0,1,2].map(n => n===index));
        }
      }
      if(annual){
        await capture("dec",first,.64);
        await capture("home",".annual-homes",.5);
        const letter=()=>page.locator(".mail-slot i:nth-child(2)").evaluate(el=>getComputedStyle(el).transform);
        await capture("mail",".annual-mail",.445);
        const flight=await letter();
        await capture("cash",".annual-mail",.59);
        assert.notEqual(await letter(),flight);
        await capture("rewind",".annual-mail",.445);
        assert.equal(await letter(),flight);
      }else{
        await capture("intake",".reports-total",.5);
        await capture("route",".route-home",width<760?.55:.50);
        await capture("coin",".reports-till",width<860?.38:.50);
        await capture("balance",".reports-till",width<860?.51:.664);
        const income = await page.locator(".reports-till-sum b").textContent();
        await capture("rewind-coin",".reports-till",width<860?.34:.38);
        assert.equal(await page.locator(".reports-till-sum b").textContent(), income);
        await capture("gallery",".reports-moments",.5);
        const journalPosition=()=>page.locator(".journal-step,.journal-print,.journal-strip,.reports-census").evaluateAll(els=>
          els.map(el=>Math.round(el.getBoundingClientRect().top + scrollY)));
        const positions=await journalPosition();
        assert.ok(await page.locator(".journal-print .swiper,.journal-strip button").evaluateAll(els=>
          els.every(el=>Math.abs(el.offsetWidth-el.offsetHeight)<=1 && getComputedStyle(el).borderRadius==="50%")));
        assert.ok(await page.evaluate(()=>Math.abs(document.querySelector(".reports-moments").getBoundingClientRect().top -
          document.querySelector(".shelter-facts").getBoundingClientRect().bottom + parseFloat(getComputedStyle(document.querySelector(".shelter-facts")).paddingBottom))<2));
        const news=()=>page.locator(".journal-story a").getAttribute("href");
        const start=await news();
        await page.locator(".journal-step button").last().click();
        await page.waitForTimeout(500);
        assert.notEqual(await news(),start);
        for (const thumb of await page.locator(".journal-strip button").all()) {
          await thumb.press("Enter");
          await page.waitForTimeout(50);
          assert.equal(await thumb.getAttribute("aria-pressed"),"true");
          assert.deepEqual(await journalPosition(),positions);
        }
        await page.locator(".journal-strip button").first().press("Enter");
        await page.waitForTimeout(500);
        assert.equal(await news(),start);
      }
      for (const index of [1,2,0]) {
        const button = page.locator(".population-options button").nth(index);
        await button.evaluate(e=>e.scrollIntoView({block:"center",behavior:"instant"}));
        await button.click();
        assert.equal(await button.getAttribute("aria-pressed"), "true");
      }
      await capture("composition",".reports-charts",.5);
      if (annual) await capture("spending",".reports-spending",.5);
      if (annual) {
        await capture("album",".spread",.5);
      } else if (width > 900 && height >= 700) {
        for(const [scene,progress] of [["wait",.32],["seasons",.5],["photos",.66],["wait",.32]]) {
          await capture(scene,".shelter-facts",progress);
          // Both tracks move in the same transition. Offscreen slides are
          // clipped by their tracks, so viewport bounds alone aren't enough.
          await page.locator(".facts-stage").evaluate(el => Promise.all(
            el.getAnimations({subtree:true}).filter(a => a instanceof CSSTransition).map(a => a.finished)
          ));
          const visible = await page.locator(".facts-stage").evaluate(stage => {
            const inside = (container, selector, key) => {
              const box = stage.querySelector(container).getBoundingClientRect();
              return [...stage.querySelectorAll(selector)].filter(el => {
                const r = el.getBoundingClientRect();
                return getComputedStyle(el).opacity === "1" && r.top >= -1 && r.bottom <= innerHeight + 1
                  && r.top >= box.top - 1 && r.bottom <= box.bottom + 1
                  && r.left >= box.left - 1 && r.right <= box.right + 1;
              }).map(el => el.closest("[data-" + key + "]").dataset[key]);
            };
            return [inside(".facts-text", ".fact-copy", "scene"), inside(".facts-panorama", ".fact-art", "art")];
          });
          assert.deepEqual(visible,[[scene],[scene]]);
        }
      } else {
        for (const scene of ["wait","seasons","photos"]) await capture(scene,'[data-scene="'+scene+'"]',.5);
      }
      assert.ok(await page.evaluate(()=>document.body.scrollWidth <= innerWidth));
      console.log(key,"ok");
      await page.close();
    }
  }
} finally { await browser.close(); }
