/* How to ask for each word in Blender (names checked in Blender 5.3).
   Line = word number | what to ask for. "-" means Blender already handles it. "x" means it only exists in browsers or game engines. */
window.BLENDER = {};
`0|Build the main shapes from clean, evenly sized quads.
1|Render the points, edges and faces as thin overlay geometry using a Wireframe modifier on a copy.
2|Use smooth, detailed meshes for the main subject and simple low-poly meshes in the background.
3|Add a Wireframe modifier to a copy of the subject and give it a glowing Emission material.
4|Keep edge loops flowing around the form, and add loops wherever a part bends.
5|Keep poles away from curved, shiny areas so highlights stay smooth.
6|Make every mesh watertight: merge doubles, fill holes and check for non-manifold edges.
7|Recalculate normals so every face points outward.
8|UV unwrap the subject with Smart UV Project or seams hidden on the back.
9|Keep texture detail the same size on every object.
10|Use UDIM tiles for the main subject so it holds up in close shots.
11|Shade curved parts smooth by angle, and add a Weighted Normal modifier.
12|Add a Bevel modifier with 3 segments and an angle limit of 30 degrees to every hard edge. Keep it small, about 1 to 3 percent of the object size.
13|Lower the triangle count with a Decimate modifier while keeping the outline.
14|Add small repeated detail parts such as bolts, vents and trims to large plain surfaces.
15|Add a Subdivision Surface modifier, 2 levels in the viewport and 3 for the render, with supporting edge loops.
16|Smooth the triangle mesh with a Subdivision Surface modifier after converting tris to quads.
17|Use adaptive subdivision in Cycles so close surfaces get more detail.
18|Build the flowing parts from Bézier curves with a bevel depth.
19|Make the shape by extruding a flat outline, or by spinning a profile with a Screw modifier for round objects.
20|Cut openings with Boolean modifiers using the Exact solver, then bevel the new edges.
21|Blend simple shapes smoothly into one form with an SDF grid in Geometry Nodes, or metaballs if that is not available.
22|Use metaballs for the liquid, blobby parts, then convert them to a mesh.
23|Turn the volume into a mesh with a Volume to Mesh modifier.
24|Turn the subject into cubes with a Remesh modifier in Blocks mode.
25|Show the subject as thousands of small points using Mesh to Points in Geometry Nodes.
26|x
27|x
28|x
29|x
30|Build it from adjustable numbers with Geometry Nodes, and expose size, count and randomness.
31|Grow the plants by repeating a simple branching rule, with random angles and thinner branches at each level.
32|Build each building from rules: ground floor, repeated floors, windows, then a roof.
33|Fill a grid with matching tiles so that every edge lines up with its neighbour.
34|Use a Voronoi Texture for the cracked or cell pattern.
35|Triangulate the surface for a faceted look.
36|Drive the surface variation with a Noise Texture.
37|Drive the surface variation with a Noise Texture at a low scale.
38|Drive the surface variation with a Noise Texture at a low scale.
39|Use a Voronoi Texture set to Distance to Edge for a cell pattern.
40|Use a White Noise Texture for blocky random values.
41|Use a Gabor Texture for directional, brushed noise.
42|Spread the points evenly, with no clumps, using Poisson Disk distribution.
43|Use a Noise Texture with 6 to 8 levels of detail so there are big and small features.
44|Make sharp mountain ridges with a Noise Texture set to Ridged Multifractal.
45|Feed one Noise Texture into the coordinates of another for swirling patterns.
46|Shape the ground from a dense grid moved up and down by a Noise Texture.
47|Add erosion lines to the slopes: narrow channels running downhill and smoother ground at the bottom.
48|Scatter objects with Distribute Points on Faces in Poisson Disk mode so they never overlap.
49|Scatter copies with Geometry Nodes, with random turn, random size from 0.7 to 1.3, and gaps.
50|Build it with Geometry Nodes so I can change it with sliders.
51|Use instances for every repeated object, not separate copies of the mesh.
52|Use Geometry Nodes instances for every repeated object.
53|Use linked duplicates that share mesh data.
54|Join small static parts into one object per material.
55|x
56|Use physically based materials only: a Principled BSDF on every object with realistic values.
57|Set Metallic to exactly 0 or 1, and control the look with Roughness.
58|Use the Principled BSDF for every surface.
59|Give the matte parts Roughness 0.9 or more and no Coat.
60|Raise Diffuse Roughness to about 0.8 for a dusty, clay-like surface.
61|Give it a simple old-fashioned highlight using a Glossy BSDF mixed with a Diffuse BSDF.
62|Use the Principled BSDF with GGX highlights.
63|Use the Principled BSDF, which follows OpenPBR.
64|Layer materials with Mix Shader nodes and a mask.
65|Shade faceted parts flat and curved parts smooth.
66|Use a plain Emission material so light does not affect it.
67|Give every material a clear base colour. Avoid pure black and pure white.
68|Vary Roughness between objects: polished 0.1 to 0.2, painted 0.4, rough 0.8. Never leave everything at 0.5.
69|Set Metallic to 1 with Roughness 0.15 to 0.35 on the metal parts, and give them something bright to reflect.
70|Keep Specular IOR Level at 0.5 on non-metals.
71|Give the paint a glossy top layer: Coat Weight 1, Coat Roughness 0.03.
72|Add Sheen Weight 0.5 with Sheen Roughness 0.4 on the cloth for soft, bright edges.
73|Add rainbow film: Thin Film Thickness about 400 nm with Thin Film IOR 1.4.
74|Use Anisotropic 0.7 for brushed metal so highlights stretch in one direction.
75|Make real glass: Transmission Weight 1, Roughness 0 to 0.05, IOR 1.45, and give the walls real thickness.
76|Set the correct IOR: water 1.33, glass 1.45 to 1.52, diamond 2.42.
77|Tint thick glass or liquid with a Volume Absorption node so deep parts look darker.
78|Split light into colours inside the glass with Transmission Dispersion Scale around 0.3.
79|Let light soak into the soft material: Subsurface Weight 0.2 to 0.4, with a small Subsurface Scale that matches the real size.
80|Let light pass through leaves and thin cloth with a Translucent BSDF mixed in at about 40 percent.
81|Brighten the edges with a Layer Weight node set to Fresnel.
82|-
83|Use the Alpha input with a cut-out texture for leaves, labels and fences.
84|Give thin objects real thickness with a Solidify modifier.
85|Make a detailed base colour texture with procedural nodes, not one flat colour.
86|Add fine surface detail with a Bump node driven by a Noise Texture.
87|Add fine surface detail with a Bump node at strength 0.1 to 0.3.
88|Use real displacement on the ground and large rough surfaces, on a dense mesh.
89|Use a Bump node for shallow surface depth.
90|Use real displacement for deep bricks and stones.
91|Break up reflections with a Noise Texture driving Roughness, with small smudges and fingerprints.
92|-
93|Darken the gaps and corners slightly with an Ambient Occlusion node.
94|Add wear on the edges and dirt in the gaps, using the Bevel or Ambient Occlusion node as a mask. Keep it subtle.
95|Make thin parts glow more than thick parts when light is behind them.
96|Use Emission Color with Emission Strength 5 to 20 on the parts that should glow.
97|Move the water texture along the direction of flow by animating its Mapping node.
98|Mix grass, dirt and rock on the ground with noise masks, and show rock where the slope is steep.
99|Add a second, much finer bump layer for close-up detail.
100|x
101|Light the scene with a 360 degree sky or HDRI in the World.
102|Add labels and stickers as thin planes held just above the surface with a Shrinkwrap modifier.
103|Use a Tangent node so brushed highlights follow the shape.
104|Use Object coordinates with Box projection so textures need no UV map.
105|Hide texture repeats by mixing two scales and rotations with a noise mask.
106|Control texture size and position with a Mapping node.
107|Use world position for textures so neighbouring objects match.
108|-
109|Set Image Texture interpolation to Closest for sharp pixels.
110|-
111|-
112|x
113|x
114|Mark colour textures as sRGB and roughness, bump and normal textures as Non-Color.
115|x
116|Make all textures with shader nodes, so no image files are needed.
117|Add a Sun light, strength 3 to 5 and angle 0.5 degrees for crisp shadows or 5 degrees for soft ones.
118|Add small Point lights with a soft radius near lamps.
119|Add a Spot light with Blend 0.5 for a soft-edged pool of light.
120|Use large Area lights for soft, flattering light. Bigger is softer.
121|Light the scene softly from above with a World gradient: cooler sky, warmer ground.
122|Keep World light low, about 0.1 to 0.3, so shadows still have shape.
123|Make the lamps, signs and screens really give off light with Emission Strength 5 to 20.
124|Use three lights: a large warm key at 45 degrees, a weaker cool fill on the other side, and a bright rim behind the subject.
125|Put visible lamps in the scene and add a soft light next to each one to help it.
126|Set light colour by temperature: about 3200 K for the warm key and 6500 K for the cool fill.
127|Set light power in watts and let it fall off naturally with distance.
128|Break up the light with a leaf or window-frame shadow by placing a cut-out object between the light and the subject.
129|Use light linking so the rim light only touches the subject.
130|Give shiny surfaces something to reflect: a World HDRI or sky, plus large softbox planes just out of view.
131|Use an HDRI in the World if I give you one. Otherwise use a Sky Texture.
132|-
133|-
134|-
135|Bake the lighting to a texture for the exported model.
136|Add an irradiance light probe volume around the scene when using EEVEE.
137|Turn on ray tracing in EEVEE so light bounces between objects.
138|Use bounced light: Cycles, or ray tracing in EEVEE.
139|Use bounced light: Cycles, or ray tracing in EEVEE.
140|Use bounced light: Cycles, or ray tracing in EEVEE.
141|Use bounced light: Cycles, or ray tracing in EEVEE.
142|Add an irradiance light probe volume around the scene when using EEVEE.
143|Use Cycles so light bounces realistically.
144|Use Cycles so light bounces realistically.
145|x
146|Render the final picture with Cycles, with adaptive sampling and denoising on.
147|Use Cycles with at least 4 diffuse bounces so colours spill onto nearby surfaces.
148|Let both colour and reflections bounce between objects with Cycles.
149|Every light must cast shadows, and every object must sit on the ground with a visible contact shadow.
150|Keep shadow edges clean in EEVEE by raising the shadow resolution.
151|-
152|-
153|-
154|Make shadows sharp at the contact point and softer further away by giving lights a real size.
155|-
156|-
157|-
158|Let the Point lights cast shadows in every direction.
159|x
160|Use ray-traced shadows with a real light size.
161|Make sure small gaps under objects are dark. Nothing may float.
162|x
163|x
164|Control shadow softness with light size: small for hard, large for soft.
165|Darken corners and creases gently with ambient occlusion.
166|Darken corners and creases gently with ambient occlusion.
167|Darken corners and creases gently with ambient occlusion.
168|Darken corners and creases gently with ambient occlusion.
169|Darken corners and creases gently with ambient occlusion.
170|-
171|Give the floor a clean mirror reflection: Roughness 0.05 to 0.15.
172|Add a sphere light probe near the shiny subject when using EEVEE.
173|Add a box-shaped sphere light probe to the room when using EEVEE.
174|Turn on ray tracing in EEVEE so floors and metal show real reflections.
175|Turn on ray tracing in EEVEE so floors and metal show real reflections.
176|Use rougher, blurry reflections on the floor: Roughness 0.25 to 0.4.
177|Use Cycles for exact reflections.
178|x
179|-
180|Turn on ray tracing and material refraction in EEVEE, or use Cycles.
181|Use Cycles for glass, with at least 12 transmission bounces.
182|Add bright light patterns under the glass or water, using Cycles caustics or a Voronoi light texture.
183|Add a Sky Texture to the World, using Multiple Scattering, and match the sun to my time of day.
184|Set Sky Texture sun elevation low for orange light, high for blue.
185|Fade far objects into the sky colour with light fog so distance is easy to read.
186|Fill the scene with thin fog using a Volume Scatter box, density 0.01 to 0.05.
187|Make visible light beams: thin Volume Scatter fog with a strong light shining through gaps.
188|Make moving waves with an Ocean modifier.
189|Make a realistic sea with an Ocean modifier, with foam turned on.
190|Make gentle ripples with two moving Noise Textures in a Bump node.
191|Make shallow water clear and deep water darker, with white foam where it touches land.
192|Make the ground look wet: darken the base colour and lower Roughness to 0.05 to 0.2.
193|Add puddles using a noise mask that switches the ground between rough and mirror smooth.
194|Add snow on top-facing surfaces only, with a soft thick edge and slight subsurface light.
195|Add thin falling rain streaks and small drops on nearby surfaces.
196|Add tiny floating dust specks that catch the light.
197|Set the camera focal length on purpose: 85 mm for flattering subjects, 24 mm for big spaces.
198|Use an orthographic camera at an isometric angle.
199|Turn on camera depth of field, focus on the subject, f-stop 2.8.
200|Use f-stop 1.4 with small bright lights behind the subject for round bokeh.
201|Make it feel like a miniature: high camera angle, long lens and very shallow depth of field.
202|Animate the focus distance from the foreground to the subject.
203|Add slight lens distortion in the compositor.
204|Add a tiny amount of colour fringing with Lens Distortion, dispersion 0.01 or less.
205|Darken the picture edges slightly in the compositor.
206|Add a faint red glow around very bright areas.
207|Turn on motion blur with a shutter of 0.5.
208|Add gentle handheld camera sway with a small Noise modifier on the camera animation.
209|Adjust Exposure so the subject is clear and bright areas keep detail.
210|Set camera clip start and end to fit the scene.
211|Save a full-range OpenEXR as well as the normal picture.
212|Set the view transform to AgX with the Medium High Contrast look.
213|Add a Glare node set to Bloom in the compositor. Only real light sources should glow.
214|Add a soft blur in the compositor.
215|Apply one consistent colour grade in the compositor.
216|Grade with a Color Balance node: slightly cool shadows, slightly warm highlights.
217|Use teal shadows and warm highlights, gently.
218|Add very light film grain.
219|-
220|Sharpen the final picture slightly in the compositor.
221|-
222|Add a retro screen look with scan lines and colour fringing.
223|x
224|x
225|x
226|x
227|x
228|Make a hologram: transparent blue Emission, brighter edges with Fresnel, and thin moving stripes.
229|Dissolve the object with an animated noise mask on Alpha and a glowing edge.
230|Make an energy shield: a transparent sphere with bright Fresnel edges.
231|Use a labyrinth-like pattern made from warped noise.
232|x
233|Use toon shading: Shader to RGB into a Color Ramp set to Constant with 3 steps. This needs EEVEE.
234|Limit shading to 3 or 4 flat colour steps with a Constant Color Ramp.
235|Shade from warm in the light to cool in the shadow with a Color Ramp.
236|Add black outlines with a flipped Solidify modifier, using a black backface-culled material.
237|Draw ink lines with Freestyle or a Line Art modifier.
238|Shade the dark areas with crossed ink lines.
239|Shade with comic dots that get bigger in the shadows.
240|Add a Kuwahara node in the compositor for a painted look.
241|Give it a watercolour look: soft edges, paper texture and a Kuwahara node.
242|Give it an anime film look: two-step shading, painted sky and soft bright colours. This needs EEVEE.
243|Give it an old PlayStation look: very low-poly models, tiny textures with Closest interpolation, and a small render size.
244|Use only a few colours with a dotted dithering pattern.
245|Make a blueprint look: white wire lines on deep blue.
246|Use one matte clay material on everything, with soft light and tiny fingerprints in the bump.
247|Make frosted glass: Transmission Weight 1 with Roughness 0.3 to 0.5, over bright shapes.
248|Create the particles with Geometry Nodes instances.
249|Create the particles with a Simulation Zone in Geometry Nodes.
250|Add smoke puffs and sparks as small soft particles.
251|Add glowing trails that follow the moving object, made from curves that fade out.
252|Move the particles along swirling noise so they flow like smoke.
253|Cover the surface with short fur or turf using hair curves.
254|Cover the ground with grass blades as instances, with random height, lean and colour.
255|Add real hair or fur with hair curves and a Principled Hair BSDF.
256|Give the windows lit rooms with simple furniture and curtains behind the glass.
257|Break the object into pieces and drop them with Rigid Body physics, then bake it.
258|Use Cloth physics so the fabric falls and folds naturally, then bake it.
259|Use a small smoke simulation and bake it.
260|Use a FLIP liquid simulation for the splash, at low resolution first, then bake it.
261|Move the group like a flock, each keeping a small distance.
262|Rig the character with an armature and simple automatic weights.
263|Use inverse kinematics on the arms and legs so feet stay planted.
264|Add small follow-through so loose parts settle a moment after the main movement.
265|Ease every movement in and out. No sudden starts or stops.
266|-
267|-
268|-
269|x
270|x
271|-
272|x
273|-
274|-
275|-
276|x
277|-
278|x
279|x
280|x
281|x
282|-
283|-
284|-
285|Make a simpler version of each model for far away.
286|x
287|-
288|-
289|-
290|Export the finished model as a GLB with modifiers applied.
291|Turn on Draco compression in the GLB export.
292|Bake procedural materials to image textures before exporting.
293|x
294|x
295|x
296|Tell me the triangle count and render time.`.split('\n').forEach(l => { const k = l.indexOf('|'); window.BLENDER[l.slice(0, k)] = l.slice(k + 1); });
