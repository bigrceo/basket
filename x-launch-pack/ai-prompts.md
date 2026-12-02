# BASKET · prompts IA (à coller dans le générateur, 4K)

Modèles : bannières IMG / ELYSIAN / OBOL / Genesys / Leveret, logos Propel / Cloak / Nectar.
Couleur de marque : orange #FF5B1F sur noir chaud #0A0706.

## 1. Logo (carré 1:1, 4096×4096) → `public/art/logo.png`

A bold, clean app icon for a crypto token called BASKET. One single centered symbol: a woven market basket seen from the front, simplified into thick confident shapes, with three upward stock-chart bars rising out of it like loaves of bread, the tallest on the right. Flat solid saturated orange background (#FF5B1F), symbol in deep warm black (#0A0706), subtle fine paper grain texture over everything, soft printed-ink feel, no gradients, no outline, no glow, no text, no letters. Perfectly legible at 48 px. Premium, minimal, iconic, in the style of a modern fintech mark. Square, 4K.

## 2. Bannière X (3:1, 4500×1500, recadrer en 1500×500) → `media/banner-ai.png` + `public/art/hero.jpg`

Cinematic painted wide scene, golden hour: a giant handwoven wicker basket standing on a quiet hill above a vast night city of glowing skyscrapers, seven tall shining monoliths of light rising out of the basket like towers, each a different warm tone, embers of orange (#FF5B1F) drifting up into a deep dark sky. Painterly, rich texture, oil-paint and film-grain feel, dramatic rim light, high detail, epic scale like a fantasy matte painting. Keep the lower-left quarter darker and empty (profile picture zone). Leave clean dark space in the upper right for a short line of text. Text, rendered small, elegant serif, warm off-white, upper right: "Buy the Mag 7 in one click." and under it, smaller: "basket.qubit-web.workers.dev". No logo, no brand name, no other text. 4K, 3:1.

## Où les déposer

- `public/art/logo.png` : remplace automatiquement le logo vectoriel dans la navbar (fallback SVG tant que le fichier n'existe pas).
- `public/art/hero.jpg` : version 1920×1080 de la scène, sans texte. Elle s'affiche en fond du hero et du bandeau final.
- Puis `npx wrangler deploy` dans `~/basket-ely`.
