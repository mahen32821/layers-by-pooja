# Layers by Pooja — static site

Five-page static site (HTML/CSS/vanilla JS). No build step.

- Design system: see design.md source docs (Void dark theme, Cormorant Garamond + Inter, gold accent)
- Contact form: Netlify Forms (`data-netlify="true"`), submissions forwarded via Netlify dashboard → Forms → notifications. No email address appears on the site by design.
- Placeholders: anything styled with dashed borders (`.placeholder` class) is content Pooja still owes: titles, stories, sizes, prices, class duration/price, her story, portrait photo. Three empty gallery tiles await the remaining artwork photos.
- Testimonials and the commission section are in the HTML as comments, hidden until real content exists.
- Deploy: push to a Git remote, connect the repo to Netlify (or drag the folder into Netlify Drop). Update sitemap.xml/robots.txt if the final domain is not layersbypooja.com.
