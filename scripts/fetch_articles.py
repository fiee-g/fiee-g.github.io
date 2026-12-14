#!/usr/bin/python3
# -*- coding: utf-8 -*-
"""抓取半月谈文章正文，生成 js/articles.js（SHENLUN_ARTICLES）。
用法：/usr/bin/python3 scripts/fetch_articles.py
"""
import re, json, urllib.request, time

# (分类, 标题, 日期, 原文链接, id)
ARTICLES = [
    ("时事政策", "推动经济持续向新向优向好发展——从中央政治局会议看2027年经济工作奋进方向", "2026-12-08",
     "http://www.banyuetan.org/yw/detail/20261208/1000200033137441796694211892818814_1.html", "2027-econ-policy"),
    ("时事政策", "中共中央政治局召开会议 分析研究2027年经济工作 研究部署党风廉政建设和反腐败工作", "2026-12-07",
     "http://www.banyuetan.org/dyp/detail/20261207/1000200033135231796627269348716220_1.html", "politburo-2027"),
    ("时事政策", "莫让“权力余温”变成贪腐温床", "2026-12-02",
     "http://www.banyuetan.org/jrt/detail/20261202/1000200033134991796175679704666533_1.html", "power-after-retirement"),
    ("时事政策", "突出抓好新兴领域党的建设", "2026-12-04",
     "http://www.banyuetan.org/jrt/detail/20261204/1000200033134991796346963936774965_1.html", "party-new-fields"),
    ("基层治理", "家门口的河湖治得好不好，群众说了算", "2026-12-03",
     "http://www.banyuetan.org/pl/detail/20261203/1000200033136001796283387135681925_1.html", "rivers-lakes-governance"),
    ("基层治理", "白给我烘干塔我都不要，没地儿装！种粮大户晒粮难，卡在哪？", "2026-12-04",
     "http://www.banyuetan.org/pl/detail/20261204/1000200033136001796365288892702189_1.html", "grain-drying"),
    ("经济与社会", "当AI成为各大年度流行语的“共同关注”，我们应看到什么？", "2026-12-07",
     "http://www.banyuetan.org/pl/detail/20261207/1000200033136001796626387008715138_1.html", "ai-word-of-year"),
    ("经济与社会", "当祖辈不愿带娃，家务事谁来兜底", "2026-12-09",
     "http://m.banyuetan.org/jrt/detail/20261209/1000200033134991796800127350841435_1.html", "grandparents-childcare"),
    ("经济与社会", "全国资源枯竭城市转型发展观察", "2026-12-03",
     "http://www.banyuetan.org/dyp/detail/20261203/1000200033135231796279568424761198_1.html", "resource-exhausted-cities"),
    ("经济与社会", "不追风口追特色，不守摊子搭台子——江西县域经济观察", "2026-12-01",
     "http://www.banyuetan.org/jrt/detail/20261201/1000200033134991796088742269713361_1.html", "jiangxi-county-economy"),
    ("教育改革", "一首《割猪草》感动全网：山里的孩子们，需要怎样的教育？", "2026-12-07",
     "http://www.banyuetan.org/pl/detail/20261207/1000200033136001796626160274807043_1.html", "gezhucao-education"),
    ("教育改革", "警惕非法出版物新变种：“纸质短剧”绕开监管流入校园", "2026-12-04",
     "http://www.banyuetan.org/pl/detail/20261204/1000200033136001796365006946784833_1.html", "paper-short-drama"),
    ("申论素材", "少讲“预制话”，多讲“真心话”", "2026-11-30",
     "http://www.banyuetan.org/pl/detail/20261130/1000200033136001796007193792696034_1.html", "yuzhihua"),
    ("申论素材", "把禁区当“秘境”穿越，终要为任性买单", "2026-12-01",
     "http://www.banyuetan.org/pl/detail/20261201/1000200033136001796089392315650124_1.html", "jin-qu-mi-jing"),
]

def clean(text):
    t = re.sub(r"<[^>]+>", "", text)
    t = t.replace("&nbsp;", " ").replace("&amp;", "&").replace("&ldquo;", "“")\
         .replace("&rdquo;", "”").replace("&hellip;", "…").replace("&#39;", "'")
    t = t.replace("\u3000", " ").replace("\xa0", " ").replace("\u200b", "")
    t = re.sub(r"\s+", " ", t).strip()
    return t

def should_skip(t):
    if len(t) < 8:
        return True
    # 页面底部固定广告/导航
    if "《品读》" in t or "中国互联网禁毒公约" in t or "半月谈教育App" in t or "半月谈教育APP" in t:
        return True
    if t.startswith("理论达人") or "扫一扫" in t or "点击下载" in t or "客户端下载" in t:
        return True
    # 图片说明 / 图注 / 题图
    if "（无人机照片）" in t or "（受访者供图）" in t or "题图照片" in t or "新华社发" in t or "新华社记者" in t:
        return True
    if len(t) < 70 and ("摄" in t or "新华社" in t):
        return True
    # 署名 / 记者名单 / 版权信息
    if t.startswith("半月谈记者") or t.startswith("半月谈评论员") or t.startswith("文字记者") \
       or t.startswith("海报设计") or t.startswith("采写记者") or t.startswith("作者：") \
       or t.startswith("来源：") or t.startswith("责任编辑") or t.startswith("声明"):
        return True
    if "微信扫描二维码" in t or "PC版" in t or "不良信息举报" in t:
        return True
    return False

def fetch_body(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)"})
    html = urllib.request.urlopen(req, timeout=25).read().decode("utf-8", "ignore")
    paras = re.findall(r"<p[^>]*>(.*?)</p>", html, re.S)
    out = []
    for p in paras:
        t = clean(p)
        if should_skip(t):
            continue
        out.append(t)
    return out

result = []
for cat, title, date, url, aid in ARTICLES:
    body = []
    try:
        body = fetch_body(url)
    except Exception as e:
        print("FAIL", aid, repr(e))
    result.append({
        "id": aid, "title": title, "date": date, "category": cat,
        "url": url, "body": body,
    })
    print(f"{aid}\t{len(body)}段\t{title[:20]}")
    time.sleep(0.3)

js = "/* 上岸·申论专区 —— 文章正文数据（自动抓取自半月谈，勿手改） */\n"
js += "const SHENLUN_ARTICLES = " + json.dumps(result, ensure_ascii=False, indent=2) + ";\n"

with open("js/articles.js", "w", encoding="utf-8") as f:
    f.write(js)
print("written js/articles.js, total", len(result))
