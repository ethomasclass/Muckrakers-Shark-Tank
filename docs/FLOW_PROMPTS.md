# The Searchlight Fund: Google Flow art prompts

Same process as Supranational. Flow makes the pictures, and exact text and numbers are laid over the art in code, because Flow garbles lettering. Make the **style test first** (Cornelia Hale), send it to me, and once the look is locked, do the rest of the cast, then the stage, then the exhibits.

---

## 1. The stage (one background for every pitch)

Make it at 16:9, landscape. It's the same layout as the Supranational summit stage, so the engine's layering carries over.

> Semi-realistic illustrated interior, like a polished animated feature background painting: smooth painterly shading, soft gradients, warm refined palette. The editorial boardroom of a New York magazine at night in 1906. Close, straight-on broadcast-style shot. A carved dark-oak lectern fills the bottom left of the frame; its flat top sits about 65% of the way down and its front runs off the bottom edge; a small green-shaded brass desk lamp glows on one corner of it. Behind the lectern, a soft pool of warm light. The right half of the frame is a large, flat, blank white projection screen in a simple carved oak frame, facing the camera squarely, lit by a cone of light from an unseen magic lantern, completely empty. Background: dark walnut wainscoting, tall arched windows showing gaslit Park Row and the Brooklyn Bridge in the night haze, a wall of wooden printer's type cases, and through a glass partition a large black iron printing press in shadow. Above the screen, a round brass emblem of a searchlight throwing a beam, no lettering. Warm amber electric bulbs, faint haze, deep navy and oxblood accents. No people, no text, no letters, no logos other than the brass searchlight emblem.

**Lectern overlay:** once the stage is picked, I'll cut the lectern and lamp out in code as a foreground layer, so you don't need a second image.

---

## 2. Character style block

Paste this **before every character prompt**. It's the Supranational block with period clothing added.

> Semi-realistic illustrated character, like a polished animated feature concept or high-end editorial illustration: natural human proportions (not oversized head, not cartoony), clean smooth confident lines with soft tapered edges, smooth painterly shading with soft gradients, subtle warm blush on cheeks and nose, refined palette with warm skin tones. Historically accurate clothing and grooming for the United States in 1906. [character] Framed from mid-thigh up so they fill most of the frame, facing the viewer at a slight three-quarter angle, a little space above the head. Plain solid flat chroma-key green background (#00B140), no shadow on the background, no text, no logos, no other people. Mouth closed.

## 3. The cast

The five muckrakers are real people, so these prompts follow their real appearance in 1906. Each prompt ends on a personality cue so the faces read differently from across a classroom.

1. **Cornelia Hale** (publisher, briefing, invented). *Do this one first as the style test.*
   > A confident magazine publisher, a woman about 50, with silver-streaked dark hair swept up in a full Gibson-style pompadour. A tailored deep-oxblood wool jacket with leg-of-mutton sleeves over a white high-necked shirtwaist, and a small brass searchlight pin at her collar. Reading spectacles on a fine chain. One hand resting on a rolled-up proof sheet. Shrewd, warm, amused eyes; a publisher who has heard every pitch.

2. **Jacob Riis** (age 57)
   > Jacob Riis, Danish-American journalist and photographer, age 57. A broad, sturdy man with a large, full brown walrus mustache going grey, a receding hairline with short hair at the sides, small round wire-rimmed spectacles, and a strong jaw. A slightly rumpled dark brown wool three-piece suit, a white wing collar and a dark necktie. He holds a wooden box camera with a brass lens under one arm. A kind, earnest, slightly weary face, a big-hearted reporter.

3. **John Spargo** (age 30)
   > John Spargo, English-born American socialist writer, age 30. A lean young man with thick dark brown hair combed back, a full dark mustache, a strong nose and serious deep-set eyes. A plain dark grey sack suit, slightly worn, a soft white collar and a narrow dark tie. He holds a well-worn notebook and a pencil. Intense, sincere and a little angry, a working man who became a writer.

4. **Ida Tarbell** (age 49)
   > Ida M. Tarbell, American investigative journalist, age 49. A tall, slender woman with dark brown hair parted in the center and pulled back into a soft low bun, strong dark eyebrows, a long straight nose and calm intelligent eyes. A dark navy high-collared wool dress with a fitted bodice and a simple cameo brooch at the throat. She holds a thick stack of papers tied with a cloth tape. Composed, precise and unshakable, a scholar who checks everything twice.

5. **Ida B. Wells-Barnett** (age 44)
   > Ida B. Wells-Barnett, African American journalist and civil rights leader, age 44. A woman with medium-dark brown skin, dark hair worn up in a neat full pompadour, a round face, a firm mouth and direct, steady dark eyes. A black silk high-necked dress with a white lace jabot at the throat and a gold oval brooch. She holds a folded newspaper at her side. Dignified, fearless and resolute; she will not look away.

6. **Lincoln Steffens** (age 40)
   > Lincoln Steffens, American journalist, age 40. A slim man with a neat, pointed brown Van Dyke beard and a trimmed mustache, short brown hair with straight bangs combed forward across the forehead, and sharp, quick, intelligent eyes. A well-cut charcoal three-piece suit, a white high collar and a dark bow tie, with a watch chain across the waistcoat. One hand slightly raised as if making a point. Wry, curious and a little ironic, a reporter who has seen behind every door at city hall.

7. **Chester "Scoop" Malloy** (yellow-press reporter, the trap, invented)
   > A charming, handsome newspaperman about 38, with slicked-back dark auburn hair, a neat waxed mustache and a bright, winning, confident smile. A sharp checked brown suit with a fancy patterned silk waistcoat, a jaunty tilted straw boater hat, and a press card tucked in the hatband, which is blank with no lettering. A carnation in his lapel. A folded newspaper under one arm. Likeable, energetic and trustworthy-looking, not a villain: no sneer, no shifty eyes.

## 4. Mouth and blink frames (edits of the base)

These are the same as Supranational. **Always edit from the closed-mouth base, never from another edit.**

- **mid:** `Edit this exact image. Change ONLY the mouth: slightly open, as if saying "eh", showing a little of the top teeth. Keep everything else exactly identical: face, hair, clothes, pose, framing, colors, line style and green background.`
- **open:** `Edit this exact image. Change ONLY the mouth: open wide, as if saying "ah". Keep everything else exactly identical.`
- **oo:** `Edit this exact image. Change ONLY the mouth: lips rounded and pushed forward, as if saying "oo". Keep everything else exactly identical.`
- **blink:** `Edit this exact image. Keep the closed mouth. Change ONLY the eyes: fully closed and relaxed, mid-blink. Keep everything else exactly identical.`

For Riis, Spargo, Steffens and Malloy, the mustache has to move with the mouth. If an edit redraws the whole mustache, that's fine, because my script copies over only the mouth area.

---

## 5. Exhibits on the lantern screen

Add this line before each exhibit prompt: *"Semi-realistic painterly illustration, same style as a polished animated feature background, 16:9, no text, no letters, no numbers."* Charts, documents and maps (marked **code**) I draw myself, so they don't need Flow.

| Tag | Exhibit | Made by | Flow prompt (scene only) |
|---|---|---|---|
| b1 | "The Man with the Muck-rake" | Flow | A crowd of reporters in 1906 overcoats and bowler hats on a busy Park Row sidewalk at dusk, newsboys waving papers, tall newspaper buildings behind |
| b2 | Is it true? | code | Three icons: document, photograph, named witness |
| b3 | Is there a fix? | code | A gavel and the Capitol dome |
| b4 | The yellow papers, 1898 | Flow | A newsstand in 1898 buried under huge sensational front pages with giant black headline bars (no readable letters) and crowds grabbing copies |
| ri1 | The tenements | Flow | A narrow, dark New York tenement airshaft seen from the bottom, laundry lines crossing, dim windows, a sliver of sky far above |
| ri2 | Landlords' returns | code | Bar of 15–30% returns |
| ri3 | Flash powder | Flow | A photographer in 1890 raising a pan of exploding white flash powder in a cramped, dark tenement room; the bright flash lights up bare walls, a single cot and an iron stove (no people's faces in detail) |
| ri4 | Tenement House Act, 1901 | code | Before and after floor plan: windows, toilet, fire escape |
| sp1 | Coal country | Flow | A huge black wooden coal breaker building on a Pennsylvania hillside in 1905, dust in the air, rail cars below, grey winter sky |
| sp2 | Breaker boys | Flow | Inside a dim coal breaker: rows of young boys in caps sitting on wooden boards over sloping coal chutes, picking slate, coal dust hanging in shafts of light (seen from behind and the side, faces mostly in shadow) |
| sp3 | 50–60 cents a day | code | Wage card |
| sp4 | A national law | code | Map: each state's different rule |
| ta1 | Oil country | Flow | Wooden oil derricks crowded along a creek valley in western Pennsylvania, 1870s, muddy roads, barrels stacked high |
| ta2 | Secret deals with the railroads | Flow | A long freight train of wooden oil tank cars at a rail yard at dusk, a single lit office window by the tracks |
| ta3 | Nine of every ten barrels | code | Bar chart |
| ta4 | The documents | Flow | A wooden desk piled with bound court records, ledgers and railroad rate sheets tied with tape, lit by a green-shaded lamp (no readable text) |
| we1 | Memphis, 1892 | Flow | A small wrecked newspaper office at night: an overturned hand press, scattered type on the floor, a smashed front window, papers everywhere (no people) |
| we2 | "The greatest publicity" | Flow | An empty railroad depot platform in the 1890s with a parked excursion train and bunting, a long shadow across the boards, ominous dusk light (no people, no violence shown) |
| we3 | Their own numbers | code | Chart: share of victims even charged |
| we4 | A federal law | code | The Capitol and a blank bill |
| st1 | St. Louis | Flow | The St. Louis riverfront in 1900: steamboats at the levee, the Eads Bridge, a busy wharf and brick warehouses |
| st2 | The city for sale | Flow | A smoky back room at city hall: a cigar box stuffed with cash on a table between two men's hands in suit sleeves, faces out of frame |
| st3 | The poorhouse pantry | Flow | A fancy banquet table set with jellies, wheels of imported cheese and bottles of French wine, in front of a shabby bare institutional wall |
| st4 | Joseph Folk | code | Courtroom card: "Convicted" |
| ma1 | The Maine, 1898 | Flow | A battleship burning and sinking in a tropical harbor at night, dramatic orange glow on the water |
| ma2 | The Red Hand | Flow | A moody reservoir at dusk with a stone gatehouse, mist on the water, a single figure in a long coat far away (deliberately vague and unproven) |
| ma3 | The headline | code | Giant sensational front page |
| ma4 | Half a million copies | code | Stack of papers |

**Note on Wells-Barnett's exhibits:** her script is voiced as written in the packet, but the pictures show places and records, never violence. That's on purpose, and I'd suggest keeping it.

---

## 6. File handoff

Upload the images here in the thread, or to a Drive folder you share with me. Name them however you like, but tell me which is which: for example, `riis-closed.png`, `riis-mid.png`, `stage.png`, `ex-ri1.png`. I'll key them, line up the frames, and record everything in `tools/sprite_frames.json`.
