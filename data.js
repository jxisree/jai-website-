// Edit the story text per project here. Each paragraph is one string.
const PROJECTS={
industry:{highlighted:true,hasSensors:true,title:'Industry Project',meta:'Year 3 Project (2026) · Industry',tags:['Digital Twin', 'Group Work', 'Collaborative', 'Recommendation Report'],n:12,spaces:[1, 9, 10, 11, 12],drawings:[2, 3, 5, 6],captions:{
 '01':['SO Drama! Studios','Real-time digital twin exterior and campus visualisation integrating smart building sensors.'],
 '02':['Site Zoning','Site context mapping the theaters, studios, offices, and parking circulation.'],
 '03':['Sensor Placement','Floor plan mapping temperature, air quality, energy meter, and Xovis occupancy sensors.'],
 '05':['Environmental Heatmap','Axonometric analysis comparing occupancy, thermal, and environmental performance across floors.'],
 '06':['Sensor Lifecycle Timeline','Comparison of Xovis, air quality, temperature, and energy meter lifespans and Twinview integration.'],
 '09':['Conference & Briefing Room',[
  '<strong>Xovis &amp; Air Quality:</strong> Detects when the room fills up for a long meeting and sees CO₂ rising, automatically boosting fresh airflow so people don\'t get drowsy.',
  '<strong>Temperature &amp; Energy Meter:</strong> Pre-cools or heats the room only when booked or occupied, while cutting power to the large display and linear ceiling lights once everyone leaves.'
 ]],
 '10':['Music & Performance Studio',[
  '<strong>Temperature &amp; Air Quality (Humidity):</strong> Acoustic instruments like the grand piano, violin, and cello are very sensitive to shifts in heat and moisture; steady climate tracking protects the wood and keeps instruments in tune.',
  '<strong>Energy Meter &amp; Xovis:</strong> Monitors power draw from amplifiers and studio gear while tracking ensemble occupancy so climate control adjusts quietly without disrupting recordings.'
 ]],
 '11':['Broadcast & Recording Studio',[
  '<strong>Temperature &amp; Energy Meter:</strong> High-powered studio spotlights generate heavy heat and draw lots of electricity; energy meters track shoot power loads while temperature sensors trigger extra cooling to keep crew and talent comfortable.',
  '<strong>Air Quality &amp; Xovis:</strong> Tracks crew headcount and monitors dust or haze levels so ventilation clears the air between takes.'
 ]],
 '12':['Dance Rehearsal Studio',[
  '<strong>Temperature &amp; Air Quality:</strong> High-energy workouts spike body heat, humidity, and CO₂ fast; these sensors automatically ramp up air conditioning and fresh air intake to keep dancers cool and safe.',
  '<strong>Xovis &amp; Energy Meter:</strong> Tracks class attendance to verify room capacity limits and ensures track lighting and HVAC dial down during empty hours.'
 ]]
},video:{id:'REKk7U5g2jw',url:'https://youtu.be/REKk7U5g2jw',title:'Full Process Video',caption:'Want to know our full process? Watch this video.'},story:[
 'The project aims to create a real-time digital replica of SO Drama!’s studios and rehearsal spaces, to improve operational efficiency, user comfort, and facility management by using digital twin sensors.',
 'By integrating occupancy, environmental, and energy data into a single dashboard, facility managers can make informed decisions, optimize studio usage, enhance user experience, and reduce operational costs.',
 'SO Drama! Digital Twin is a smart building management solution powered by Twinview, a UK-based Digital Twin platform.']},
neer:{highlighted:true,hasMindmap:true,title:'Project N.E.E.R',meta:'AYDA 2027 · Competition',heroVideo:'assets/v/neer.mp4',tags:['Futuristic', 'Flood', 'Communal – Living', 'Celebration', 'AYDA 27'],n:7,spaces:[1, 2, 3, 4],drawings:[6, 7],captions:{
 '01':['Central Courtyard & Urban Farm','Buoyant communal courtyard where residents gather to cultivate crops beneath the sweeping timber and glass atrium.'],
 '02':['Flood-Adaptive Masterplan','Aerial perspective along the Geylang River showing the circular co-living hub and buoyant lily-pad platforms adapting to rising water levels.'],
 '03':['Community Cafe','A cosy everyday spot with woven rattan booths and warm pendant lighting for morning coffee, quick bites, and moments of connection.'],
 '04':['Sleeping Pods','Warm, calming private living pods designed with natural timber, soft lighting, and compact study nooks for everyday comfort.'],
 '05':['Site Plan','Radial site layout along the Geylang River integrating the circular co-living hub, elevated access walkway, and water retention basin.'],
 '06':['Presentation Board 1 — Concept & Spaces','Floor plans (Levels 1–4 & Roof), exploded axonometric, communal spaces, and the 8 seasonal flood cycles of Project N.E.E.R.'],
 '07':['Presentation Board 2 — Tectonics & Systems','Section perspective, buoyant lily-pad platform details, amphibious pontoon floor system, and the climate-responsive kinetic parametric roof.']
},story:[
 'Project N.E.E.R (Neighbourhoods Evolving through Ecology & Relationships) was developed as an entry for <strong class="hl-teal">AYDA 2027</strong>. It is a future flood-adaptive co-living community beside the Geylang River that embraces seasonal flooding, transforming rising waters into opportunities for everyday living, community gatherings, and cultural celebrations.',
 'We do not fight with water — we welcome it, prepare for it, and celebrate it. Through buoyant lily-pad platforms, an amphibious floor system, and a kinetic climate-responsive parametric roof, the architecture adapts dynamically to changing water levels while strengthening social connections and community resilience.']},
green:{highlighted:true,clearDraw:true,title:'Green Building',meta:'Year 2 Project (2025) · Digital Modelling',heroVideo:'assets/v/green.mp4',heroFade:true,tags:['Pair Work', 'BIMM', 'Sustainability', 'Nature', 'School'],n:9,spaces:[1, 4, 5, 6, 7, 8],drawings:[2, 3, 9],captions:{
 '01':['Nature','Surrounded by lush greenery, the building is immersed within nature, creating a calming and restorative environment for its users.'],
 '02':['Level 1 Floor Plan','Level 1 floor plan showing the curved central courtyard, landscaped grounds, and flexible learning wings.'],
 '03':['Level 2 Floor Plan','Level 2 floor plan showing the upper learning wings and circulation around the central courtyard.'],
 '04':['Open Spaces for Wind & Light','Double-height central atrium and spiral stair connecting indoor study zones to the landscaped courtyard.'],
 '05':['Double Glaze Glass Facade','A double-skin facade balances daylight and thermal comfort, bringing natural light into the building while reducing heat gain from the external environment.'],
 '06':['Interior','Carefully positioned windows enhance natural ventilation and daylighting, creating comfortable, well-lit spaces while supporting the building\'s passive design strategy.'],
 '07':['Sky Light','Skylights introduce abundant natural daylight into the building while reducing reliance on artificial lighting and creating a bright, comfortable indoor environment.'],
 '08':['Solar Panels','Solar panels generate clean, renewable energy to power the building, reducing energy consumption and supporting a more sustainable built environment.'],
 '09':['Level 2 Upper Sec Floor Plan','Upper-level section floor plan detailing classroom wings, curved circulation corridor, and vertical core connections at 1:500 scale.']
},story:[
 'A green, student-focused retreat designed to maximise natural elements over artificial systems, using daylight, ventilation, and surrounding greenery to create a comfortable learning environment that strengthens the connection between people and nature.']},
home:{highlighted:true,clearDraw:true,title:'Home Is Within Us',meta:'NUS Competition (2026)',tags:['Nature','Pavilion','NUS Competition'],n:7,spaces:[3, 4, 6],drawings:[7, 2],mediaVideos:{'07':'assets/v/home-process.mp4'},captions:{
 '01':['Pavilion Overview','Competition presentation board illustrating approach, section perspective, materiality, and day-to-night views.'],
 '02':['Concept Sketch','Hand-drawn elevation showing the circular timber pavilion nestled among tall trees.'],
 '03':['Exterior','Designed as a peaceful retreat from the pace and noise of everyday life, the exterior welcomes people into a calming connection with nature. As time passes, lush greenery gradually embraces the structure, creating a more secluded and tranquil sanctuary where architecture and nature grow together.'],
 '04':['A Space Without Time','Designed to be experienced from morning to night, the space transforms with the changing light and atmosphere of the day. Whether for quiet reflection, mindful movement or simply unwinding, it offers a welcoming escape at every hour.'],
 '06':['Golden Hour','As the sun begins to set, the pavilion becomes a front-row retreat to nature\'s finest spectacle. Warm golden light filters through the surrounding greenery, creating a beautiful interplay of light and shadow while offering visitors a moment to pause and take in the breathtaking sunset.'],
 '07':['From Disconnection to Belonging','Progression from a fast-paced city through natural light and greenery toward a calm sanctuary.']
},story:[
 'Nature Is Home Within Us is a pavilion designed to reconnect people with nature in an increasingly fast-paced and urbanised world. Inspired by the idea that nature provides peace, comfort, and a sense of belonging, the design creates a journey from disconnection, through transition, to belonging.',
 'Through natural light, ventilation, greenery, and immersive spatial experiences, the pavilion encourages users to slow down, reflect, and rediscover their connection with nature, transforming the space into a sanctuary of calm and comfort.']},
orc:{clearDraw:true,title:'Open Ring Chapel',meta:'Year 2 · Studio',tags:['Human Centered','Experience','Nature','Wedding'],n:15,spaces:[1, 3, 5, 4],drawings:[2, 6, 7, 8],captions:{
 '01':['Ceremony','The chapel is deliberately situated between land and water to represent the transition from individuality to union. Guests are seated on land while the couple stands above the water, emphasizing their distinct identities and personal journeys. Following the ceremony, the separate circulation paths merge into a single route, symbolizing the couple’s union and the beginning of a shared future.'],
 '02':['Site Plan','Master site plan connecting the entrance lounge, landscaped walkways, and waterfront ceremony pavilion.'],
 '03':['The Path Of Commitment','An elevated platform where the bride and groom enter the chapel through separate walkways. As they walk, photographs suspended among the trees recall shared memories, making the journey deeply personal and symbolizing two individuals entering apart, but leaving together.'],
 '04':['Guest Lounge','In some traditions, weddings can last more than a day, so tired guests can take their breaks at the staycation place, which is also the main entrance.'],
 '05':['The Suspense Area','An area where the bride and groom catch glimpses of each other’s silhouettes before the wedding. Translucent fabric filters incoming sunlight, allowing light to pass through while softly obscuring details. As the sun’s rays hit the fabric, only the outline of the other is visible, heightening anticipation and making their eventual meeting even more powerful.'],
 '06':['Circulation & Zoning','Site diagram mapping the separate bridal walkways converging at the circular ceremony hall.'],
 '07':['Section A-A','Longitudinal section highlighting the elevated walkway and pavilion projecting out over the water.'],
 '08':['Section B-B','Cross section illustrating spatial transparency, structural supports, and shoreline transition.']
},story:[
 'Open Ring Chapel brings people together to witness and celebrate the union of two individuals in a way beyond the ordinary.',
 'More than just a building, it creates a memorable, immersive experience for both the couple and their guests, guiding them through a flowing journey where architecture, nature, and ceremony seamlessly merge.']},
aalayam:{clearDraw:true,title:'Aalayam',meta:'Year 1 · BIMM',heroVideo:'assets/v/aalayam.mp4',heroSharp:true,hasMaterials:true,tags:['BIMM','Innovative','Indian','Tradition','Hotel'],n:6,spaces:[4, 1, 5, 6],drawings:[2, 3],captions:{
 '01':['Aerial View','Traditional pitched-roof courtyard house framed by tropical greenery and gravel arrival court.'],
 '02':['Floor Plan','Spatial layout organized around a central open-to-sky courtyard connecting living, dining, kitchen, and bedrooms.'],
 '03':['Design Principles','Passive cooling, natural light, indoor-outdoor living, local materials, and community-focused spaces.'],
 '04':['Courtyard','A welcoming courtyard that connects indoor and outdoor spaces, such as the dining area and nature, enhancing natural ventilation and creating a serene atmosphere.'],
 '05':['Bedroom','A calm and comfortable bedroom designed with natural light, neutral tones, and warm textures for relaxation.'],
 '06':['Kitchen','An open and functional kitchen featuring natural materials, warm wood tones, like how it is in India, and abundant natural light.']
},story:[
 'Aalayam reimagines the traditional Chettinad courtyard experience as a boutique heritage hotel in Singapore, welcoming families and guests from diverse cultural, racial and religious backgrounds. Inspired by the rich architectural heritage of Chettinad, India, the design celebrates its traditional courtyards, intricate details and cultural charm, complemented by subtle modern elements. Through private en-suite rooms, a communal courtyard, traditional swings and thoughtfully curated spaces, Aalayam offers guests an immersive cultural experience, celebrating heritage, togetherness and the beauty of cultural diversity while embracing the comforts of contemporary living.']},
momentum:{clearDraw:true,title:'Momentum Hub',meta:'Year 2 · Studio',tags:['BIMM','Innovative','Dynamic','Experimental','Commercial'],n:15,spaces:[1, 8, 9, 10, 11, 14],drawings:[4, 5, 6, 7, 3, 13, 2],captions:{
 '01':['Exterior & Climbing Wall','Biomimetic honeycomb facade paired with a full-height outdoor climbing wall and shaded ground pool.'],
 '02':['Exploded Axonometric','Multi-level programmatic stack from basement pool and ball pit up to courts, high elements, and rooftop solar garden.'],
 '03':['East Elevation','Perforated corten-toned hexagonal screen expressing internal circulation and roof garden greenery.'],
 '04':['Level 1 Plan','Ground floor entry, sunken swimming pool, climbing zone, and playful multi-level atrium.'],
 '05':['Level 2 Plan','Cafe seating, social terraces, and stepped circulation bridging the active central void.'],
 '06':['Level 3 Plan','Indoor basketball and multipurpose sports courts linked to spectator and activity zones.'],
 '07':['Level 4 Plan','Top-floor landscaped pods and open gathering pockets overlooking the surrounding neighborhood.'],
 '08':['Cafe','Double-height community café set beneath suspended high-element walkways inspired by vascular bundles—creating a playful, vertically connected social hub where diners and overhead climbers interact across levels.'],
 '09':['Laser Tag Room','Neon-lit interactive arena offering dynamic indoor play and group recreation.'],
 '10':['Roof Garden','Elevated landscaped terrace woven with shaded seating pockets and winding planter beds inspired by cellular growth—accessible via an integrated rock-climbing wall that transforms vertical circulation into an active ascent to a calm, interactive green retreat.'],
 '11':['Volleyball Court','A double-height indoor court anchored by sprung timber flooring, integrated spectator bleachers, and natural clerestory daylighting—bringing athletes and spectators together in a vibrant, active social hub.'],
 '13':['Section D-D','Cross section revealing the subterranean ball pit and pool connected vertically to high-element walkways.'],
 '14':['Circulation as Experience','Momentum HUB transforms circulation into an interactive architectural experience. High-element pathways replace conventional routes, encouraging movement, exploration, and social engagement. By integrating activity into everyday circulation, the design creates a dynamic environment where adventure, interaction, and community become part of the user journey.']
},story:[
 'Momentum Hub is a dynamic community space designed to encourage physical activity, social interaction, and exploration through multi-level sports and recreational experiences.',
 'Inspired by the structure of vascular bundles, the design forms interconnected pathways that guide movement across the hub, creating moments of adventure and connection.',
 'Thoughtful accessibility features ensure an inclusive environment that welcomes users of all ages and abilities.']},
internship:{title:'Internship',meta:'Internship · Residential Design',tags:['YWA Studio', 'Residential Design', '3D Modelling', 'Technical Drafting'],n:0,spaces:[],drawings:[],
subprojects:[
 {id:'p1',num:'01',title:'Project 1',meta:'Internship · YWA Studio · Landed Residence',cover:'assets/g/internship/1-01.jpg?v=3',
  summary:'A multi-storey luxury landed residence developed from spatial planning through full technical documentation. Spanning four levels from basement entertainment suite to attic roof terraces, the design pairs warm timber soffits, a sculptural cantilevered arrival canopy, and an illuminated lap pool terrace.',
  spaces:['assets/g/internship/1-01.jpg?v=3','assets/g/internship/1-02.jpg?v=3','assets/g/internship/1-03.jpg?v=3','assets/g/internship/1-04.jpg?v=3'],
  drawings:['assets/g/internship/1-05.jpg?v=3','assets/g/internship/1-06.jpg?v=3','assets/g/internship/1-07.jpg?v=3','assets/g/internship/1-08.jpg?v=3','assets/g/internship/1-09.jpg?v=3','assets/g/internship/1-10.jpg?v=3']},
 {id:'p2',num:'02',title:'Project 2',meta:'Internship · YWA Studio · Residential Design',cover:'assets/g/internship/3-01.jpg?v=3',
  summary:'A residential design project exploring the relationship between spatial planning, site topography, materiality and functionality. Developed from initial floor plans into a detailed 3D model, the design translates the clients\' vision into a practical architectural proposal balancing terrain levels, natural lighting, privacy and construction feasibility.',
  spaces:['assets/g/internship/3-01.jpg?v=3','assets/g/internship/3-02.jpg?v=3','assets/g/internship/3-03.jpg?v=3','assets/g/internship/3-04.jpg?v=3'],
  drawings:[]}
],
captions:{
 '1-01':['Poolside Terrace','Evening view along the illuminated lap pool and covered outdoor lounge.'],
 '1-02':['Arrival Forecourt','Sculptural concrete canopy and double-height glazed stairwell framing the main entrance.'],
 '1-03':['Outdoor Dining & Pool Deck','Timber-lined soffit and full-height glazing connecting indoor dining with the poolside terrace.'],
 '1-04':['Driveway & Water Wall','Daylight view of the cantilevered car porch and backlit textured water feature along the boundary.'],
 '1-05':['Basement Plan','Lower-level layout housing the family entertainment area, gym, wine cellar, play room, and guest suite.'],
 '1-06':['1st Storey Plan','Ground floor plan integrating dry and wet kitchens, dining, living, sunken pool, and car porch.'],
 '1-07':['2nd Storey Plan','Private family bedrooms, master suite with sauna, and curved staircase around the central void.'],
 '1-08':['Attic Plan','Upper-level study, family area, guest bedrooms, and open roof terraces.'],
 '1-09':['Elevations 1 & 2','Front and side technical elevations detailing envelope control, timber screening, and driveway ramp.'],
 '1-10':['Elevations 3 & 4','Rear and side elevations showing curved feature screening, parapet levels, and window assemblies.'],
 '3-01':['Rear Elevation | Form & Function','A clean, minimalist composition that balances privacy with natural light. Strategically positioned windows, layered volumes and subtle material contrasts give the residence a distinctive character while maintaining a strong connection with its surroundings.'],
 '3-02':['Front Elevation | Modern Elegance','A contemporary façade defined by bold geometric forms, charcoal cladding and expansive glazing. The interplay of natural light and warm interior tones creates a welcoming balance between modern sophistication and everyday comfort.'],
 '3-03':['Ground Floor | Warmth & Connection','The ground floor embraces an open and welcoming layout, enhanced by warm ambient lighting that creates a cosy and inviting atmosphere. The seamless flow between the living, dining and outdoor spaces encourages connection while bringing a sense of warmth and comfort to everyday living.'],
 '3-04':['Second Floor | A Warm Private Retreat','Continuing the home\'s warm aesthetic, the second floor offers a more intimate setting through soft ambient lighting, comfortable spaces and a calming material palette. Designed for privacy and relaxation, it creates a cosy retreat away from the activities of the ground floor.']
},story:[
  'During my internship at YWA Studio, I had the opportunity to explore the many sides of architecture, gaining hands-on experience and discovering just how versatile this profession can be. Need a model maker? You got it. Need a technical drafter? You got it. Need someone to bring a design to life? You got it. You list it down, I got you. I learned to adapt, experiment and take on new challenges.']}
};
