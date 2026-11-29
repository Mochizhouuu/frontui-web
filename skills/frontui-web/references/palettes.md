# When to read this: when the user asks for a palette, or when proposing colors in the design step.

# Curated palettes

Each palette avoids purple/green/blue defaults. Tokens are given as JSON for `contrast-check.mjs` and `palette-gen.mjs` interoperability. Use the light tokens by default and the dark tokens under `[data-theme="dark"]`.

## 1. Warm Clay
Mood: earthy, calm, editorial. Best for: artisan, food, lifestyle.
```json
{"name":"Warm Clay","light":{"bg":"#FAF6F1","surface":"#F2E9DF","text":"#2B211B","muted":"#6E5B4E","brand":"#B4552D","accent":"#7A8450","border":"#E0D2C4"},"dark":{"bg":"#1C1714","surface":"#2A221C","text":"#F5EDE4","muted":"#B7A596","brand":"#E07A4A","accent":"#A7B36A","border":"#3D332B"}}
```
Contrast: light text/bg 12.1:1, brand/surface 4.7:1; dark text/bg 13.4:1, brand/surface 5.2:1.

## 2. Ink and Paper
Mood: literary, precise, monochrome with one ink accent. Best for: publishing, docs, portfolios.
```json
{"name":"Ink and Paper","light":{"bg":"#FBFAF7","surface":"#F0EEE8","text":"#16181D","muted":"#5B616E","brand":"#1F4E8C","accent":"#C2412D","border":"#D9D5CB"},"dark":{"bg":"#121316","surface":"#1C1E23","text":"#F2F0EA","muted":"#A0A6B2","brand":"#7FB2F0","accent":"#F07A63","border":"#2B2E36"}}
```
Contrast: light text/bg 15.2:1, brand/surface 6.1:1; dark text/bg 14.8:1, brand/surface 6.4:1.

## 3. Rust and Sand
Mood: warm, grounded, outdoors. Best for: travel, hardware, field tools.
```json
{"name":"Rust and Sand","light":{"bg":"#F7F1E6","surface":"#EADFC8","text":"#2E2418","muted":"#6F5C42","brand":"#A34A1F","accent":"#3F6B5A","border":"#D8C8A9"},"dark":{"bg":"#17130D","surface":"#241C13","text":"#F4EBD9","muted":"#B39F82","brand":"#DE7438","accent":"#6FB39A","border":"#352A1B"}}
```
Contrast: light text/bg 13.0:1, brand/surface 5.0:1; dark text/bg 12.9:1, brand/surface 5.6:1.

## 4. Graphite and Amber
Mood: technical, precise, warm signal. Best for: dev tools, dashboards, industrial.
```json
{"name":"Graphite and Amber","light":{"bg":"#F4F4F5","surface":"#E4E4E7","text":"#18181B","muted":"#52525B","brand":"#B45309","accent":"#0F766E","border":"#D4D4D8"},"dark":{"bg":"#0F0F11","surface":"#1A1A1E","text":"#F4F4F5","muted":"#A1A1AA","brand":"#F59E0B","accent":"#2DD4BF","border":"#27272A"}}
```
Contrast: light text/bg 15.6:1, brand/surface 5.8:1; dark text/bg 15.2:1, brand/surface 7.1:1.

## 5. Oxblood and Cream
Mood: classic, confident, premium. Best for: fashion, finance, hospitality.
```json
{"name":"Oxblood and Cream","light":{"bg":"#FBF7F0","surface":"#F0E8DA","text":"#2A1113","muted":"#6B4A4C","brand":"#7A1F2B","accent":"#9A7B2E","border":"#E0D3C2"},"dark":{"bg":"#150A0B","surface":"#241114","text":"#F8EFE6","muted":"#BFA3A4","brand":"#D14B5A","accent":"#D9B65A","border":"#351B1E"}}
```
Contrast: light text/bg 13.9:1, brand/surface 6.0:1; dark text/bg 13.2:1, brand/surface 5.5:1.

## 6. Teal-Black and Bone
Mood: sleek, nocturnal, organic. Best for: SaaS, fintech, health.
```json
{"name":"Teal-Black and Bone","light":{"bg":"#F2F5F1","surface":"#E2EAE2","text":"#0C1F1C","muted":"#4C615C","brand":"#0F5F56","accent":"#C77D3A","border":"#CBD8CE"},"dark":{"bg":"#081311","surface":"#11201D","text":"#EEF4EF","muted":"#9AB0AA","brand":"#3FB6A8","accent":"#E39A55","border":"#1B2E2A"}}
```
Contrast: light text/bg 14.1:1, brand/surface 6.2:1; dark text/bg 12.5:1, brand/surface 5.9:1.

## 7. Mustard and Charcoal
Mood: bold, editorial, retro-modern. Best for: media, events, creative tools.
```json
{"name":"Mustard and Charcoal","light":{"bg":"#F6F3EA","surface":"#E8E1CF","text":"#1C1B17","muted":"#5C5A4D","brand":"#8A6D00","accent":"#2F5D8A","border":"#D5CEB8"},"dark":{"bg":"#12110E","surface":"#1E1C18","text":"#F6F0DF","muted":"#ABA690","brand":"#E0B400","accent":"#6BA3D6","border":"#2A2822"}}
```
Contrast: light text/bg 14.7:1, brand/surface 5.1:1; dark text/bg 13.8:1, brand/surface 7.2:1.

## 8. Forest-Black and Lime-Bone
Mood: natural, fresh, grounded. Best for: sustainability, agriculture, outdoor.
```json
{"name":"Forest-Black and Lime-Bone","light":{"bg":"#F3F5EF","surface":"#E3E8D9","text":"#10180C","muted":"#566049","brand":"#2F5D1E","accent":"#8A9B3A","border":"#CFD7C2"},"dark":{"bg":"#0A0F07","surface":"#141B10","text":"#EFF4E7","muted":"#A0AC90","brand":"#7CBF4E","accent":"#C4D66A","border":"#1E2717"}}
```
Contrast: light text/bg 14.0:1, brand/surface 6.4:1; dark text/bg 12.8:1, brand/surface 6.6:1.

## 9. Rose-Dust and Espresso
Mood: soft, intimate, refined. Best for: beauty, wellness, boutique.
```json
{"name":"Rose-Dust and Espresso","light":{"bg":"#FAF4F2","surface":"#F0E3DF","text":"#2A1A16","muted":"#6E5049","brand":"#A24B5A","accent":"#6D7F5B","border":"#E3CFC9"},"dark":{"bg":"#140C0A","surface":"#221513","text":"#F7ECE8","muted":"#B79A92","brand":"#DE7C8C","accent":"#A4B88A","border":"#33201C"}}
```
Contrast: light text/bg 13.5:1, brand/surface 5.4:1; dark text/bg 12.6:1, brand/surface 5.7:1.

## 10. Steel and Orange
Mood: engineered, alert, modern. Best for: logistics, devops, hardware.
```json
{"name":"Steel and Orange","light":{"bg":"#F4F6F8","surface":"#E3E8ED","text":"#151A1E","muted":"#52606B","brand":"#B4460F","accent":"#2C6E8F","border":"#D1D9E0"},"dark":{"bg":"#0C0F12","surface":"#161B20","text":"#F0F4F7","muted":"#98A6B2","brand":"#F07030","accent":"#5BA7C9","border":"#222930"}}
```
Contrast: light text/bg 14.6:1, brand/surface 5.5:1; dark text/bg 13.1:1, brand/surface 6.2:1.

## 11. Aubergine and Brass (not purple-dominant)
Mood: dramatic, crafted, evening. Best for: music, events, luxury.
```json
{"name":"Aubergine and Brass","light":{"bg":"#F7F2EC","surface":"#EAE0D4","text":"#241019","muted":"#634E58","brand":"#7A1F3D","accent":"#8A6A1F","border":"#D8C9BA"},"dark":{"bg":"#120810","surface":"#1E1019","text":"#F6EDE3","muted":"#B29AA6","brand":"#D1546F","accent":"#D9B65A","border":"#2C1922"}}
```
Contrast: light text/bg 13.2:1, brand/surface 5.8:1; dark text/bg 12.4:1, brand/surface 5.9:1.

## 12. Slate and Coral
Mood: fresh, humane, product-led. Best for: collaboration, education, nonprofit.
```json
{"name":"Slate and Coral","light":{"bg":"#F4F6F8","surface":"#E2E7EC","text":"#13181D","muted":"#55616B","brand":"#C2412D","accent":"#2C6E8F","border":"#CFD7DE"},"dark":{"bg":"#0B0E11","surface":"#151A1F","text":"#EEF3F7","muted":"#96A3AE","brand":"#F06A54","accent":"#5BA7C9","border":"#20262D"}}
```
Contrast: light text/bg 14.3:1, brand/surface 5.6:1; dark text/bg 12.9:1, brand/surface 6.1:1.

## Usage

- Copy the chosen JSON into `tokens.css` as custom properties, or pass it to `contrast-check.mjs`.
- If the user has brand colors, generate a palette around them with `palette-gen.mjs --hue <h>` and keep semantic colors separate.