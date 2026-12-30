# Builds the site and collects the files it serves into _site/ (used by Vercel; same list as .github/workflows/pages.yml).
set -e
python3 build.py
rm -rf _site && mkdir -p _site/src
cp -r index.html 404.html sw.js sitemap.xml assets content js m vendor design legal _site/
rm -rf _site/legal/src
cp src/app.css _site/src/
if [ -f robots.txt ]; then cp robots.txt _site/; fi
