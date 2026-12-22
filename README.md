# HOLLOW KING — Cityfall

เกม open-world sandbox บนเว็บ (Three.js) ใช้พลังจอมเวทต้นฉบับ 6 แบบทำลายเมือง

## เล่น
เปิด `index.html` ผ่านเว็บเซิร์ฟเวอร์ เช่น `python3 -m http.server` แล้วเข้า http://localhost:8000

## Build
`npx esbuild src/main.js --bundle --minify --outfile=dist/game.js`

## ควบคุม
WASD บิน · Space/Ctrl ขึ้นลง · Shift เร็ว · เมาส์เล็ง · คลิกซ้ายใช้พลัง · 1-6 / Q E เลือกพลัง · F สโลว์ · R รีเซ็ต

พลัง: Void Lance, Meteor Storm, Quake Nova, Storm Chain, Singularity, Cataclysm Rune

## อัปเดต
- แผนที่เกาะ 1.6 กม. หลายย่าน (ตึกสูง/ตึกกลาง/บ้านพัก/โรงงาน) ถนน ตรอก แม่น้ำ สะพาน วงเวียนน้ำพุ สวนกลางเมือง
- N เปลี่ยนเวลา (เย็น/ค่ำ/วัน)
- B เรียกบอส ORBIVORE (3 สกิล: Maw Cannon, Devour, Starfall)
- ฮีโร่ตัวที่ 2 AURELIS (ต้นฉบับ) 6 สกิล: Sigil Barrage, Gate Strike, Mirror Fold, Hourglass Rewind, Aegis Mandala, Eclipse Ring · H สลับฮีโร่
- ฮีโร่ตัวที่ 3 TORVYN (ต้นฉบับ เทพสายฟ้า) 6 สกิล: Bolt Volley, Hammer Throw, Tempest, Thunderclap, Storm Dash, Heaven's Wrath · H สลับฮีโร่ (วน 3 ตัว)
- ฮีโร่ตัวที่ 4 VESHA (แม่มดเวทแดง) · ตัวที่ 5 MAGRUS (ไททันถุงมืออัญมณี) ตัวละ 6 สกิล · H สลับฮีโร่วน 5 ตัว
- ดัมมี่ที่เดินได้: ปุ่ม G (หรือปุ่ม 🧍 บนจอ/มือถือ) เสก 6 ตัว โดนพลังแล้วล้มตาย
- โลก 1,000×1,000 กม. (±500 กม.): เมืองสร้างต่อเนื่องไม่มีที่สิ้นสุดรอบเกาะ ตึกถูกทำลายได้ · กด Shift ค้างนานเพื่อ WARP (สูงสุด ~9,500 ม./วิ)
- ทุกฮีโร่มี 10 สกิล (ปุ่ม 1-9 และ 0)
- ฮีโร่ตัวที่ 6 ARCLIGHT (นักรบเกราะเทค ต้นฉบับ) 6 สกิล: Gatling Rounds, Micro-Missiles, Orbital Lance, Drone Squad, Carpet Bombs, Proton Cannon
- ฮีโร่ตัวที่ 7 VOIDBORN (เงาแห่งความว่างเปล่า ต้นฉบับ) 6 สกิล: Shadow Tendrils, Reality Cut, Entropy, Phase Shift, Black Sun, Oblivion
- บอสเรียกได้ไม่จำกัดจังหวะ (B, สูงสุด 12 ตัวพร้อมกัน) บอสตายแล้วเกมเล่นต่อได้ ไม่มีหน้าจอรีเพลย์

## Skills (all 70 are distinct)
Every hero has 10 skills; slot 1 is a hold skill. Skills use their own mechanics (summoned walkers, giant gauntlet, time-slow field, light-pillar prison, mines, plasma sphere, hellfire rings, crimson bands, astral projection, orbiting crescents, gale, clones, rainbow bridge, lightning web, twister, storm flight, static field, lightning curtain, gravity flip, probability roulette, mist, mirror shards, phoenix dive, sentinels, reality scatter, fissure, soul harvest, swarm, six stones, spears, molten field, time stasis, heavy armor, rocket plunge, flame jet, tactical nuke, shadow tendrils, dark rebirth, hounds, sky collapse, plus the older hero-specific ones). Sustained skills (gale, flame jet, flight, field, mist, twister, molten field, crescents, curtain) can be extended up to 3x by holding the button.

## Destruction
Buildings (hand-built city and the streamed far world) break into blocks. Blocks hit directly fly off, the rest lose support and collapse piece by piece, tumble, bounce and pile up as rubble.

## New heroes
PYRRAX (magma lord) and VERDALUNE (nature goddess), 10 skills each, all high-destruction. Aurelis' Hourglass Rewind is now a ring that follows you while the button is held, rewinding broken blocks as you move.

## Finer destruction + more
- Desktop city blocks are now 2.75 x 2.1 m (about 450k blocks, hollow shells); touch devices keep the coarser blocks. Far-world buildings break into up to ~600 blocks each.
- Bosses: B summons ORBIVORE, EMBERWYRM and STONEWARDEN in turn (3 skills each).
- SYLTHAR: original emerald trickster-sorcerer hero (10 skills, hold skill + Echo Strike that repeats explosions).
