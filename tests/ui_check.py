"""画面の確認。実行: python3 tests/ui_check.py [画像の保存先]
エラーがないこと、見切れないこと、全段階を最後まで遊べること、記録が守られることを見る。"""
import functools, http.server, json, os, re, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../app/src/main/assets")
OUT = sys.argv[1] if len(sys.argv) > 1 else None
KEY = "osouji.house.v1"

class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{srv.server_port}/index.html"

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.environ.get("CHROME"), args=["--no-sandbox"])
    for name, w, h in [("phone", 360, 640), ("portrait", 800, 1232), ("landscape", 1280, 752)]:
        ctx = b.new_context(viewport={"width": w, "height": h}, has_touch=True)
        pg = ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" and "favicon" not in m.location.get("url", "") else None)
        pg.clock.install()

        def look(tag):
            over = pg.evaluate("""() => [...document.querySelectorAll('main *')].filter(e => e.getClientRects().length && !e.closest('svg,.boss,.foam') && (e.getBoundingClientRect().right > innerWidth + 1 || e.getBoundingClientRect().left < -1)).map(e => e.outerHTML.slice(0, 90))""")
            assert not over, (name, tag, over)
            if pg.is_visible("#play"):  # 遊ぶ画面は、スクロールなしで全部見える
                r = pg.evaluate("(()=>{const w=document.querySelector('#work');return [w.scrollHeight-w.clientHeight, document.documentElement.scrollHeight-innerHeight]})()")
                assert max(r) <= 1, (name, tag, r)
            if pg.is_visible('#duel'): assert pg.evaluate('document.documentElement.scrollHeight-innerHeight') <= 0 and pg.evaluate("document.querySelector('#paper').clientHeight") >= 200, (name, tag)
            if OUT: pg.screenshot(path=f"{OUT}/{name}_{tag}.png")
        def saved(): return pg.evaluate(f"localStorage.getItem('{KEY}')")
        def put(v): pg.evaluate("([k,v]) => localStorage.setItem(k,v)", [KEY, v]); pg.reload()
        def record(rooms, level, streak=0, fast=False, flag=False): return json.dumps({"v": 1, "rooms": rooms, "level": level, "streak": streak, "fast": fast, "flag": flag}, separators=(",", ":"))
        def typ(n):
            for d in str(n): pg.click(f'#pad [data-n="{d}"]')
        def steps():
            """画面の式から、手順の答えを logic.js で求める"""
            ten = pg.is_visible("#eqn")
            if ten: a, op, c = re.match(r"(\d+) ([+-]) (\d+)", pg.inner_text("#eqn")).groups()
            else:
                t = pg.evaluate("[...document.querySelectorAll('#col span')].map(e=>e.innerText.trim())")
                a, op, c = t[4] + t[5], t[6], t[7] + t[8]
            return pg.evaluate("([t,o,a,b])=>(t?o==='+'?make10:teen:o==='+'?colAdd:colSub)(a,b).steps.map(s=>[s.ans,!!s.yn])", [ten, op, int(a), int(c)])
        def solve(tag=None, wrong=0):
            ans = steps()
            for i, (x, yn) in enumerate(ans):
                assert pg.locator('#pad .yn').count() == (2 if yn else 0)
                if tag: look(f"{tag}_{i}")
                for m in range(wrong):
                    typ(1 - x if yn else str(x)[:-1] + str((x % 10 + 1) % 10))
                    assert pg.inner_text("#hint")
                    if m and x and not yn: assert pg.evaluate("[...document.querySelectorAll('.gr i')].filter(e=>e.textContent).length") == x
                    if tag: look(f"{tag}_{i}_miss{m + 1}")
                typ(x); pg.clock.run_for(300)
                if i == len(ans) - 1:
                    assert pg.evaluate("document.querySelector('#boss').className") == "boss hit bye"
                    if tag: look(f"{tag}_done")
                    typ(5); pg.clock.run_for(2000)  # 演出のあいだに押しても、次に影響しない
                else: pg.clock.run_for(800)

        pg.goto(URL); look("home"); assert saved() is None
        # 初めから1部屋。迷わず進むと段階が上がり、部屋が残る
        pg.click("#next"); solve("first"); assert json.loads(saved()) == {"v": 1, "rooms": [], "level": 1, "streak": 0, "fast": True, "flag": False}
        solve(); assert json.loads(saved())["level"] == 2; solve(); look("win")
        assert json.loads(saved()) == {"v": 1, "rooms": ["kitchen"], "level": 2, "streak": 0, "fast": True, "flag": False}
        pg.click("#again"); assert pg.is_visible("#play")
        assert pg.evaluate("appBack()") is True and pg.is_visible("#home"); assert pg.evaluate("appBack()") is False
        # 全段階。間違えても進め、段階が下がる
        ids = pg.evaluate("ROOMS.map(r=>r.id)")
        for lv in range(8):
            put(record(ids[:lv], lv)); pg.click("#next"); solve(f"lv{lv}", wrong=3)
            assert json.loads(saved())["level"] == max(0, lv - 1)
            for _ in range(2): solve()
            assert json.loads(saved())["rooms"] == ids[:lv + 1]; look(f"win{lv}")
        # 引き算は、くり下がりのあるときとないときの両方(乱数を固定して選ぶ)
        for lv in (2, 3, 6, 7):
            for tag, r in (("list", .9), ("alt", 0)):
                put(record([], lv)); pg.evaluate("r => { Math.random = () => r }", r); pg.click("#next"); solve(f"sub{lv}{tag}", wrong=2)
        # 8部屋そろうとお祝い。戻るボタンでも見逃さない。そのあとは好きな部屋を選べて、記録の部屋は増減しない
        for how in ("tap", "back"):
            put(record(ids[:7], 7)); pg.click("#next"); solve(); solve(); solve()
            assert pg.is_visible("#win") and pg.is_hidden("#again") and pg.inner_text("#thanks").startswith("冬のどんぐり")
            if how == "tap": look("win_last"); pg.click("#toHome")
            else: assert pg.evaluate("appBack()")
            assert pg.is_visible("#party"); look("party"); pg.click("#partyEnd"); assert pg.is_visible("#full") and pg.is_hidden("#next"); look("home_full")
            assert json.loads(saved())["rooms"] == ids
        for i in (2, 7):
            pg.click(f'[data-r="{i}"]'); solve(wrong=2); pg.click("#back"); assert pg.is_visible("#full") and json.loads(saved())["rooms"] == ids
            pg.click(f'[data-r="{i}"]'); solve(); solve(); solve(); assert pg.is_visible("#win") and pg.is_hidden("#again"); look("win_again")
            pg.click("#toHome"); assert pg.is_visible("#full") and json.loads(saved())["rooms"] == ids
        put(record(ids[:3], 2)); assert pg.locator("[data-r]").count() == 0
        # 前の版の記録(fast なし、9部屋以上)も、部屋を失わずに読める
        put(json.dumps({"v": 1, "rooms": ids + ids[:3], "level": 4, "streak": 1})); assert pg.is_visible("#full") and pg.is_hidden("#homeWarn"); pg.click('[data-r="0"]'); solve()
        assert json.loads(saved()) == {"v": 1, "rooms": ids + ids[:3], "level": 5, "streak": 0, "fast": True, "flag": False}
        # 親玉おばけ: 完成するまで出ない。紙に書けて、もどす、ぜんぶけす、画面の向きの変更ができる
        put(record(ids[:7], 7)); assert pg.is_hidden("#king")
        def ink(): return pg.evaluate("(()=>{const c=document.querySelector('#ink'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)n+=d[i]>0;return n})()")
        def stroke(pts):  # マス目の単位(横は中央が0)
            r = pg.evaluate("(()=>{const r=document.querySelector('#ink').getBoundingClientRect();return [r.left+r.width/2,r.top,Math.floor(r.height/4)]})()")
            for i, (x, y) in enumerate(pts):
                pg.mouse.move(r[0] + x * r[2], r[1] + y * r[2])
                if not i: pg.mouse.down()
            pg.mouse.up()
        def kans(): return pg.evaluate("t=>{const [a,o,b]=t.split(' ');return o==='+'?+a+ +b:a-b}", pg.inner_text("#keq"))
        def kty(n):
            for d in f"{n:02d}": pg.click(f'#kpad [data-n="{d}"]')
        put(record(ids, 7)); look("home_king"); pg.click("#king"); assert ink() == 0; look("duel_0")
        stroke([(-.2, 1.2), (.3, 1.2), (0, 1.8)]); one = ink(); assert one > 0; stroke([(-1.5, 3), (1.5, 3)]); two = ink(); assert two > one
        pg.click("#undo"); assert ink() == one; stroke([(.7, 1.2), (1.3, 1.8)])
        pg.set_viewport_size({"width": h, "height": max(w, 600)}); pg.wait_for_function("document.querySelector('#ink').width>0"); assert ink() > 0
        pg.set_viewport_size({"width": w, "height": h}); pg.wait_for_timeout(100); look("duel_ink")
        a = kans(); kty(a - 1 if a > 10 else a + 1); assert pg.get_attribute("#ktip", "class") == "bad" and ink() > 0 and pg.is_hidden("#khelp")  # 間違えても、書いた字は残る
        pg.click('#kpad [data-n="9"]'); pg.click("#kdel"); kty(a - 1 if a > 10 else a + 1); assert pg.is_visible("#khelp"); look("duel_miss2")
        pg.click("#wipe"); assert ink() == 0; stroke([(0, 1), (0, 2)]); kty(a); look("duel_hit"); kty(11); pg.clock.run_for(1600)
        assert ink() == 0 and pg.is_visible("#duel") and not json.loads(saved())["flag"]
        # 一緒に解いても1問に数え、段階は動かない
        a = kans()
        for _ in range(2): kty(a - 1 if a > 10 else a + 1)
        pg.click("#khelp"); assert pg.is_visible("#play"); look("together")
        for x, _ in steps(): typ(x); pg.clock.run_for(1000)
        pg.clock.run_for(600); assert pg.is_visible("#duel"); kty(kans()); assert json.loads(saved()) == json.loads(record(ids, 7, flag=True)); look("duel_bye")
        pg.clock.run_for(2200); assert pg.is_visible("#win"); look("win_king"); pg.click("#toHome"); assert pg.is_visible("#full"); look("home_flag")
        pg.click("#king"); kty(kans()); assert pg.evaluate("appBack()"); pg.clock.run_for(3000); assert pg.is_visible("#home")  # 途中で戻っても画面が変わらない
        pg.click('[data-r="1"]'); solve(); assert json.loads(saved())["flag"] is True
        # 旗のない記録を取り込んでも、旗は残る
        pg.click("#back"); pg.click("#goAdult"); pg.fill("#io", record(ids, 3)); pg.click("#take"); assert json.loads(saved()) == json.loads(record(ids, 3, flag=True))
        # 2けたの入力は、けして直せる
        put(record([], 0)); pg.click("#next"); a = [x for x, _ in steps()]; typ(a[0]); pg.clock.run_for(1000); typ(a[1]); pg.clock.run_for(1000)
        typ(9); pg.click("#del"); typ(a[2]); assert "bye" in pg.evaluate("document.querySelector('#boss').className")
        pg.click("#back"); pg.clock.run_for(3000); assert pg.is_visible("#home")  # 途中で戻っても、画面が勝手に変わらない
        # 書き出しと取り込み
        full = record(ids[:5], 4, 1); put(full); pg.click("#goAdult"); pg.click("#copy"); assert pg.input_value("#io") == full; look("adult")
        for bad in ("こわれた", "{}", '{"v":1,"rooms":[1],"level":0,"streak":0}', '{"v":1,"rooms":[]}'):
            pg.fill("#io", bad); pg.click("#take"); assert "読み取れません" in pg.inner_text("#ioMsg") and saved() == full
        pg.fill("#io", record(ids[:2], 1)); pg.click("#take"); assert "そのまま" in pg.inner_text("#ioMsg") and saved() == full
        pg.evaluate("localStorage.clear()"); pg.reload(); pg.click("#goAdult"); pg.fill("#io", full); pg.click("#take"); assert "5部屋" in pg.inner_text("#ioMsg") and saved() == full
        # 読めない記録は、遊んでも上書きしない。取り込むと元データを別に残して再開する
        broken = full[:-4]; put(broken); assert pg.is_visible("#homeWarn"); look("broken")
        pg.click("#next"); solve(); solve(); solve(); assert saved() == broken
        pg.click("#toHome"); pg.click("#goAdult"); pg.click("#copy"); assert pg.input_value("#io") == broken
        pg.fill("#io", full); pg.click("#take"); assert saved() == full and pg.evaluate("localStorage.getItem('osouji.house.broken')") == broken
        pg.click("#adultBack"); assert pg.is_hidden("#homeWarn")
        assert not errs, (name, errs); print(name, "OK"); ctx.close()
    b.close()
