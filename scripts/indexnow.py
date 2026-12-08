"""Отправка всех адресов из sitemap.xml в IndexNow (Bing, Яндекс, Seznam и др.).

Запуск после каждой новой статьи или страницы:
    python scripts/indexnow.py
"""
import json
import sys
import urllib.request
import xml.etree.ElementTree as ET

HOST = "vikashet.com"
KEY = "642ffd1ceabd4749b6eedaaab03abad1"
KEY_LOCATION = f"https://{HOST}/{KEY}.txt"
SITEMAP = f"https://{HOST}/sitemap.xml"
ENDPOINT = "https://api.indexnow.org/indexnow"
UA = {"User-Agent": "vikashet-indexnow/1.0"}


def get(url: str) -> bytes:
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return r.read()


def main() -> int:
    key_body = get(KEY_LOCATION).decode().strip()
    if key_body != KEY:
        print(f"Файл ключа не совпадает: {KEY_LOCATION}")
        return 1

    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    root = ET.fromstring(get(SITEMAP))
    urls = [el.text.strip() for el in root.findall(".//s:loc", ns) if el.text]
    if not urls:
        print("В sitemap нет адресов")
        return 1

    body = json.dumps({"host": HOST, "key": KEY, "keyLocation": KEY_LOCATION, "urlList": urls}).encode()
    req = urllib.request.Request(
        ENDPOINT, data=body, method="POST",
        headers={**UA, "Content-Type": "application/json; charset=utf-8"},
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            code = r.status
    except urllib.error.HTTPError as e:
        code = e.code
        print(e.read().decode(errors="replace")[:500])
    print(f"IndexNow: {len(urls)} адресов, ответ {code}")
    return 0 if code in (200, 202) else 1


if __name__ == "__main__":
    sys.exit(main())
