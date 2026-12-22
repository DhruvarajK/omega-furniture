# SEO notes

## Switching to a custom domain

Canonical links, share images, structured data, `robots.txt` and `sitemap.xml` all use
`https://omega-furniture.vercel.app`. When the real domain is connected in Vercel, run this once
from the project folder (example domain shown), commit, and set the vercel.app address to redirect to it:

```bash
grep -rl 'omega-furniture.vercel.app' --include='*.html' --include='*.xml' --include='*.txt' . | xargs perl -pi -e 's/omega-furniture\.vercel\.app/www.example.com/g'
```

## Adding a page

1. Copy the closest page in `products/` or `blog/`.
2. Give it its own title (under 60 characters), description (under 160), canonical, `og:` tags and JSON-LD.
3. Link to it from the home page or `blog.html`, and add it to `sitemap.xml`.
4. Use WebP images from `images/opt/`, with `width`, `height` and descriptive `alt` text.

## Left out on purpose

- Star ratings in structured data: Google does not allow stars for reviews a business shows about itself.
- FAQ structured data: Google stopped showing FAQ rich results in May 2026.
- Product structured data: it needs real prices, ratings or reviews for each product.
- Opening hours and map coordinates: add `openingHoursSpecification` and `geo` to the JSON-LD in
  `index.html`, `about.html` and `contact.html` once confirmed.
