/* Turns a plain description plus a few choices into a full prompt. No page code in here: app.js draws it. */
window.Builder = (() => {
/* key: label, how to spot it in the description, what to write in the prompt */
const KIND = {
  person: ['Person or character', /\b(person|man|woman|girl|boy|kid|child|baby|lady|uncle|aunty|king|queen|warrior|soldier|superhero|hero|astronaut|wizard|character|farmer|chef|dancer|player|ladka|ladki|aadmi|aurat|robot)\b/, 'Build the body in simple connected parts first: head, neck, chest, hips, arms, hands, legs and feet. An adult is about 7.5 heads tall. For cartoons, use a bigger head and simple hands. Give them a natural pose with weight on one leg, a clear face direction, and real clothes with thickness.'],
  animal: ['Animal', /\b(animal|dog|cat|lion|tiger|elephant|horse|cow|bird|parrot|peacock|fish|dragon|dinosaur|panda|bear|rabbit|monkey|camel|fox|wolf|owl|butterfly)\b/, 'Get the side outline right first: head, neck, back, belly, legs and tail. Bend the leg joints the correct way. Then add ears, eyes and nose, and only then fur or skin detail.'],
  vehicle: ['Car or vehicle', /\b(car|suv|truck|bus|bike|motorbike|motorcycle|scooter|auto|rickshaw|tuk ?tuk|taxi|van|train|plane|aeroplane|airplane|helicopter|ship|boat|rocket|spaceship|bicycle|cycle|tractor|gaadi|gadi)\b/, 'Set the length, height and wheel positions first, using real measurements. Make one smooth body shape, then add windows, lights, panel gaps, wheels with rims and tyres, and mirrors. Wheels must touch the ground.'],
  room: ['Room or inside', /\b(room|bedroom|kitchen|office|studio apartment|living|cafe|café|restaurant|shop|store|library|classroom|gym|interior|bathroom|hall|kamra|dukaan)\b/, 'Build the floor, walls and ceiling at real size: ceiling about 2.7 m, doors about 2.1 m. Leave out one wall for the camera. Add big furniture first, then medium items, then small everyday clutter so it looks lived in.'],
  place: ['Building or city', /\b(building|house|home|temple|mandir|mosque|church|castle|palace|fort|mahal|tower|city|street|village|town|bazaar|market|bridge|skyscraper|stall|station|ghar|sheher|gaon|gali)\b/, 'Start with simple blocks at real size and get the skyline right. Then add doors, windows, roofs and trims. Repeat parts with small changes in size and colour, and add life at street level: signs, wires, plants and people-sized objects.'],
  nature: ['Nature', /\b(mountains?|hills?|forest|jungle|trees?|desert|beach|sea|ocean|river|lake|waterfall|valley|island|garden|meadow|field|snow|sky|clouds?|cave|flowers?|pahad|samundar|nadi)\b/, 'Shape the ground first with large, medium and small forms. Place one clear focal point. Scatter trees, plants and rocks in natural groups with gaps, and make far layers paler.'],
  food: ['Food or drink', /\b(food|pizza|burger|cake|coffee|chai|tea|juice|fruit|apple|mango|ice ?cream|chocolate|samosa|biryani|thali|noodles|sushi|donut|bread|cocktail|soup|sandwich)\b/, 'Make it look fresh: soft uneven shapes, small crumbs, drops or seeds, and slightly see-through soft parts. Add a plate, cup or board, and steam if it is hot.'],
  text: ['Logo or 3D text', /\b(logo|text|letters?|word|name|typography|icon|emoji|font)\b/, 'Use a real Text object with depth and rounded edges. Spell it exactly as I wrote it, keep even spacing, and keep it readable from the camera.'],
  product: ['Product or object', /\b(product|bottle|perfume|watch|phone|headphones?|earbuds|shoes?|sneakers?|bag|laptop|camera|lamp|chair|sofa|table|box|can|cup|mug|ring|jewel\w*|diamond|cream|lipstick|toy|sunglasses|glasses|guitar|clock|vase|keyboard|console|bulb)\b/, 'Find the simple shapes it is made of and build each at real size. Add rounded edges, seams, buttons, caps and labels. Keep surfaces clean and highlights smooth.'],
};
const PLACE = {
  studio: ['Plain studio', /\b(studio|plain|white background|podium|product shot)\b/, 'A plain studio with a curved backdrop, so there is no line where floor meets wall.'],
  street: ['City street', /\b(street|city|road|market|bazaar|stall|town|highway|alley|gali|sadak|rooftop)\b/, 'A street with a road surface, kerb, buildings and small details at real size. Blur the far background gently.'],
  nature: ['Outdoors in nature', /\b(mountains?|hills?|forest|jungle|desert|beach|sea|ocean|river|lake|valley|island|garden|meadow|field|park|village|waterfall|trees?|rocks?|cliff|sunrise|pahad|nadi)\b/, 'An outdoor place with uneven ground, natural plants and rocks, and a far background that fades into the sky.'],
  room: ['Inside a room', /\b(room|bedroom|kitchen|office|cafe|café|restaurant|shop|library|classroom|gym|window|desk|interior|bathroom|kamra|dukaan)\b/, 'Inside a real-size room, with a wall, a floor and a few objects that belong there.'],
  space: ['Space', /\b(space|planet|galaxy|moon surface|mars|asteroid|orbit|astronaut|rocket|spaceship)\b/, 'Outer space with small, uneven stars and one large planet or soft nebula for scale.'],
  water: ['On or in water', /\b(underwater|swimming|floating on|on the sea|on the water|boat|ship|sailing|samundar)\b/, 'On open water with waves that match the size of the subject.'],
  clear: ['No background', /\b(transparent|no background|cut ?out)\b/, 'Only the subject, with a see-through background.'],
};
const LIGHT = {
  soft: ['Soft studio light', /\b(studio|soft light|clean|product)\b/, 'Soft studio light: a large key light at 45 degrees, a weak fill, and a thin bright rim behind.'],
  sunset: ['Golden sunset', /\b(sunset|sunrise|golden|evening|dawn|dusk|shaam|subah)\b/, 'Low golden sun from the side, long soft shadows, and a cooler blue sky filling the shadows.'],
  neon: ['Neon night', /\b(neon|cyberpunk|nightclub|glowing signs?)\b/, 'Night. Pink and blue light from glowing signs, dark surroundings, and bright reflections.'],
  night: ['Night', /\b(night|midnight|moonlight|moonlit|dark|raat)\b/, 'Night. Cool, dim moonlight with a few small warm lamps near the subject. The subject must still be easy to see.'],
  rain: ['Grey and cloudy', /\b(rain\w*|cloudy|overcast|storm\w*|monsoon|fog\w*|mist\w*|baarish|barish|winter|snow\w*)\b/, 'Soft grey daylight from the whole sky, gentle shadows, and one warm light for contrast.'],
  drama: ['Dark and dramatic', /\b(dramatic|moody|horror|scary|mysterious|epic|cinematic)\b/, 'One strong light from the side, deep shadows, and a thin rim light around the subject.'],
  sunny: ['Sunny day', /\b(sunny|sunlight|daylight|day|morning|noon|summer|dhoop|din)\b/, 'Bright sun from high on one side with clear shadows, under a blue sky.'],
};
const STYLE = {
  real: ['Realistic', /\b(realistic|photoreal\w*|real life|lifelike)\b/, 'Realistic, like a good photograph. Real sizes, real materials, small imperfections.'],
  toon: ['Cartoon', /\b(cartoon|pixar|disney|cute|animated movie|toon)\b/, 'Like a modern 3D animated film: rounded, simple, slightly exaggerated shapes, clean colours and soft light.'],
  low: ['Low-poly', /\b(low ?-?poly|faceted)\b/, 'Low-poly: few large flat faces, flat shading, simple bright colours and no textures.'],
  clay: ['Clay', /\b(clay|plasticine|stop ?-?motion|claymation)\b/, 'Hand-made clay: soft edges, matte surface, tiny fingerprints and slightly uneven shapes.'],
  mini: ['Tiny toy world', /\b(miniature|tiny|toy|diorama|isometric)\b/, 'A small toy-like model on a neat base, seen from above, with a blurred front and back.'],
  anime: ['Anime', /\b(anime|ghibli|manga)\b/, 'Anime film look: two flat shading steps, thin outlines and a painted sky.'],
  retro: ['Old video game', /\b(ps1|playstation|retro|90s game|n64|old game)\b/, 'A 1990s console game: very low-poly, tiny pixelated textures, simple light and distance fog.'],
  paint: ['Painted', /\b(painting|painted|watercolou?r|oil paint)\b/, 'Hand-painted: visible brush texture, soft edges and a small set of colours.'],
};
const CAM = {
  close: ['Close up', /\b(close ?-?up|macro|detail shot)\b/, 'Close up with an 85 mm lens. The subject fills about 70 percent of the frame.'],
  eye: ['Eye level', /\b(eye level|portrait)\b/, 'Eye level with a 50 mm lens, turned about 30 degrees to one side so the depth is visible.'],
  wide: ['Wide view', /\b(wide|landscape|panorama|epic view)\b/, 'Wide view with a 28 mm lens. The subject takes about a third of the frame, with something close in front for depth.'],
  low: ['Low and heroic', /\b(low angle|heroic|from below)\b/, 'Low camera looking slightly up with a 35 mm lens, so the subject feels big.'],
  top: ['From above', /\b(from above|top view|bird'?s eye|drone|aerial|isometric)\b/, 'High camera looking down about 35 degrees, showing the whole scene.'],
};
const MOVE = {
  still: ['Still picture', /\b(still|picture|poster|wallpaper|photo)\b/, 'No movement. One finished picture.'],
  turn: ['Slow turn', /\b(turning|turntable|rotat\w*|spin\w*|360)\b/, 'The subject turns once, slowly and at an even speed, so the clip loops.'],
  push: ['Slow move in', /\b(zoom\w*|push in|move in)\b/, 'The camera moves slowly towards the subject, easing in and out.'],
  orbit: ['Camera goes around', /\b(orbit\w*|around it)\b/, 'The camera travels about 60 degrees around the subject, always looking at it, easing in and out.'],
  act: ['The subject moves', /\b(walk\w*|run\w*|danc\w*|jump\w*|fly\w*|driv\w*|swim\w*|sail\w*|wav\w*|pour\w*|falling|moving|racing)\b/, 'The subject does the action I described. Show a clear start, action and finish. Feet and wheels must not slide.'],
};
const SHAPE = { tall: ['Tall, for Reels 9:16', '1080 x 1920'], wide: ['Wide, for YouTube 16:9', '1920 x 1080'], square: ['Square 1:1', '1080 x 1080'], post: ['Post 4:5', '1080 x 1350'] };
const LEN = { 4: ['4 seconds'], 6: ['6 seconds'], 10: ['10 seconds'], 15: ['15 seconds'] };
const QUAL = { fast: ['Fast'], best: ['Best looking'] };
const OPT = { kind: KIND, place: PLACE, light: LIGHT, style: STYLE, cam: CAM, move: MOVE, shape: SHAPE, len: LEN, qual: QUAL };
const LABEL = { kind: 'Type of scene', place: 'Place', light: 'Light', style: 'Style', cam: 'Camera', move: 'Movement', shape: 'Picture shape', len: 'Clip length', qual: 'Render quality' };

/* everyday words in the description -> words from the library */
const FIND = [
  [/\b(glass|perfume|crystal|goblet|jar|aquarium|kaanch)\b/, [75, 76]], [/\b(diamonds?|gems?|prism)\b/, [78, 76]],
  [/\b(metal\w*|steel|chrome|gold|golden (ring|crown|watch)|silver|brass|copper|robot|armou?r|sword|iron)\b/, [69, 130]],
  [/\b(car|suv|motorbike|motorcycle|scooter|auto|rickshaw|truck|helmet|sports car|gaadi|gadi)\b/, [71]],
  [/\b(wet|rain\w*|monsoon|baarish|barish|puddles?)\b/, [192, 193]], [/\b(rain\w*|storm\w*|baarish|barish)\b/, [195]],
  [/\b(fog\w*|mist\w*|smok\w*|haz[ey])\b/, [186]], [/\b(sunbeams?|god rays|light rays|light beams?)\b/, [187]],
  [/\b(neon|glow\w*|lamps?|lanterns?|fire|flames?|candles?|diyas?|signs?|bulbs?|lightsaber|led|hologram)\b/, [123, 213]],
  [/\b(sea|ocean|waves|samundar)\b/, [188]], [/\b(river|lake|pond|pool|water|nadi)\b/, [190]], [/\b(snow\w*|ice|icy|frozen)\b/, [194]],
  [/\b(grass\w*|meadow|lawn|field)\b/, [254]], [/\b(forest|jungle|trees?|garden|flowers?|rocks?)\b/, [49]], [/\b(mountains?|hills?|valley|desert|dunes?|pahad)\b/, [46, 185]],
  [/\b(city|street|village|town|bazaar|market|skyline)\b/, [51, 32]], [/\b(sofa|velvet|saree|sari|curtains?|fabric|cloth\w*|carpet|kurta|dress|teddy)\b/, [72]],
  [/\b(person|man|woman|girl|boy|lady|baby|face|skin|fruit|cheese|milk|candles?|wax)\b/, [79]], [/\b(hair|fur|furry|fluffy|dog|cat|lion|tiger|bear|panda|teddy|rabbit|fox|wolf)\b/, [255]],
  [/\b(shatter\w*|break\w*|explo\w*|crash\w*)\b/, [257]], [/\b(splash\w*|pour\w*)\b/, [260]], [/\b(flags?|flowing dress|cape)\b/, [258]],
  [/\b(old|rusty|dirty|worn|ancient|vintage|abandoned)\b/, [94]], [/\b(stones?|bricks?|wood\w*|rock|concrete)\b/, [86]], [/\b(hologram)\b/, [228]],
  [/\b(dusty?|attic)\b/, [196]], [/\b(clouds?)\b/, [183]], [/\b(logo|text|letters?|typography)\b/, [19, 12]],
  [/\b(phone|headphones?|watch|laptop|bottle|product|perfume|earbuds|speaker|console|keyboard)\b/, [12]], [/\b(chai|tea|coffee|steam\w*|soup)\b/, [250]],
  [/\b(comic)\b/, [239]], [/\b(mirror|reflect\w*|polished floor)\b/, [171]], [/\b(blurred background|blurry background|bokeh)\b/, [199]]];
const clean = s => ' ' + String(s).toLowerCase().replace(/\b(no|without|not|bina)\s+(any\s+)?[\w-]+/g, ' ').replace(/no background/g, ' transparent ') + ' ';
const words = s => { const t = clean(s); return [...new Set(FIND.flatMap(([r, w]) => r.test(t) ? w : []))].slice(0, 10); };
/* a library word can set the style too, so ready-made looks stay true */
const BYWORD = { 233: 'toon', 236: 'toon', 235: 'toon', 243: 'retro', 109: 'retro', 242: 'anime', 246: 'clay', 201: 'mini', 240: 'paint', 241: 'paint' };
const first = (o, t) => { let k, at = 1e9; for (const [n, v] of Object.entries(o)) { const m = v[1].exec && v[1].exec(t); if (m && m.index < at) { at = m.index; k = n; } } return k; };

function settle(S) {
  const t = String(S.subject).toLowerCase().includes('no background') ? ' transparent ' + clean(S.subject) : clean(S.subject), a = {};
  a.kind = first(KIND, t) || 'product'; if (a.kind == 'food' && /\b(stall|shop|cart|cafe|café|restaurant)\b/.test(t)) a.kind = /\b(cafe|café|restaurant)\b/.test(t) ? 'room' : 'place';
  const kind = S.set.kind || a.kind;
  a.place = first(PLACE, t) || { room: 'room', place: 'street', nature: 'nature' }[kind] || 'studio';
  const place = S.set.place || a.place;
  a.light = (/\bneon|cyberpunk/.test(t) ? 'neon' : /\b(night|midnight|raat|moonli\w+)\b/.test(t) ? 'night' : first(LIGHT, t)) || { studio: 'soft', clear: 'soft', space: 'drama', room: 'sunny' }[place] || 'sunny';
  a.style = first(STYLE, t) || S.picks.map(i => BYWORD[i]).find(Boolean) || 'real';
  const style = S.set.style || a.style;
  a.cam = first(CAM, t) || (style == 'mini' ? 'top' : { nature: 'wide', place: 'wide', room: 'wide', product: 'close', food: 'close' }[kind] || 'eye');
  a.move = first(MOVE, t) || (S.goal == 'video' ? 'push' : 'still');
  const move = S.set.move || a.move;
  a.shape = S.goal == 'video' ? 'tall' : 'wide'; a.len = '6'; a.qual = move == 'still' ? 'best' : 'fast';
  const v = {}; for (const k in OPT) v[k] = OPT[k][S.set[k]] ? S.set[k] : a[k];
  return { auto: a, v };
}

function blender(S, c) {
  const { v } = settle(S), pic = v.move == 'still', eevee = v.qual == 'fast' || v.style == 'toon' || v.style == 'anime', size = SHAPE[v.shape][1], sub = S.subject.trim() || 'A simple object on a plain background', live = S.via != 'script', model = S.goal != 'video';
  const L = [live ? 'Use the Blender connector to build this 3D scene in my open Blender. Do the work in Blender itself. Do not only describe it.' : 'Write one complete Blender Python script that builds this 3D scene. I will paste it into the Scripting tab and press Run.', '',
    'SUBJECT', sub, ...(S.colors.trim() ? ['Main colours: ' + S.colors.trim()] : []), '',
    'LOOK', '- Style: ' + STYLE[v.style][2], '- Place: ' + PLACE[v.place][2], '- Light: ' + LIGHT[v.light][2], '- Camera: ' + CAM[v.cam][2], '- Movement: ' + MOVE[v.move][2], '',
    live ? 'BUILD IN THIS ORDER. Take a screenshot after each step, compare it with my subject, and fix problems before you go on.' : 'BUILD IN THIS ORDER. Give each step its own function with a short comment.',
    '1. Prepare: ' + (live ? 'check the Blender version with bpy.app.version and use names that fit it. ' : '') + 'Make a new scene called "' + (sub.replace(/["\n]/g, ' ').split(/\s+/).slice(0, 4).join(' ')).slice(0, 40) + '". Do not delete or change my other scenes. Work in metres.',
    '2. Rough shapes: place simple blocks for everything at real size. Set the camera now, so you can judge the picture early.',
    '3. Main subject: ' + KIND[v.kind][2],
    '4. Materials: use the Principled BSDF with a different roughness for each material. Make textures with shader nodes.',
    '5. Place and light: build the surroundings, then the lights. The subject must be the brightest or clearest thing in the frame.',
    pic ? '6. Camera: adjust the framing and leave some space around the subject.' : `6. Camera and movement: animate ${v.len} seconds at 30 frames per second, ${v.len * 30} frames, with smooth starts and stops${v.move == 'turn' ? '. For the turn, use an even speed so it loops' : ''}. Check the first, middle and last frame.`,
    '7. Final check: nothing floats, nothing cuts through anything else, and no part is missing or black.', ''];
  if (c.words.length) L.push('DETAILS I WANT', ...c.words.map(([n, q]) => `- ${n}: ${q}`), '');
  L.push('RENDER', `- Size: ${size}.${v.place == 'clear' ? ' Transparent background.' : ''}`,
    eevee ? '- Engine: EEVEE (scene.render.engine = "BLENDER_EEVEE" in Blender 5) with ray tracing on.' : '- Engine: Cycles, 128 samples, with denoising on. Use the graphics card if there is one.',
    v.style == 'toon' || v.style == 'anime' || v.style == 'low' ? '- Colour: Standard view transform, so flat colours stay bright.' : '- Colour: AgX view transform.',
    live ? '- First show me one small test picture. Start the full render only after I say yes.' : '- Set up the render, but do not start it from the script.',
    ...(pic ? ['- Save the final picture as a PNG.'] : ['- Save the final clip as an H.264 MP4.']),
    ...(model ? [`- Also export the subject as a GLB file for ${S.goal == 'game' ? 'my game' : 'my website'}, with modifiers applied. Bake materials made with nodes into image textures first, and keep it under ${S.goal == 'game' ? '20,000 triangles for each object' : '5 MB'}.`] : []), '',
    'RULES', '- Give every object and material a clear name, and group objects into collections.', '- Use modifiers and instances, so I can still change things later.', '- Do not download models or images unless I ask.',
    '- In Blender 5, use scene.compositing_node_group for the compositor and keyframe_insert for animation. Do not use scene.node_tree, action.fcurves or BLENDER_EEVEE_NEXT.',
    '- If two lines here disagree, follow LOOK. If a setting does not exist, use the closest one and tell me.',
    live ? '- Work in small steps, not one huge script. If you are not connected to Blender, tell me first.' : '- The script must run from start to finish without errors, and be safe to run twice.', '',
    'At the end, tell me in simple words what you made and which five values I can change to adjust it.');
  return L.join('\n');
}

function three(S, c) {
  const { v } = settle(S), g = c.goal, sub = S.subject.trim() || 'a simple object on a plain background', pic = v.move == 'still', rules = [...g.rules];
  if (S.goal == 'video') { const n = SHAPE[v.shape]; rules[0] = `Frame it for ${n[0].replace(/^.*\s/, '')} video at ${n[1].replace(' x ', '×')}, with the subject inside the middle of the picture.`; }
  return [`Build a 3D scene with Three.js for ${g.one}.`, '', `Subject: ${sub}`, ...(S.colors.trim() ? ['Main colours: ' + S.colors.trim()] : []), '',
    'Look:', '- Style: ' + STYLE[v.style][2], '- Place: ' + PLACE[v.place][2], '- Light: ' + LIGHT[v.light][2], '- Camera: ' + CAM[v.cam][2], '- Movement: ' + (pic ? 'Keep the subject still. Let me drag to look around.' : MOVE[v.move][2]), '',
    'How to build the subject:', '- ' + KIND[v.kind][2].replace('a real Text object with depth', 'TextGeometry or extruded shapes'), '',
    ...(c.words.length ? ['Use these techniques. Adapt the object in each example to my subject:', ...c.words.map(([n, q]) => `- ${n}: ${q}`), ''] : []),
    `What matters for ${g.one}:`, ...rules.map(r => '- ' + r), '', 'Technical rules:',
    ...(S.safe ? ['- Put everything in one HTML file. Do not load outside images, models or HDR files.', '- Make textures in code with CanvasTexture, and reflections with RoomEnvironment and PMREMGenerator.'] : []),
    '- Clamp renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)).', '- Use outputColorSpace = THREE.SRGBColorSpace, PCFShadowMap and THREE.Timer.', '- Do not use outputEncoding, useLegacyLights, PCFSoftShadowMap or THREE.Clock.', '',
    'When it works, tell me in simple words which values I can change to adjust the look.'].join('\n');
}
const NEXT = [
  ['The shape looks wrong', 'Take screenshots of the subject from the front, side and top. List the three biggest differences from a real one, in size and outline. Fix those first, then show me the same three views again.'],
  ['It looks flat or dull', 'Improve the light only. Make the key light larger and warmer, lower the fill, and add a thin bright rim light behind the subject. Make sure shiny parts have something bright to reflect. Show me before and after.'],
  ['It looks fake', 'Make it more believable. Round every sharp edge slightly, vary the roughness on each surface, add small wear and dust where it makes sense, and check every object is at real size. Show me a close-up.'],
  ['Make the final render', 'The test looks good. Save the Blender file, run the full render with the settings from my first message, and tell me where the file is saved.']];
const TRY = ['A glass perfume bottle on wet black rock at sunset', 'A chai stall on a rainy street at night with glowing signs', 'A cute cartoon robot watering flowers in a garden', 'A cosy bedroom with a cat sleeping by the window', 'A gold logo that says NISHTEK, slowly turning'];
return { OPT, LABEL, words, settle, blender, three, NEXT, TRY };
})();
