"""Generates original, license-free placeholder illustrations for every image slot.
Run: python3 scripts/make-placeholders.py  (writes public/images/*.svg)
Replace any slot with a real, licensed photo by editing src/content/images.ts."""
import os, random
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "images")
os.makedirs(OUT, exist_ok=True)

def house(x, base, w, h, roof, wall, pitch=0.55, chimney=False, skylight=False, flat=False):
    rh = 0 if flat else w * pitch * 0.5
    s = []
    s.append(f'<rect x="{x}" y="{base-h}" width="{w}" height="{h}" fill="{wall}"/>')
    # windows
    for i in range(3):
        wx = x + w*0.12 + i*w*0.29
        s.append(f'<rect x="{wx:.1f}" y="{base-h*0.72:.1f}" width="{w*0.16:.1f}" height="{h*0.34:.1f}" rx="2" fill="#12263F" opacity=".55"/>')
    if flat:
        s.append(f'<rect x="{x-8}" y="{base-h-14}" width="{w+16}" height="16" fill="{roof}"/>')
    else:
        s.append(f'<polygon points="{x-18},{base-h} {x+w/2},{base-h-rh} {x+w+18},{base-h}" fill="{roof}"/>')
        # shingle courses
        for k in range(1, 6):
            yy = base - h - rh + rh*k/6
            half = (w/2+18) * k/6
            s.append(f'<line x1="{x+w/2-half:.1f}" y1="{yy:.1f}" x2="{x+w/2+half:.1f}" y2="{yy:.1f}" stroke="#0A1828" stroke-opacity=".18" stroke-width="2"/>')
        if chimney:
            s.append(f'<rect x="{x+w*0.68}" y="{base-h-rh*0.75}" width="{w*0.08}" height="{rh*0.55}" fill="#8A5A44"/>')
        if skylight:
            s.append(f'<polygon points="{x+w*0.3},{base-h-rh*0.35} {x+w*0.4},{base-h-rh*0.55} {x+w*0.46},{base-h-rh*0.45} {x+w*0.36},{base-h-rh*0.25}" fill="#DCE3EC"/>')
    return "".join(s)

def scene(name, w, h, sky, ground, roof, wall, label, **kw):
    random.seed(name)
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{label}">',
             f'<rect width="{w}" height="{h}" fill="{sky}"/>',
             f'<circle cx="{w*0.82}" cy="{h*0.22}" r="{h*0.08}" fill="#F3E3B5" opacity=".8"/>',
             f'<path d="M0 {h*0.62} Q {w*0.25} {h*0.5} {w*0.5} {h*0.6} T {w} {h*0.56} V {h} H 0 Z" fill="#B9C3A0" opacity=".7"/>',
             f'<rect y="{h*0.78}" width="{w}" height="{h*0.22}" fill="{ground}"/>']
    # trees
    for i in range(5):
        tx = random.uniform(0.02, 0.98)*w; tr = random.uniform(0.05, 0.09)*h
        parts.append(f'<circle cx="{tx:.0f}" cy="{h*0.74:.0f}" r="{tr:.0f}" fill="#5F7552" opacity=".85"/>')
    hw = w*kw.pop("scale", 0.5)
    parts.append(house(w/2-hw/2, h*0.8, hw, h*0.26, roof, wall, **kw))
    parts.append(f'<rect x="{w-212}" y="16" rx="6" width="196" height="28" fill="#FAF7F0" opacity=".92"/><text x="{w-200}" y="35" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#12263F">REPRESENTATIVE IMAGE</text>')
    parts.append("</svg>")
    open(os.path.join(OUT, name + ".svg"), "w").write("".join(parts))

S = [
 ("hero-reroof", 1600, 1200, "#C9D8E4", "#8FA27A", "#3D4552", "#E8DCC6", "Illustration of a family home with a new shingle roof", {}),
 ("service-replacement", 1200, 750, "#D3DEE8", "#94A77E", "#4A5563", "#EADFCB", "Illustration of a home with a newly replaced roof", {}),
 ("service-leak", 1200, 750, "#BFCCD8", "#8C9F77", "#5A4A40", "#E2D6C2", "Illustration of a pitched roof", {"chimney": True}),
 ("service-storm", 1200, 750, "#9FAAB6", "#7F936D", "#3A3F47", "#D9CDB8", "Illustration of a home under storm clouds", {}),
 ("service-flat", 1200, 750, "#CFDAE3", "#9AA88A", "#59616B", "#DCD3C3", "Illustration of a flat-roofed building", {"flat": True, "scale": 0.62}),
 ("service-shingle", 1200, 750, "#D6E0E8", "#93A57D", "#6B5B4E", "#EEE4D1", "Illustration of a shingle roof", {}),
 ("service-maintenance", 1200, 750, "#D9E3EA", "#98AA82", "#4E5866", "#E9DFCD", "Illustration of a well-kept roof", {}),
 ("service-chimney", 1200, 750, "#C7D4DF", "#8EA178", "#45403D", "#E4D8C4", "Illustration of a roof with a chimney", {"chimney": True}),
 ("service-skylight", 1200, 750, "#D0DCE6", "#91A37B", "#4B5360", "#E6DBC8", "Illustration of a roof with a skylight", {"skylight": True}),
 ("project-reroof", 1200, 900, "#D4DFE8", "#93A57D", "#3F4652", "#EADFCB", "Illustration of a re-roofed home", {}),
 ("project-storm", 1200, 900, "#AEB9C4", "#879A73", "#474B52", "#DDD1BD", "Illustration of a storm-repaired roof", {}),
 ("project-repair", 1200, 900, "#CAD6E0", "#8FA279", "#5C4B41", "#E5D9C5", "Illustration of a roof with chimney flashing", {"chimney": True}),
 ("project-commercial", 1200, 900, "#D1DCE5", "#9AA88A", "#5B636D", "#D8CFBF", "Illustration of a commercial flat roof", {"flat": True, "scale": 0.66}),
 ("before", 1600, 1000, "#B8C2CB", "#8B9A75", "#7A6A5C", "#CFC3AF", "Illustration of an aged, worn roof before replacement", {}),
 ("after", 1600, 1000, "#CFDDE8", "#93A77C", "#36404D", "#EDE3CF", "Illustration of the same home after a new roof", {}),
 ("about-showroom", 1200, 900, "#D8E1E8", "#9AA98A", "#4A5563", "#E7DCC9", "Illustration of a roofing shop and showroom", {"flat": True, "scale": 0.7}),
]
for n, w, h, sky, gr, roof, wall, label, kw in S:
    scene(n, w, h, sky, gr, roof, wall, label, **kw)
print(len(S), "placeholders written")

# Schematic service-area map (original artwork; approximate positions, not to scale)
cities = {"Leander": (30.58,-97.85), "Cedar Park": (30.51,-97.82), "Round Rock": (30.51,-97.68), "Pflugerville": (30.44,-97.62),
 "Manor": (30.34,-97.56), "Lakeway": (30.36,-97.98), "Bee Cave": (30.31,-97.95), "Westlake": (30.30,-97.80), "Rollingwood": (30.27,-97.78),
 "Austin": (30.27,-97.74), "Oak Hill": (30.23,-97.88), "Manchaca": (30.14,-97.83), "Dripping Springs": (30.19,-98.09),
 "Driftwood": (30.11,-98.03), "Buda": (30.08,-97.84), "Kyle": (29.99,-97.88)}
W, H = 1200, 900
lat0, lat1, lon0, lon1 = 29.93, 30.64, -98.17, -97.48
P = lambda la, lo: (60 + (lo-lon0)/(lon1-lon0)*(W-120), 60 + (lat1-la)/(lat1-lat0)*(H-120))
m = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="Schematic map of the Greater Austin cities J-Conn serves">',
     f'<rect width="{W}" height="{H}" fill="#DCE3EC"/>',
     '<path d="M120 420 C 300 380, 420 470, 560 430 S 820 360, 1140 400" stroke="#B8C8D8" stroke-width="22" fill="none" stroke-linecap="round"/>',
     ]
for name, (la, lo) in cities.items():
    x, y = P(la, lo)
    if name == "Austin":
        m.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="13" fill="#12263F"/><text x="{x+18:.0f}" y="{y+8:.0f}" font-family="system-ui,sans-serif" font-size="26" font-weight="800" fill="#12263F">Austin</text>')
        continue
    if name == "Rollingwood":
        m.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="9" fill="#12263F"/><text x="{x-14:.0f}" y="{y+26:.0f}" text-anchor="end" font-family="system-ui,sans-serif" font-size="20" font-weight="600" fill="#12263F">Rollingwood</text>')
        continue
    m.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="9" fill="#12263F"/><text x="{x+14:.0f}" y="{y+5:.0f}" font-family="system-ui,sans-serif" font-size="20" font-weight="600" fill="#12263F">{name}</text>')
x, y = P(30.19, -97.80)
m.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="16" fill="#C8D23F" stroke="#12263F" stroke-width="4"/>')
m.append(f'<rect x="16" y="{H-44}" rx="6" width="300" height="28" fill="#FAF7F0" opacity=".92"/><text x="28" y="{H-25}" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#12263F">SCHEMATIC MAP · NOT TO SCALE</text></svg>')
open(os.path.join(OUT, "area-map.svg"), "w").write("".join(m))
print("area-map written")
