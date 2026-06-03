# Jiale Lin

Academic homepage for Jiale Lin, built with the
[al-folio](https://github.com/alshedivat/al-folio) Jekyll theme and intended for
publication at <https://jialelin2007.github.io>.

## Structure

- `_pages/about.md`: homepage biography, profile block, news, and selected publications
- `_pages/publications.md`: publications page wrapper
- `_pages/cv.md`: CV placeholder page
- `_pages/news.md`: news archive page
- `_bibliography/papers.bib`: BibTeX entries for publications
- `_news/`: dated homepage/news updates
- `_data/socials.yml`: social links rendered by `jekyll-socials`
- `_includes/header.liquid`: local navbar/search override
- `_layouts/about.liquid`: local homepage section-title override
- `_layouts/bib.liquid`: local publication entry override
- `assets/css/main.scss`: local style overrides
- `assets/img/`: profile and research images

## Local Preview

On Ubuntu/Linux, install the native build dependencies first. `ruby-dev` is
needed by gems with native extensions such as `fast-stemmer`.

```bash
sudo apt-get install ruby-dev build-essential imagemagick
gem install bundler
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve --host 127.0.0.1 --port 4000
```

On Debian/Ubuntu, the Bundler executable may be named `bundle3.2`. In that case,
replace `bundle` with `bundle3.2` in the commands above.

Then open <http://127.0.0.1:4000>.

## Publish

Push this repository to `jialelin2007/jialelin2007.github.io`. The included
GitHub Actions workflow builds the Jekyll site and deploys the generated output
to GitHub Pages.

For a user site, `_config.yml` should keep:

```yaml
url: https://jialelin2007.github.io
baseurl:
```
