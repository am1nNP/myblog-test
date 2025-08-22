اجرا به‌صورت API روی لوکال (اختیاری)

نصب json-server (یک‌بار):

npm i -g json-server

اجرا:
json-server --watch data/db.json --port 4000

آدرس‌ها:
لیست: GET http://localhost:4000/articles

یک مورد: GET http://localhost:4000/articles/5

جست‌وجو: GET http://localhost:4000/articles?q=امنیتی
