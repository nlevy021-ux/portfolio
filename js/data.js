// Curated art portfolio in display order, shared across its mediums.
window.selectedArtProjectIds = [
    'precedence',
    'constructed-organics',
    'speculum-cerebri',
    'pareidolia',
    'x3-18-3',
    'etchings'
];

window.projects = {
    photography: [
        {
            id: 'precedence',
            title: 'Precedence',
            year: '2026',
            medium: 'Photography',
            image: 'assets/precedence/render-01.png',
            description: 'A media theory project about representation shaping reality instead of simply capturing it. Drawings are run through SDXL Turbo and Real-ESRGAN, then translated into metal sculptures.',
            detailedDescription: `
                <p>Precedence is about what happens when representation begins to shape reality instead of simply capturing it. The project starts from Baudrillard’s idea that the map can come before the territory, where images no longer just point back to the real, but begin to produce it.</p>

                <p>For this series, I make the original hand drawings and run them through an SDXL Turbo image-to-image pipeline, then upscale them with Real-ESRGAN. The resulting images look like photographs of sculptures in architectural spaces, with specific lighting, shadows, and materials, even though the scenes never existed in front of a camera.</p>

                <p>I then fabricate selected digital forms as physical metal sculptures. In this process, the image becomes a kind of instruction for reality. The object does not come first; it follows the image, turning fabrication into a way of making the representation physically true.</p>
            `,
            work: 'I made the original drawings, developed seven still-life renders using SDXL Turbo and Real-ESRGAN, and fabricated metal sculptures based on selected forms from the generated images.',
            process: `
                <p><strong>Question:</strong> How can a generated image become a reference for making a physical object? I use a drawing-to-image-to-sculpture workflow to investigate how representation can direct material decisions.</p>

                <p><strong>Drawing / Composition:</strong> I make each original drawing by hand, establishing the forms, proportions, gesture, perspective, and spatial relationships. This drawing becomes the image input for the rendering stage.</p>

                <p><strong>Image-to-Image Pipeline:</strong> Each drawing is run through a custom SDXL Turbo image-to-image pipeline. The prompts are written using a shared vocabulary of geometric sculpture, architectural space, hard light, and mixed materials, and the model’s inference settings are tuned to refine the results. I direct the prompts toward materials and architectural views that resist a specific period or location: liminal interiors, familiar in their architectural language but unanchored in time and place. Within these spaces, material becomes an object of desire, its texture, reflectivity, and finish inviting an imagined encounter with something that has yet to exist. The model keeps the structure of the drawing while adding surface, atmosphere, and a photographic quality.</p>

                <p><strong>Upscale and Finishing:</strong> I pass the selected images through Real-ESRGAN, incorporating patch generation into the upscaling stage to support larger images with finer detail. This gives the rendered surfaces and edges a sharper photographic finish.</p>

                <p><strong>Physical Fabrication:</strong> I select forms from the generated scenes and fabricate the physical sculptures myself, using steel rod, vinyl, and iridescent film. The image becomes a reference for the physical work: I make material objects from forms first pictured in a scene that never existed in front of a camera.</p>
            `,
            url: 'project.html?id=precedence',
            images: [
                { url: 'assets/precedence/render-01.png', title: 'Chairs', materials: 'SDXL Turbo, Real-ESRGAN', layout: 'full' },
                { url: 'assets/precedence/render-02.png', title: 'String', materials: 'SDXL Turbo, Real-ESRGAN', layout: 'full' },
                { url: 'assets/precedence/render-03.png', title: 'Midnight', materials: 'SDXL Turbo, Real-ESRGAN', layout: 'full' },
                { url: 'assets/precedence/render-04.png', title: 'Roof', materials: 'SDXL Turbo, Real-ESRGAN', layout: 'full' },
                { url: 'assets/precedence/render-05.png', title: 'Green', materials: 'SDXL Turbo, Real-ESRGAN', layout: 'full' },
                { url: 'assets/precedence/render-06.png', title: 'Switch', materials: 'SDXL Turbo, Real-ESRGAN', layout: 'full' },
                { url: 'assets/precedence/render-07.png', title: 'Stair', materials: 'SDXL Turbo, Real-ESRGAN', layout: 'full' },
                { url: 'assets/precedence/photo-01.png', title: 'Installation: Switch', materials: 'Metal, iridescent film, inkjet print', layout: 'full' },
                { url: 'assets/precedence/photo-02.png', title: 'Object: Switch', materials: 'Steel rod, iridescent film', layout: 'full' },
                { url: 'assets/precedence/photo-03.png', title: 'Object: Stair', materials: 'Steel rod, vinyl', layout: 'full' },
                { url: 'assets/precedence/photo-04.png', title: 'Object: Green', materials: 'Steel rod, vinyl, iridescent film', layout: 'full' }
            ]
        },
        {
            id: 'pareidolia',
            title: 'Pareidolia',
            year: '2026',
            medium: 'Photography',
            image: 'assets/pareidolia/eyes.png',
            description: 'A photographic investigation of how learned visual associations and an authored vocabulary turn resemblance into a new image.',
            detailedDescription: `
                <p>Pareidolia begins with my photographs of ordinary scenes whose forms invite another reading. I built a Python pipeline that isolates regions of each photograph, compares them with a vocabulary of possible identities, and uses image editing to make a selected resemblance visible.</p>
                <p>The work asks how a way of naming becomes a way of seeing. OpenCLIP brings associations learned from image–text training; my vocabulary defines the readings available to the system. I choose which interpretation to develop, and the image-editing model gives it a photographic presence within the original scene.</p>
                <p>The resulting image makes an association appear physically present. A familiar setting becomes uncertain as one form takes on another identity. The project locates authorship across the photograph, the categories offered to the model, and my decision to turn a suggested resemblance into an image.</p>
            `,
            work: 'Nine photographic works developed from my original photographs through a custom Python pipeline combining SAM 2 segmentation, OpenCLIP vocabulary ranking, and masked image editing.',
            process: `
                <p><strong>Question:</strong> How does a system’s vocabulary shape what it can see, and what happens when a suggested resemblance is given the appearance of photographic evidence?</p>

                <p><strong>Source Material:</strong> I photograph ordinary scenes, drawn to materials and objects that seem to hold the possibility of another identity or use. Their shapes, surfaces, and placement suggest associations beyond their immediate function. I begin with these moments of uncertainty, where something familiar appears available to become something else.</p>

                <p><strong>Isolating Forms:</strong> I built a Python workflow around SAM 2, an image segmentation model that identifies regions and returns masks defining their boundaries. My code keeps regions occupying 1–65% of the frame, excluding tiny fragments and broad areas such as sky or walls. This focuses the workflow on forms that can be reinterpreted while retaining the surrounding scene. It keeps up to 12 regions, ranked by the model’s predicted mask quality, and crops each with 16 pixels of surrounding context for classification. These boundaries determine which part of the photograph is offered for another reading.</p>

                <p><strong>Visual Vocabulary:</strong> I assembled a vocabulary of 253 forms and materials that could plausibly emerge from the shapes and textures in my photographs. It moves between bodily, natural, manufactured, and atmospheric references, allowing an ordinary scene to acquire an unfamiliar identity while retaining a visible connection to its source. Labels such as “moth wing,” “weathered tarp,” and “specter” offer different ways to read a silhouette, surface, or shadow. The vocabulary acts as an authored constraint: changing its words changes the identities the photograph can acquire.</p>

                <p><strong>Ranking Resemblance:</strong> I use pretrained OpenCLIP ViT-B-32 with LAION-2B weights for zero-shot comparison. My code encodes each label through five photographic text templates, averages and normalizes those text embeddings, and compares them with the normalized embedding of each image crop using cosine similarity. The workflow returns the top four labels per region. In a saved Yellow Road run, one region offers readings including “moth wing,” “hammered metal,” and “weathered tarp.” These scores rank resemblance within the supplied vocabulary; they do not establish what the photographed object actually is.</p>

                <p><strong>Choosing an Interpretation:</strong> I review the candidate readings and choose which to generate, with the option to develop several from the same region. The ranking offers possibilities; my selection determines which association becomes part of the work. This version uses pretrained weights, with the intervention concentrated in vocabulary, region selection, prompt construction, and editorial decisions.</p>

                <p><strong>Image Transformation:</strong> My code combines the selected label with an edit template and sends the source photograph, a region mask, and the prompt to the OpenAI image-edit API. Saved runs use gpt-image-2. The prompt asks the model to transform the selected area while retaining its silhouette, scale, perspective, and contact with surrounding objects, as well as the scene’s lighting and camera angle. Its documentary photographic language aims to make the new identity appear to belong within the existing scene.</p>

                <p><strong>Tracing the Transformation:</strong> I save the source image, region masks, candidate scores, selected labels, edit prompts, and generated outputs for comparison. This record lets me trace how a photograph becomes a crop, a ranked description, an instruction, and finally a transformed image. The result remains shaped by the vocabulary and the model’s learned associations, as well as by what the image editor changes.</p>
            `,
            url: 'project.html?id=pareidolia',
            galleryClass: 'gallery-equal-pairs',
            images: [
                { url: 'assets/pareidolia/cactus.png', title: 'Cactus', materials: '2026', layout: 'half-left' },
                { url: 'assets/pareidolia/rome.png', title: 'Rome', materials: '2026', layout: 'half-right' },
                { url: 'assets/pareidolia/fireplace.png', title: 'Fireplace', materials: '2026', layout: 'full' },
                { url: 'assets/pareidolia/yellow-road.png', title: 'Yellow Road', materials: '2026', layout: 'half-left' },
                { url: 'assets/pareidolia/kitchen.png', title: 'Kitchen', materials: '2026', layout: 'half-right' },
                { url: 'assets/pareidolia/pool.png', title: 'Pool', materials: '2026', layout: 'full' },
                { url: 'assets/pareidolia/window.png', title: 'Window', materials: '2026', layout: 'half-left' },
                { url: 'assets/pareidolia/eyes.png', title: 'Eyes', materials: '2026', layout: 'half-right' },
                { url: 'assets/pareidolia/suitcases.png', title: 'Suitcases', materials: '2026', layout: 'full pareidolia-single-small' }
            ]
        },
        {
            id: 'constructed-organics',
            title: 'Constructed Organics',
            year: '2025',
            medium: 'Photography',
            image: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/rock_orig.jpg',
            description: 'Constructed Organics focuses on turning the industrial back to the natural in both visual and material forms. This series explores how 3D interactions come into play when deconstructing architectural rigidity into organic fluidity. Industrial materials reference the structures being deconstructed, while the reintroduction of organic shapes challenges the utility-focused nature of our built environment. The work invites viewers to relate physically to these forms, bridging the gap between the manufactured and the living.',
            work: 'This body of work focuses on the intersection of biological patterns and digital construction.',
            //process: 'Using a combination of microscopic photography and 3D modeling software, I recreated organic textures in a virtual space.',
            url: 'project.html?id=constructed-organics',
            images: [
                //change image sizes from full - they are too big
                {
                    url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/editor/waterfall.jpg?1766365363',
                    title: 'Stratified Flow',
                    materials: 'Steel, inkjet printed images, wire',
                    dimensions: '18 × 42 in'
                },
                {
                    url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/sky_orig.jpg',
                    title: 'Atmospheric Plane',
                    materials: 'Printed canvas, wood, string',
                    dimensions: '30 x 48 in'
                },
                {
                    url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/rock_orig.jpg',
                    title: 'Lithic Form',
                    materials: 'Quikrete, inkjet printed images',
                    dimensions: '12 x 18 in'
                }
            ],
            detailedDescription: 'Constructed Organics focuses on turning the industrial back to the natural in both visual and material forms. This series explores how 3D interactions come into play when deconstructing architectural rigidity into organic fluidity. Industrial materials reference the structures being deconstructed, while the reintroduction of organic shapes challenges the utility-focused nature of our built environment. The work invites viewers to relate physically to these forms, bridging the gap between the manufactured and the living.',
        },
        {
            id: 'spaces',
            title: 'Spaces',
            year: '2025',
            medium: 'Photography',
            image: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/art-practice3315-colten-spf25-levy-04_orig.jpg',
            description: 'Spaces examines how the built environment impacts our lives and conditions our movement through the world. Through alterations in these spaces using both digital and analog processes, I explore how shifting between two and three dimensions can change the way we see things. This translation calls attention to perception and spatial awareness, questioning the constraints of standardized urban codes. By disrupting these expected views, the work reveals new possibilities for how we interpret reality.',
            work: 'Searching for meaning in the absence of human presence within modern architecture.',
            //process: 'Long exposure photography taken during early morning hours in public transit hubs and office buildings.',
            url: 'project.html?id=spaces',
            images: [
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/art-practice3315-colten-spf25-levy-01_orig.jpg', title: 'Untitled #1', materials: '2025' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/art-practice3315-colten-spf25-levy-04_orig.jpg', title: 'Untitled #2', materials: '2025' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/art-practice3315-colten-spf25-levy-03_orig.jpg', title: 'Untitled #3', materials: '2025' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/art-practice3315-colten-spf25-levy-02_orig.jpg', title: 'Untitled #4', materials: '2025' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc4019_orig.jpg', title: 'Untitled #5', materials: '2025' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc4005_orig.jpg', title: 'Untitled #6', materials: '2025' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/wall-over-wall_orig.jpg', title: 'Untitled #7', materials: '2025' }
            ]
        },
        {
            id: 'x3-18-3',
            title: 'X3.18/3',
            year: '2024',
            medium: 'Photography',
            image: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/invert-kemper_orig.jpg',
            description: 'This series is about abstracting the everyday object and obscuring scale to make the small and the large interact. By removing context, the work invites a unique individual experience that prioritizes personal perception over objective reality.',
            url: 'project.html?id=x3-18-3',
            images: [
                //fix positioning and add details
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/light-board-paper-3-exp_orig.jpg', title: 'Paper', materials: '2025', layout: 'half-right' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/color-swirls-glass-bottle-jpg_orig.jpg', title: 'Glass Bottle', materials: '2025', layout: 'half-left' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/metal-texture-smaller-file_orig.jpg', title: 'Pipe', materials: '2025', layout: 'half-left' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/lens_orig.jpg', title: 'Lens', materials: '2025', layout: 'inset-right' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/invert-column_orig.jpg', title: 'Beam', materials: '2025', layout: 'inset-left' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc1206-smaller-file_orig.jpg', title: 'Headphones', materials: '2025', layout: 'half-right' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc1012_orig.jpg', title: 'Self-Portrait', materials: '2025', layout: 'half-left' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/bench-light-smaller-file_orig.jpg', title: 'Bench', materials: '2025', layout: 'inset-right' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/invert-kemper-flat_orig.jpg', title: 'Facade', materials: '2025', layout: 'inset-left' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/lamp-5-exposure_orig.jpg', title: 'Lamp', materials: '2025', layout: 'half-right' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/tissue-box-3-brighter_orig.jpg', title: 'Box', materials: '2025', layout: 'half-left' }

            ]

        },
        {
            id: 'ebb-and-faux',
            title: 'Ebb and Faux',
            year: '2023',
            medium: 'Photography',
            image: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/editor/final-2d.jpg?1735025553',
            description: 'Ebb and Faux involves taking distinct spaces and creating a collaborative representation of them together. This combination explores the increasing blur between our physical and digital experiences of the world. By merging these environments, I aim to show how digital media regulates our attention and separates us from the physical, yet also offers new modes of connection. The resulting work is a hybrid landscape that questions the boundaries of our constructed realities.',
            url: 'project.html?id=ebb-and-faux',
            images: [
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/editor/final-2d.jpg?1719467209', title: 'Untitled #1', materials: '2025', layout: 'full' },
                //low quality
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/editor/ari-s-totebag.jpg?1719467191', title: 'Untitled #2', materials: '2025', layout: 'half-left' },
                //low quality
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/editor/chair-clouds.jpg?1719467196', title: 'Untitled #3', materials: '2025', layout: 'half-right' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/fabric-mimicking-water_orig.jpg', title: 'Untitled #4', materials: '2025', layout: 'inset-left' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/hand-paint-collage_orig.jpg', title: 'Untitled #5', materials: '2025', layout: 'inset-right' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/steinberg-window_orig.jpg', title: 'Untitled #6', materials: '2025', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/window-building_orig.jpg', title: 'Untitled #7', materials: '2025', layout: 'half-right' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/light-under-chair_orig.jpg', title: 'Untitled #5', materials: '2025', layout: 'half-left' },
                //low quality
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/editor/mesh-fabric.jpg?1719466962', title: 'Untitled #6', materials: '2025', layout: 'inset-right' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/starry-night-fuzz-printer-color-lighteer-smaller_orig.jpg', title: 'Untitled #7', materials: '2025', layout: 'inset-left' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dark-texture-3_orig.jpg', title: 'Untitled #6', materials: '2025', layout: 'half-left' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/ribbons-regular-smaller_orig.jpg', title: 'Untitled #7', materials: '2025', layout: 'half-right' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/stairs_orig.jpg', title: 'Untitled #4', materials: '2025', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/tube-wave_orig.jpg', title: 'Untitled #5', materials: '2025', layout: 'inset-left' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/sky-window-smaller_orig.jpg', title: 'Untitled #6', materials: '2025', layout: 'half-right' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/rock-texture-smaller_orig.jpg', title: 'Untitled #7', materials: '2025', layout: 'full' }
            ]
        },
        {
            id: 'idiosyncratic',
            title: 'Idiosyncratic',
            year: '2023',
            medium: 'Photography',
            image: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dark-real-mix-textured-mountainside-fav_orig.jpg',
            description: 'Capturing unique, unplanned moments that defy conventional composition to reveal the individual experience within objective reality.',
            url: 'project.html?id=idiosyncratic',
            images: [
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/abandoned-coils_orig.jpg', title: 'Untitled #1', materials: '2023', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/shadow-rocks-under-water_orig.jpg', title: 'Untitled #2', materials: '2023', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dark-real-mix-textured-mountainside-fav_orig.jpg', title: 'Untitled #3', materials: '2023', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/snow-in-textured-mountainside_orig.jpg', title: 'Untitled #4', materials: '2023', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/lensles-up-with-lights_orig.jpg', title: 'Untitled #5', materials: '2023', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/green-splotch-tomatos-brightened-and-smaller_orig.jpg', title: 'Untitled #6', materials: '2023', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/brick-wall-invert_orig.jpg', title: 'Untitled #7', materials: '2023', layout: 'full' }

            ]
        },
        {
            id: 'architecture',
            title: 'Architecture',
            year: '2022',
            medium: 'Photography',
            image: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0942-abstract.jpg',
            description: 'Geometric explorations of urban landscapes that view buildings as large-scale sculptures repurposed for utility rather than expression.',
            url: 'project.html?id=architecture',
            images: [
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0942-abstract.jpg', title: 'Xterior', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0952.jpg', title: 'Green Chair', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/building-outline-colors-sun-flare.jpg', title: 'Repetition', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/depth-buidling.jpg', title: 'Constructions #4', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0906-building-inside-of-buidling.jpg', title: 'Constructions #5', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0950.jpg', title: 'Artificial Landscape #8', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/floating-house-final.jpg', title: 'Artificial Landscape #12', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0176.jpg', title: 'Unidentified Object', materials: '2022', layout: 'full' },
            ]

        },
        {
            id: 'v1-2l',
            title: 'V1-2L-0.75cm-∞',
            year: '2022',
            medium: 'Photography',
            image: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/editor/dsc-0856-1-align-text.jpg?1690761294',
            description: 'Conceptual photography focusing on measurement and distance, questioning the constraints imposed by standardized spatial systems.',
            url: 'project.html?id=v1-2l',
            images: [
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0856-1-align-text_orig.jpg', title: 'FT1L-n/a', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0873-1-text-align_orig.jpg', title: 'FP1L-n/a', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0322-2-align-text_orig.jpg', title: 'FG1L-n/a', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0323-2-align-text_orig.jpg', title: 'FB1L-n/a', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0429-1-text-align_orig.jpg', title: 'FB2L-1.3-2.4cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0408-text-align_orig.jpg', title: 'FGO1L-n/a', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0133-1-align-text_orig.jpg', title: 'LF1L-1.0-1.5cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0126-1-align-text_orig.jpg', title: 'LF1L-0.75cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0122-1-align-text_orig.jpg', title: 'LF1L-0.9cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0963-2-text-align_orig.jpg', title: 'TF1L-0.88-1.2cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0966-2-text-align_orig.jpg', title: 'CF1L-0.88-1.2cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0555-1-text-align_orig.jpg', title: 'TF1L-1.7cm', materials: '2022', layout: 'full' },
            ]
        },
        {
            id: 'transmogrify',
            title: 'Transmogrify',
            year: '2022',
            medium: 'Photography',
            image: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0113-recovered_orig.jpg',
            description: 'Surrealist transformations of common objects into unfamiliar entities to subvert their expected use and meaning.',
            url: 'project.html?id=transmogrify',
            images: [
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/1_orig.jpg', title: 'FT1L-n/a', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/02-crimson-contrast_orig.jpg', title: 'FP1L-n/a', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0113-recovered_orig.jpg', title: 'FG1L-n/a', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0165-1-depth_orig.jpg', title: 'FB1L-n/a', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0512_orig.jpg', title: 'FB2L-1.3-2.4cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0429-1-patterns_orig.jpg', title: 'FGO1L-n/a', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0608-wall-2_orig.jpg', title: 'LF1L-1.0-1.5cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0612-ps-2_orig.jpg', title: 'LF1L-0.75cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0686-1_orig.jpg', title: 'LF1L-0.9cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0725-1_orig.jpg', title: 'TF1L-0.88-1.2cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0873-1-patterns_orig.jpg', title: 'CF1L-0.88-1.2cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/layer-red-edit-enlarged_orig.jpg', title: 'TF1L-1.7cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/new-york-mesh-layer-better-edit_orig.jpg', title: 'TF1L-1.7cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0026_orig.jpg', title: 'TF1L-1.7cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0597-invert_orig.jpg', title: 'TF1L-1.7cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0731-1-invert_orig.jpg', title: 'TF1L-1.7cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/dsc-0731-1_orig.jpg', title: 'TF1L-1.7cm', materials: '2022', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/black-and-white-ai-framed-on-the-wall_orig.jpg', title: 'TF1L-1.7cm', materials: '2022', layout: 'full' },
            ]

        }
    ],
    printmaking: [
        {
            id: 'etchings',
            title: 'Etchings',
            year: '2024',
            medium: 'Printmaking',
            image: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/published/img-5371.jpg?1766367798',
            description: 'Traditional copper plate etchings where the image is incised into the matrix with acid, emphasizing the precision of line and the depth of shadow to construct form.',
            url: 'project.html?id=etchings',
            images: [
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/img-5370_orig.jpeg', title: 'Scaffoldings #1', dimensions: '12 × 17 in', materials: 'Intaglio print on paper', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/img-5368_orig.jpeg', title: 'Scaffoldings #2', dimensions: '12 × 17 in', materials: 'Intaglio print on paper', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/img-5369_orig.jpeg', title: 'Scaffoldings #3', dimensions: '12 × 17 in', materials: 'Intaglio print on paper', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/img-5371_orig.jpeg', title: 'Scaffoldings #4', dimensions: '12 × 17 in', materials: 'Intaglio print on paper', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/img-5372_orig.jpeg', title: 'Scaffoldings #5', dimensions: '12 × 17 in', materials: 'Intaglio print on paper', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/editor/img-6208.jpeg?1735023806', title: 'Scaffoldings #1(b)', dimensions: '12 × 17 in', materials: 'Intaglio print, inkjet on rice paper', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/img-6209_orig.jpeg', title: 'Scaffoldings #5(b)', dimensions: '12 × 17 in', materials: 'Intaglio print, inkjet on rice paper', layout: 'full' },
            ]

        },
        {
            id: 'monoprints',
            title: 'Monoprints',
            year: '2024',
            medium: 'Printmaking',
            image: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/editor/scan2.jpg?1735025446',
            description: 'A planographic printing process creating unique images, where ink is manipulated on a smooth plate to capture spontaneous textures and gestures.',
            url: 'project.html?id=monoprints',
            images: [
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/scan2_orig.jpg', title: 'Cityscape 27', dimensions: '28 × 20 in', materials: 'Watercolor monoprint on paper', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/scan1_orig.jpg', title: 'Street 12', dimensions: '28 × 20 in', materials: 'Watercolor monoprint on paper', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/screenshot-2024-12-24-005849_orig.png', title: 'Movement 6', dimensions: '28 × 20 in', materials: 'Watercolor monoprint on paper', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/img-5364_orig.jpeg', title: 'Steps 8', dimensions: '28 × 20 in', materials: 'Watercolor monoprint on paper', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/img-5365_orig.jpeg', title: 'Slanted Lattice', dimensions: '28 × 20 in', materials: 'Watercolor monoprint on paper', layout: 'full' },
            ]

        },
        {
            id: 'entangled-currents',
            title: 'Entangled Currents',
            year: '2024',
            medium: 'Printmaking',
            image: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/img-6312_orig.jpeg',
            description: 'Collagraph prints created by building up surface textures on a plate, resulting in rich, embossed reliefs that explore material interactions.',
            url: 'project.html?id=entangled-currents',
            images: [
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/img-6312_orig.jpeg', title: 'Entangled #1', dimensions: '28 × 20 in', materials: 'Collagraph print on paper', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/img-6313_orig.jpeg', title: 'Entangled #2', dimensions: '28 × 20 in', materials: 'Collagraph print on paper', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/img-6314_orig.jpeg', title: 'Entangled #3', dimensions: '28 × 20 in', materials: 'Collagraph print on paper', layout: 'full' },
                { url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/published/img-6315.jpeg?1735025252', title: 'Entangled #4', dimensions: '28 × 20 in', materials: 'Collagraph print on paper', layout: 'full' },
            ]
        }
    ],
    technology: [
        {
            id: 'precedence',
            title: 'Precedence',
            year: '2026',
            medium: 'Technology',
            image: 'assets/precedence/render-01.png',
            description: 'A media theory project about representation shaping reality instead of simply capturing it. Drawings are run through SDXL Turbo and Real-ESRGAN, then translated into metal sculptures.',
            detailedDescription: `
                <p>Precedence is about what happens when representation begins to shape reality instead of simply capturing it. The project starts from Baudrillard’s idea that the map can come before the territory, where images no longer just point back to the real, but begin to produce it.</p>

                <p>For this series, I make the original hand drawings and run them through an SDXL Turbo image-to-image pipeline, then upscale them with Real-ESRGAN. The resulting images look like photographs of sculptures in architectural spaces, with specific lighting, shadows, and materials, even though the scenes never existed in front of a camera.</p>

                <p>I then fabricate selected digital forms as physical metal sculptures. In this process, the image becomes a kind of instruction for reality. The object does not come first; it follows the image, turning fabrication into a way of making the representation physically true.</p>
            `,
            work: 'I made the original drawings, developed seven still-life renders using SDXL Turbo and Real-ESRGAN, and fabricated metal sculptures based on selected forms from the generated images.',
            process: `
                <p><strong>Question:</strong> How can a generated image become a reference for making a physical object? I use a drawing-to-image-to-sculpture workflow to investigate how representation can direct material decisions.</p>

                <p><strong>Drawing / Composition:</strong> I make each original drawing by hand, establishing the forms, proportions, gesture, perspective, and spatial relationships. This drawing becomes the image input for the rendering stage.</p>

                <p><strong>Image-to-Image Pipeline:</strong> Each drawing is run through a custom SDXL Turbo image-to-image pipeline. The prompts are written using a shared vocabulary of geometric sculpture, architectural space, hard light, and mixed materials, and the model’s inference settings are tuned to refine the results. I direct the prompts toward materials and architectural views that resist a specific period or location: liminal interiors, familiar in their architectural language but unanchored in time and place. Within these spaces, material becomes an object of desire, its texture, reflectivity, and finish inviting an imagined encounter with something that has yet to exist. The model keeps the structure of the drawing while adding surface, atmosphere, and a photographic quality.</p>

                <p><strong>Upscale and Finishing:</strong> I pass the selected images through Real-ESRGAN, incorporating patch generation into the upscaling stage to support larger images with finer detail. This gives the rendered surfaces and edges a sharper photographic finish.</p>

                <p><strong>Physical Fabrication:</strong> I select forms from the generated scenes and fabricate the physical sculptures myself, using steel rod, vinyl, and iridescent film. The image becomes a reference for the physical work: I make material objects from forms first pictured in a scene that never existed in front of a camera.</p>
            `,
            url: 'project.html?id=precedence',
            images: [
                { url: 'assets/precedence/render-01.png', title: 'Chairs', materials: 'SDXL Turbo, Real-ESRGAN', layout: 'full' },
                { url: 'assets/precedence/render-02.png', title: 'String', materials: 'SDXL Turbo, Real-ESRGAN', layout: 'full' },
                { url: 'assets/precedence/render-03.png', title: 'Midnight', materials: 'SDXL Turbo, Real-ESRGAN', layout: 'full' },
                { url: 'assets/precedence/render-04.png', title: 'Roof', materials: 'SDXL Turbo, Real-ESRGAN', layout: 'full' },
                { url: 'assets/precedence/render-05.png', title: 'Green', materials: 'SDXL Turbo, Real-ESRGAN', layout: 'full' },
                { url: 'assets/precedence/render-06.png', title: 'Switch', materials: 'SDXL Turbo, Real-ESRGAN', layout: 'full' },
                { url: 'assets/precedence/render-07.png', title: 'Stair', materials: 'SDXL Turbo, Real-ESRGAN', layout: 'full' },
                { url: 'assets/precedence/photo-01.png', title: 'Installation: Switch', materials: 'Metal, iridescent film, inkjet print', layout: 'full' },
                { url: 'assets/precedence/photo-02.png', title: 'Object: Switch', materials: 'Steel rod, iridescent film', layout: 'full' },
                { url: 'assets/precedence/photo-03.png', title: 'Object: Stair', materials: 'Steel rod, vinyl', layout: 'full' },
                { url: 'assets/precedence/photo-04.png', title: 'Object: Green', materials: 'Steel rod, vinyl, iridescent film', layout: 'full' }
            ]
        },
        {
            id: 'pareidolia',
            title: 'Pareidolia',
            year: '2026',
            medium: 'Technology',
            image: 'assets/pareidolia/eyes.png',
            description: 'A photographic investigation of how learned visual associations and an authored vocabulary turn resemblance into a new image.',
            detailedDescription: `
                <p>Pareidolia begins with my photographs of ordinary scenes whose forms invite another reading. I built a Python pipeline that isolates regions of each photograph, compares them with a vocabulary of possible identities, and uses image editing to make a selected resemblance visible.</p>
                <p>The work asks how a way of naming becomes a way of seeing. OpenCLIP brings associations learned from image–text training; my vocabulary defines the readings available to the system. I choose which interpretation to develop, and the image-editing model gives it a photographic presence within the original scene.</p>
                <p>The resulting image makes an association appear physically present. A familiar setting becomes uncertain as one form takes on another identity. The project locates authorship across the photograph, the categories offered to the model, and my decision to turn a suggested resemblance into an image.</p>
            `,
            work: 'Nine photographic works developed from my original photographs through a custom Python pipeline combining SAM 2 segmentation, OpenCLIP vocabulary ranking, and masked image editing.',
            process: `
                <p><strong>Question:</strong> How does a system’s vocabulary shape what it can see, and what happens when a suggested resemblance is given the appearance of photographic evidence?</p>

                <p><strong>Source Material:</strong> I photograph ordinary scenes, drawn to materials and objects that seem to hold the possibility of another identity or use. Their shapes, surfaces, and placement suggest associations beyond their immediate function. I begin with these moments of uncertainty, where something familiar appears available to become something else.</p>

                <p><strong>Isolating Forms:</strong> I built a Python workflow around SAM 2, an image segmentation model that identifies regions and returns masks defining their boundaries. My code keeps regions occupying 1–65% of the frame, excluding tiny fragments and broad areas such as sky or walls. This focuses the workflow on forms that can be reinterpreted while retaining the surrounding scene. It keeps up to 12 regions, ranked by the model’s predicted mask quality, and crops each with 16 pixels of surrounding context for classification. These boundaries determine which part of the photograph is offered for another reading.</p>

                <p><strong>Visual Vocabulary:</strong> I assembled a vocabulary of 253 forms and materials that could plausibly emerge from the shapes and textures in my photographs. It moves between bodily, natural, manufactured, and atmospheric references, allowing an ordinary scene to acquire an unfamiliar identity while retaining a visible connection to its source. Labels such as “moth wing,” “weathered tarp,” and “specter” offer different ways to read a silhouette, surface, or shadow. The vocabulary acts as an authored constraint: changing its words changes the identities the photograph can acquire.</p>

                <p><strong>Ranking Resemblance:</strong> I use pretrained OpenCLIP ViT-B-32 with LAION-2B weights for zero-shot comparison. My code encodes each label through five photographic text templates, averages and normalizes those text embeddings, and compares them with the normalized embedding of each image crop using cosine similarity. The workflow returns the top four labels per region. In a saved Yellow Road run, one region offers readings including “moth wing,” “hammered metal,” and “weathered tarp.” These scores rank resemblance within the supplied vocabulary; they do not establish what the photographed object actually is.</p>

                <p><strong>Choosing an Interpretation:</strong> I review the candidate readings and choose which to generate, with the option to develop several from the same region. The ranking offers possibilities; my selection determines which association becomes part of the work. This version uses pretrained weights, with the intervention concentrated in vocabulary, region selection, prompt construction, and editorial decisions.</p>

                <p><strong>Image Transformation:</strong> My code combines the selected label with an edit template and sends the source photograph, a region mask, and the prompt to the OpenAI image-edit API. Saved runs use gpt-image-2. The prompt asks the model to transform the selected area while retaining its silhouette, scale, perspective, and contact with surrounding objects, as well as the scene’s lighting and camera angle. Its documentary photographic language aims to make the new identity appear to belong within the existing scene.</p>

                <p><strong>Tracing the Transformation:</strong> I save the source image, region masks, candidate scores, selected labels, edit prompts, and generated outputs for comparison. This record lets me trace how a photograph becomes a crop, a ranked description, an instruction, and finally a transformed image. The result remains shaped by the vocabulary and the model’s learned associations, as well as by what the image editor changes.</p>
            `,
            url: 'project.html?id=pareidolia',
            galleryClass: 'gallery-equal-pairs',
            images: [
                { url: 'assets/pareidolia/cactus.png', title: 'Cactus', materials: '2026', layout: 'half-left' },
                { url: 'assets/pareidolia/rome.png', title: 'Rome', materials: '2026', layout: 'half-right' },
                { url: 'assets/pareidolia/fireplace.png', title: 'Fireplace', materials: '2026', layout: 'full' },
                { url: 'assets/pareidolia/yellow-road.png', title: 'Yellow Road', materials: '2026', layout: 'half-left' },
                { url: 'assets/pareidolia/kitchen.png', title: 'Kitchen', materials: '2026', layout: 'half-right' },
                { url: 'assets/pareidolia/pool.png', title: 'Pool', materials: '2026', layout: 'full' },
                { url: 'assets/pareidolia/window.png', title: 'Window', materials: '2026', layout: 'half-left' },
                { url: 'assets/pareidolia/eyes.png', title: 'Eyes', materials: '2026', layout: 'half-right' },
                { url: 'assets/pareidolia/suitcases.png', title: 'Suitcases', materials: '2026', layout: 'full pareidolia-single-small' }
            ]
        },
        {
            id: 'brainwave-architecture',
            title: 'Brainwave Architecture',
            year: '2025',
            medium: 'Technology',
            image: 'assets/brainwave-arch/render-01.png',
            description: 'Translating emotions into architectural components in Blender, then feeding that image and a text prompt through a Flux image model to produce fully rendered final images. Exploring EEG, AI pipelines, and the separation of mind, body, and space—how thoughts let you exist in separate spaces, visualized.',
            detailedDescription: 'This project takes emotions and translates them into architectural components modeled in Blender. Those 3D scenes are rendered, then combined with a text prompt and fed through a Flux image model to generate fully rendered final images. It sits at the intersection of EEG-driven art, AI pipelines, and conceptual exploration: the separation of mind, body, and space, and how thoughts allow you to exist in separate spaces—and what it looks like when that is visualized. The resulting images are stark, brutalist interiors—textured concrete, dramatic light, and ambiguous scale—that read as both physical places and mental constructs.',
            work: 'A pipeline from emotion → Blender architecture → raw render → structural guidance (e.g. Canny edges) → Flux model + text prompt → final image. The first three images are the project outputs; the last two show how the third image was made: the raw Blender render and the Canny edge map used as input to the Flux model.',
            process: `
                <p><strong>Emotion to form:</strong> Emotional or conceptual states are translated into architectural primitives and arrangements in Blender—blocks, beams, planes, voids—without literal representation.</p>

                <p><strong>Raw render:</strong> The scene is rendered as a clean, untextured grayscale pass (geometry, light, and shadow only). This becomes the structural basis for the next step.</p>

                <p><strong>Structural map:</strong> A Canny edge detection pass is run on the raw render. The resulting line drawing preserves layout and composition while stripping texture and tone, giving the AI a clear “skeleton” to follow.</p>

                <p><strong>Flux pipeline:</strong> The edge map (and optionally the raw render) is fed into a Flux image model together with a text prompt that describes mood, material (e.g. brutalist concrete), lighting, and atmosphere. The model produces the fully rendered final image—concrete, haze, volumetric light—while respecting the original composition.</p>

                <p>The result visualizes “separate spaces” of mind and body: the same structure can feel physical (concrete, weight) and immaterial (floating blocks, glowing voids), echoing how thoughts create places we inhabit without moving.</p>
            `,
            url: 'project.html?id=brainwave-architecture',
            images: [
                { url: 'assets/brainwave-arch/render-01.png', title: 'Render 01', materials: 'Blender, Flux', layout: 'full' },
                { url: 'assets/brainwave-arch/render-02.png', title: 'Render 02', materials: 'Blender, Flux', layout: 'full' },
                { url: 'assets/brainwave-arch/render-03.png', title: 'Render 03', materials: 'Blender, Flux', layout: 'full' },
                { url: 'assets/brainwave-arch/render-03-raw.png', title: 'Raw Blender render (source for Render 03)', materials: 'Blender', layout: 'half-left' },
                { url: 'assets/brainwave-arch/render-03-canny.png', title: 'Canny edge map → Flux input', materials: 'Canny edges, Flux', layout: 'half-right' }
            ]
        },
        {
            //is description too long? or proccess first for recruiter?
            id: 'speculum-cerebri',
            title: 'Speculum Cerebri',
            year: '2025',
            medium: 'Technology',
            image: 'https://potrfolioimages.weebly.com/uploads/8/4/8/7/84879864/image-1039576-0_orig.jpg',
            description: 'An interactive installation exploring the relationship between human perception and machine vision.',
            detailedDescription: `
                <p>Speculum Cerebri is inspired by a meta-photography experiment that questions the processes behind imaging techniques. To fully represent the process of photography, one must look beyond the relationship of art and artist and visualize the relationship between art and viewer. By capturing the unfiltered emotional and electrical response of an individual to a piece of art, the work attempts to open these processes even further. Beyond this, I find inspiration in Foucault’s The Order of Things and his reading of the Las Meninas mirror. Similar to Velazquez’s piece, which sees the mirror as a central metaphor for how the subject is caught in a recursive loop of seeing and being seen, Speculum Cerebri creates a loop where you see your own interpretation of your seeing, remaining in a constant state of both creation and interpretation. The piece pulls the external world into the half photograph/half painting by blurring what is in the image and what’s outside, placing the viewer in the role of both artist and art. The piece is no longer about depicting but about representing representation itself.</p>
            `,
            practice: 'End-to-end design and development of interactive art systems integrating hardware, software, and user experience.',
            work: 'End-to-end design and development of interactive art systems integrating hardware, software, and user experience. The work uses a combination of computer vision and projection mapping to challenge traditional notions of seeing.',
            process: `
                <p>Speculum Cerebri is built in TouchDesigner as a real-time feedback system that translates a viewer’s brain activity into visual transformation.</p>

                <strong>System pipeline:</strong>
                <div class="speculum-pipeline-panels">
                    <ol class="speculum-pipeline-steps" aria-label="Four steps from EEG capture to the final image">
                        <li><span class="speculum-step-number" aria-hidden="true">01</span><div><h3>Capture</h3><p>A four-channel OpenBCI headset captures the viewer’s live EEG signals.</p></div></li>
                        <li><span class="speculum-step-number" aria-hidden="true">02</span><div><h3>Separate bands &amp; measure power</h3><p>Signals are separated into delta, theta, alpha, beta, and gamma bands. Band power is calculated alongside a rolling baseline.</p></div></li>
                        <li><span class="speculum-step-number" aria-hidden="true">03</span><div><h3>Derive emotional indices</h3><p>Band-power ratios and variation produce six control indices: calm, focus, dream, chaos, energy, and excitement. The indices are normalized to 0–1 and smoothed.</p></div></li>
                        <li><span class="speculum-step-number" aria-hidden="true">04</span><div><h3>Generate the final image</h3><p>The leading index selects a reference image to combine with the original artwork. Other indices adjust blending, noise, the prompt, diffusion strength, and saturation to shape the final image.</p></div></li>
                    </ol>
                    <figure class="speculum-pipeline-figure">
                        <a href="https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/screenshot-2025-07-21-095347_orig.png" target="_blank" rel="noopener" aria-label="Open the EEG-to-image system diagram at full size">
                            <img src="https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/screenshot-2025-07-21-095347_orig.png" alt="Speculum Cerebri system diagram: EEG-to-image pipeline" loading="lazy">
                        </a>
                        <figcaption>EEG-to-image pipeline · Click to view at full size.</figcaption>
                    </figure>
                </div>

                <strong>Visual generation:</strong>
                <p>I assembled a collection of 500 images, organized into six emotional categories and ranked within each category. The collection brings together artworks from the Renaissance through contemporary practice and across different styles. I chose this range to keep the system’s visual vocabulary from being confined to a single period or aesthetic tradition.</p>
                <p>The collection defines the visual references through which the system interprets the viewer’s response. Its categories and rankings establish associations between emotional index scores and images. These associations shape the interpretation that appears on screen, making the selection of reference images part of the authorship of the work.</p>
                <p>The transformation begins with the original artwork. The EEG-derived emotional index scores select a corresponding image from the ranked collection, which is then combined with the original. Other scores modulate the blending, diffusion strength, and compositional attributes. The scores therefore influence both which visual reference enters the image and how strongly it changes the artwork. Emotion-specific descriptors also supply an adaptive text prompt for the diffusion stage.</p>

                <strong>AI transformation &amp; output:</strong>
                <p>The combined image and adaptive prompt enter the diffusion model, which transforms this composite into a new interpretation. Live EEG-derived values continue to modulate the transformation and the final color, contrast, and saturation. As the viewer encounters the changing image, their response becomes input for the next transformation, forming a loop between looking and image-making.</p>

                <strong>Current limitation &amp; future development:</strong>
                <p>The current system requires blending with an image from the 500-image collection, so its interpretations remain tied to that vocabulary and the associations built into its organization. I want to expand the range of possible combinations while retaining a relationship between the viewer’s response and the resulting image.</p>
                <p>A possible next step is procedural content generation: using rules to combine multiple references, vary their spatial arrangement, and generate blending masks before diffusion. Emotional index scores could guide these operations, allowing a wider range of compositions than selecting a single reference image. This is a proposed extension that still needs to be implemented and evaluated.</p>
            `,
            url: 'project.html?id=speculum-cerebri',
            images: [
                {
                    url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/mona-lisa-da-vinci_orig.jpg',
                    title: 'Speculum Cerebri - Mona Lisa',
                    materials: 'TouchDesigner, Python, OpenBCI, OSC',
                    layout: 'full'
                },
                {
                    url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/self-portrait-durer_orig.jpg',
                    title: 'Speculum Cerebri - Dürer',
                    materials: 'TouchDesigner, Python, OpenBCI, OSC',
                    layout: 'full'
                },
                {
                    url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/cherity-salviti_orig.jpg',
                    title: 'Speculum Cerebri - Cherity',
                    materials: 'TouchDesigner, Python, OpenBCI, OSC',
                    layout: 'full'
                },
                {
                    url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/madonna-raphael_orig.jpg',
                    title: 'Speculum Cerebri - Madonna',
                    materials: 'TouchDesigner, Python, OpenBCI, OSC',
                    layout: 'full'
                },
                {
                    url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/garden-bosch_orig.jpg',
                    title: 'Speculum Cerebri - Garden of Earthly Delights',
                    materials: 'TouchDesigner, Python, OpenBCI, OSC',
                    layout: 'full'
                },
                {
                    url: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/las-meninas-velasquez_orig.jpg',
                    title: 'Speculum Cerebri - Las Meninas',
                    materials: 'TouchDesigner, Python, OpenBCI, OSC',
                    layout: 'full'
                }
            ]
        },
        {
            id: 'ultrasonic-camera',
            title: 'Ultrasonic Camera',
            year: '2024',
            medium: 'Technology',
            image: 'https://noahlevyart.weebly.com/uploads/8/4/8/7/84879864/background-images/1838316756.png',
            description: 'A custom-built imaging device that visualizes sound waves in real-time.',
            detailedDescription: 'The Ultrasonic Camera reimagines the photographic process using ultrasonic sensing rather than light. A Raspberry Pi-mounted sensor captures distance measurements that are streamed into a Processing program to build interactive 3D visualizations.',
            practice: 'End-to-end design and development of a sound-based imaging system translating photographic principles into ultrasonic spatial capture.',
            work: 'This project translates optical photographic controls into sound-based equivalents: Aperture becomes sensor beam width, Shutter Speed becomes pulse emission frequency, and ISO becomes the echo sensitivity threshold.',
            process: `
                <p>This project reimagines the photographic process using ultrasonic sensing rather than light. An ultrasonic sensor mounted on a Raspberry Pi captures continuous distance measurements, which are streamed into a Processing program that builds interactive 3D point, line, and shape visualizations. Users can navigate and capture these simulated "images" in real time. By reframing light-based controls into ultrasonic parameters, the work explores how image-making can shift from optical to spatial perception, creating a new way to "photograph" the environment through sound.</p>

                <p>Photographic principles are translated into sound-based equivalents:</p>

                <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                    <thead>
                        <tr>
                            <th style="border: 1px solid #ddd; padding: 12px; text-align: left; background-color: #f5f5f5;">Photographic Control</th>
                            <th style="border: 1px solid #ddd; padding: 12px; text-align: left; background-color: #f5f5f5;">Ultrasonic Equivalent</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="border: 1px solid #ddd; padding: 12px;">Aperture</td>
                            <td style="border: 1px solid #ddd; padding: 12px;">Sensor Beam Width</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #ddd; padding: 12px;">Shutter Speed</td>
                            <td style="border: 1px solid #ddd; padding: 12px;">Pulse Emission Frequency</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #ddd; padding: 12px;">ISO</td>
                            <td style="border: 1px solid #ddd; padding: 12px;">Echo Sensitivity Threshold</td>
                        </tr>
                        <tr>
                            <td style="border: 1px solid #ddd; padding: 12px;">Focus Distance</td>
                            <td style="border: 1px solid #ddd; padding: 12px;">Detection Range</td>
                        </tr>
                    </tbody>
                </table>
            `,
            url: 'project.html?id=ultrasonic-camera',
            images: [
                {
                    url: 'https://www.youtube.com/embed/hwHuD4J5rTs',
                    title: 'Ultrasonic Camera Demo 1',
                    materials: 'Raspberry Pi, HC-SR04 ultrasonic sensing, Processing (Java), Python',
                    layout: 'full',
                    type: 'video'
                },
                {
                    url: 'https://www.youtube.com/embed/EWQjZRoVPiY',
                    title: 'Ultrasonic Camera Demo 2',
                    materials: 'Raspberry Pi, HC-SR04 ultrasonic sensing, Processing (Java), Python',
                    layout: 'full',
                    type: 'video'
                },
                {
                    url: 'https://www.youtube.com/embed/veG-4sLG_Ck',
                    title: 'Ultrasonic Camera Demo 3',
                    materials: 'Raspberry Pi, HC-SR04 ultrasonic sensing, Processing (Java), Python',
                    layout: 'full',
                    type: 'video'
                }
            ]
        },
        {
            id: 'prediction-machine',
            title: 'Prediction Machine',
            year: '2024',
            medium: 'Technology',
            image: 'https://potrfolioimages.weebly.com/uploads/8/4/8/7/84879864/published/chatgpt-image-dec-26-2025-12-07-53-pm.png?1766773894',
            description: 'Interactive computer-vision artwork exploring perception, prediction, and trust.',
            detailedDescription: 'Inspired by Ted Chiang’s ideas, the Prediction Machine examines how machine learning algorithms enhance or limit perception. It translates observation into a probabilistic game to expose the uncertainty embedded in predictive technology.',
            practice: 'Interactive computer-vision artwork focused on face tracking, optical flow, and probabilistic error modeling to explore perception, prediction, and trust between human and machine.',
            work: 'The piece uses a Markov chain prediction model and breath-tracking termination to explore the dynamic between human participant and software observer.',
            process: 'Using Processing and OpenCV, the system tracks face movement and optical flow. It goes through phases of camera tracking, a countdown, movement prompts, and prediction adjustments, finally terminating after 25 breaths are detected.',
            url: 'project.html?id=prediction-machine',
            images: [
                {
                    url: 'https://potrfolioimages.weebly.com/uploads/8/4/8/7/84879864/published/chatgpt-image-dec-26-2025-12-07-53-pm.png?1766772553',
                    title: 'Prediction Machine - Prediction Machine — User Interaction',
                    materials: 'Processing, OpenCV, Markov Chain',
                    layout: 'full'
                },
            ]
        }
    ],
    designEngineering: [
        {
            id: 'sail',
            title: 'SAIL',
            year: '2025–present',
            medium: 'Design Engineering',
            caseStudy: true,
            kicker: 'Ambient interfaces',
            role: 'Research Assistant · Brain-Computer Interfaces',
            focus: 'Communicating information in compromised situations',
            image: 'assets/sail/testing-and-simulator.png',
            plate: 'bleed',
            stage: '#e7e5df',
            indexLine: 'Investigating how haptic patterns communicate information when a screen is unavailable, unsafe, or distracting.',
            description: 'Brain-computer interface research connecting haptic patterns, EEG responses, and participant feedback at WashU’s SAIL lab.',
            url: 'sail.html',
            images: []
        },
        {
            id: 'sculpture-render',
            title: 'Formwork',
            year: '2026',
            medium: 'Design Engineering',
            caseStudy: true,
            kicker: 'Creative tools',
            role: 'Product Design, Engineering',
            focus: 'Artist-directed image and 3D exploration',
            stack: ['React', 'TypeScript', 'Three.js', 'Node.js', 'Python', 'TripoSR'],
            plate: 'bleed',
            mediaFit: 'contain',
            stage: '#f4f3ee',
            image: 'assets/sculpture-render/poster.jpg',
            heroVideo: 'assets/sculpture-render/demo.mp4',
            indexLine: 'A creative workbench for developing sculpture and installation ideas through renders, editable 3D studies, and revisions.',
            description: 'Formwork helps artists develop sculpture and installation ideas through image generation and editable 3D studies.',
            overview: `<p>Formwork is a workbench for developing sculpture and installation ideas through image generation and editable 3D studies. Artists can move from a brief to a render, refine the form in 3D, and use those edits to guide the next revision.</p>`,
            problem: `<p>Visualizing a sculpture, placing it in a space, evaluating the result, and working through revisions can take substantial time before fabrication begins. Artists need a way to explore alternatives while keeping control of the prompts, references, installation context, and form.</p>`,
            users: `<p><strong>Artists and installation designers:</strong> Need to test forms in context, compare directions, and revise a promising study before committing to fabrication.</p>`,
            build: `<p><strong>Application and data:</strong> I built the interface with React and TypeScript using Vite, with a Node.js HTTP server behind it. Projects, uploaded assets, render versions, comments, and 3D revisions are stored locally so earlier work can be reopened and branched.</p>
                <p><strong>Image generation:</strong> The server turns the brief and selected references into a structured request for the OpenAI Images API. It uses image generation for a new mockup and image editing when a revision includes source images or a 3D guide. Sharp prepares uploaded images, crops, and masks before they enter the pipeline.</p>
                <p><strong>Image to 3D:</strong> A selected sculpture region is cropped and optionally isolated with a painted mask or U2-Net foreground mask. A separate Python worker runs TripoSR to reconstruct a mesh from that single view. The server validates the resulting GLB and attaches it to the source render.</p>
                <p><strong>Editing and iteration:</strong> Three.js renders the GLB in the browser and supports camera views, dimension changes, local mesh deformation, undo and redo, and GLB export. A shaded image captured from the edited study can be attached to the next image request, linking the 3D work back to a new render.</p>`,
            url: 'project.html?id=sculpture-render',
            galleryClass: 'formwork-gallery',
            images: [
                { url: 'assets/sculpture-render/01-welcome.png', title: 'Project start', materials: 'Create a new project or reopen a saved study. The local workspace keeps each project and its version history available.', layout: 'full' },
                { url: 'assets/sculpture-render/02-prompt-references.png', title: 'Prompt & References', materials: 'Build the brief from a prompt, theme, sketches, reference images, and installation details; review it before generating.', layout: 'full' },
                { url: 'assets/sculpture-render/03-render-studio.png', title: 'Render studio', materials: 'Review a mockup, add observations, compare versions, and branch a new render from an earlier result.', layout: 'full' },
                { url: 'assets/sculpture-render/04-3d-editor.png', title: '3D Editor', materials: 'Isolate a sculpture, reconstruct or import a GLB, refine its form and dimensions, then use the saved study to guide another render.', layout: 'full' }
            ]
        },
        {
            id: 'f1-eeg',
            title: 'F1 Cognitive Telemetry',
            year: '2026',
            medium: 'Design Engineering',
            caseStudy: true,
            kicker: 'Brain-computer interfaces',
            role: 'Research, Design, Engineering',
            focus: 'Brain-computer interfaces',
            stack: ['Python', 'BrainFlow', 'OpenBCI', 'JavaScript'],
            plate: 'bleed',
            stage: '#080a0f',
            image: 'assets/f1-eeg/cover.jpg',
            heroVideo: 'assets/f1-eeg/demo.mp4',
            indexLine: 'An EEG-powered telemetry layer that helps drivers and pit walls understand focus, cognitive load, and performance in real time.',
            description: 'An EEG-powered racing system that reveals a driver’s focus in real time and how it shapes performance on track.',
            overview: `<p>An EEG-powered racing system that reveals a driver’s focus in real time and how it shapes performance on track.</p>`,
            problem: `<p>Formula 1 captures extensive data on the car, including speed, braking, tires, steering, and lap time, but it cannot show what is happening with the driver. Changes in focus or cognitive load can affect performance before a mistake occurs, yet remain invisible in traditional performance data.</p>`,
            users: `<p><strong>Driver:</strong> Needs to see how focus and cognitive load translate to on-track performance, review post-race patterns, and train for more consistent laps and stints.</p>
                <p><strong>Pit wall:</strong> Needs to monitor the driver’s cognitive state during a race to inform strategy, anticipate performance changes, and analyze how mental load affected the result afterward.</p>`,
            url: 'project.html?id=f1-eeg',
            buildImages: [
                { url: 'assets/f1-eeg/pipeline.png', title: 'Technical Pipeline', materials: 'Acquire → clean → window → calculate → calibrate → aggregate → publish', layout: 'full' }
            ],
            images: []
        },
        {
            id: 'straightup',
            title: 'StraightUP',
            year: '2026',
            medium: 'Design Engineering',
            caseStudy: true,
            kicker: 'Ambient interfaces',
            role: 'Product Manager',
            focus: 'Ambient interfaces',
            stack: ['Python', 'MediaPipe', 'OpenCV'],
            plate: 'bleed',
            stage: '#f4f1ea',
            image: 'assets/straightup/poster.jpg',
            heroVideo: 'assets/straightup/demo.mp4?v=obs',
            imagePosition: 'center center',
            indexLine: 'A workstation that delivers subtle, ambient feedback when desk posture begins to slip.',
            description: 'StraightUP is a passive posture-correcting interface that turns the workstation itself into feedback.',
            demoUrl: 'straightup.html',
            overview: `<p>StraightUP is a passive posture-correcting interface that turns the workstation itself into feedback. As a person leans toward the screen, the page gradually darkens, making posture visible without interrupting the task.</p>`,
            problem: `<p>Long periods of poor posture at a screen can contribute to neck and back pain, muscle strain, reduced mobility, and longer-term musculoskeletal issues. Existing tools often rely on wearables, braces, or frequent notifications, which can be restrictive, disruptive, or easy to ignore.</p>`,
            users: `<p><strong>Desk workers and students:</strong> Need subtle, continuous posture feedback during long computer sessions, without pausing their work.</p>
                <p><strong>Physical therapy patients:</strong> Need support maintaining posture habits between appointments, when clinicians cannot provide real-time guidance.</p>
                <p><strong>Workplace wellness teams:</strong> Need a lightweight way to encourage healthier desk habits without requiring employees to wear specialized devices.</p>`,
            build: `<p>StraightUP uses a standard webcam and a Python computer-vision pipeline built with MediaPipe Pose and OpenCV. At setup, the user sits upright for several seconds while the system records a personal posture baseline from facial and upper-body landmarks, including head position, shoulder alignment, neck angle, and torso lean.</p>
                <p>Each incoming camera frame is compared against that baseline to detect forward head movement, hunching, and leaning toward the screen. The raw measurements are smoothed over time to prevent momentary movements from triggering feedback. They are then combined into a single posture-intensity value from 0 to 1.</p>
                <p>That value controls the interface in real time: mild drift gradually dims the page, sustained poor posture brings forward the FIX POSTURE prompt, and returning to baseline restores the workspace. A live spine visualization mirrors the same landmark data so users can see the feedback loop during testing.</p>`,
            url: 'project.html?id=straightup',
            images: [
                { url: 'assets/straightup/ui.png', title: 'On-device console', materials: 'Camera · baseline · posture checks', layout: 'full' }
            ]
        },
        {
            id: 'news-dashboard',
            title: 'Market Intelligence',
            year: '2026',
            medium: 'Design Engineering',
            caseStudy: true,
            kicker: 'News desk',
            role: 'PM, Technical Architect',
            focus: 'AI-powered intelligence systems',
            stack: ['Python', 'FastAPI', 'Postgres', 'React', 'LLM APIs'],
            plate: 'bleed',
            stage: '#e8eef4',
            image: 'assets/news-dashboard/poster.jpg?v=crop',
            heroVideo: 'assets/news-dashboard/demo.mp4?v=crop',
            imagePosition: 'center top',
            indexLine: 'An AI-powered intelligence desk that turns scattered coverage into ranked signals, company context, and tailored briefings.',
            description: 'An insurance-industry intelligence platform that turns scattered news, filings, and client coverage into a ranked feed, company workspace, and personalized briefing.',
            overview: `<p>An insurance-industry intelligence platform that turns scattered news, filings, and client coverage into a ranked feed, company workspace, and personalized briefing.</p>`,
            problem: `<p>Insurance leaders need to stay current on client, competitor, and industry developments, but the process often depends on time-consuming manual research or expensive third-party platforms. Material events, such as leadership changes, financial results, regulatory filings, and catastrophic-loss updates, appear alongside opinion pieces and general news. Teams either spend hours assembling the same brief or risk missing what matters.</p>`,
            users: `<p><strong>Coverage desks:</strong> Need one watchlist-driven workspace for client, competitor, and industry coverage rather than a generic news feed.</p>
                <p><strong>Insurance stakeholders:</strong> Need a clear view of the most relevant developments, with source-grounded summaries and context they can act on without repeating research already done elsewhere.</p>`,
            build: `<p>The platform ingests public RSS feeds and SEC filings, cleans full article text, and stores stories in Postgres. A deterministic processing pipeline then removes duplicates, extracts companies and people, identifies categories and sectors, distinguishes news from opinion, and calculates a relevance score for every story.</p>
                <p>The relevance score combines source authority, recency, tracked-client matches, keywords, category, sector, and independent corroboration. It clusters coverage of the same event across outlets, counting distinct source owners rather than repeated wire stories as confirmation.</p>
                <p>LLMs are used selectively as editors rather than as the core system. A relevance agent re-ranks the strongest stories for the weekly digest, while a separate breaking-news agent evaluates only high-priority candidates flagged by the deterministic system. Confidence thresholds, cached results, and a daily spend limit keep the platform reliable, reproducible, and low-cost.</p>
                <p>The same database powers three delivery surfaces: a React dashboard for search, filters, saved views, and company research; Slack digests and breaking alerts; and personalized email briefings based on each user’s watchlist and schedule.</p>`,
            url: 'project.html?id=news-dashboard',
            images: [
                { url: 'assets/news-dashboard/mi-feed.png?v=center4', title: 'News feed', materials: 'Headline · why it matters · impact', layout: 'full' },
                { url: 'assets/news-dashboard/feed-filters.jpg', title: 'News feed', materials: 'Filters · saved views', layout: 'full' },
                { url: 'assets/news-dashboard/user-config.jpg', title: 'Profile', materials: 'Watchlist · feed preferences', layout: 'full' },
                { url: 'assets/news-dashboard/email-prefs.jpg', title: 'Profile', materials: 'Email cadence · alerts', layout: 'full' },
                { url: 'assets/news-dashboard/company-profiles.jpg', title: 'Company dashboard', materials: 'Followed carriers · AI read · compare', layout: 'full' },
                { url: 'assets/news-dashboard/company-compare.jpg', title: 'Company overview', materials: 'Price vs P&amp;C benchmark · overlay peers', layout: 'full' },
                { url: 'assets/news-dashboard/company-financials.jpg', title: 'Company financials', materials: 'SEC metrics · trend · customize', layout: 'full' },
                { url: 'assets/news-dashboard/org-chart.jpg', title: 'Organizational structure', materials: 'Shared roster · upload baseline', layout: 'full' },
                { url: 'assets/news-dashboard/company-brief.jpg', title: 'Company summary', materials: 'Strategy · evidence · what to watch', layout: 'full' },
                { url: 'assets/news-dashboard/company-report.jpg', title: 'Filings', materials: 'SEC EDGAR · where coverage lands', layout: 'full' }
            ]
        },
        {
            id: 'attention-mvp',
            title: 'FocusMap',
            year: '2026',
            medium: 'Design Engineering',
            caseStudy: true,
            kicker: 'Attention-aware interfaces',
            role: 'Research, Design, Engineering',
            focus: 'Attention-aware interfaces',
            stack: ['Processing', 'MediaPipe', 'OpenCV', 'Python'],
            plate: 'bleed',
            image: 'assets/attention-mvp/interface.png',
            heroVideo: 'assets/attention-mvp/demo.mp4?v=crop',
            indexLine: 'A gaze-aware reading interface that surfaces where attention drifts and review may be needed.',
            description: 'FocusMap is a webcam-based reading interface that visualizes a reader’s attention across a document.',
            overview: `<p>FocusMap is a webcam-based reading interface that visualizes a reader's attention across a document, helping readers identify skipped sections and passages that may need another review.</p>`,
            problem: `<p>Finishing a page does not necessarily mean it was read carefully. People can skim dense sections, skip lines, or become stuck on a passage without recognizing the pattern afterward. For studying, accessibility, and high-stakes documents such as contracts or medical instructions, readers need a lightweight way to reflect on coverage without specialized eye-tracking hardware.</p>`,
            users: `<p><strong>Students:</strong> Need to identify material they may have skimmed or should revisit while studying.</p>
                <p><strong>Older adults and readers with accessibility needs:</strong> Need a clearer record of where attention was concentrated or lost.</p>
                <p><strong>Readers of high-stakes documents:</strong> Need a final check for sections that received little attention before making a decision.</p>`,
            build: `<p>The reader first calibrates the system by looking at seven targets positioned across the page. This creates a mapping between facial landmark movements from the webcam and locations on the document.</p>
                <p>During reading, MediaPipe Face Landmarker estimates face orientation and eye-region movement in Python. The gaze estimate is streamed over OSC into a Processing interface, where it is mapped to a 6 × 10 grid over the page. Each grid cell accumulates dwell time, creating a live heatmap of reading coverage.</p>
                <p>FocusMap defines focus as sustained, directed visual attention rather than claiming to measure comprehension directly. It combines gaze coverage, dwell time, attention movement across the page, and blink rate to identify patterns in how a reader engages with a document. Stable, progressive coverage and a consistent blink pattern suggest sustained engagement; low-coverage areas, unusually long dwell, or changes in blink rate flag passages that may be worth revisiting.</p>
                <p>Low-confidence samples are discarded to reduce jitter, and blinks are logged separately from gaze. After reading, FocusMap generates a coverage report that highlights rows with minimal attention and cells with unusually long dwell time.</p>
                <p>FocusMap does not claim to measure comprehension. Instead, it flags observable attention patterns, such as low-coverage rows and unusually long dwell time, for the reader to review.</p>`,
            url: 'project.html?id=attention-mvp',
            images: [
                { url: 'assets/attention-mvp/interface.png', title: 'Live Tracking UI', materials: 'Heatmap · metrics sidebar · camera preview', layout: 'full' },
                { url: 'assets/attention-mvp/interface-report.png', title: 'Coverage Report UI', materials: 'Session export · flags · row coverage', layout: 'full' },
                { url: 'assets/attention-mvp/grid-method.png', title: 'Region Grid Model', materials: '6×10 dwell cells · 7-point calibration', layout: 'full' },
                { url: 'assets/attention-mvp/cover.png', title: 'Gaze Scan Path', materials: 'Fixations + scan path', layout: 'full' }
            ]
        },
        {
            id: 'ai-speech-rater',
            title: 'Undertone',
            year: '2026',
            medium: 'Design Engineering',
            caseStudy: true,
            kicker: 'Ambient interfaces',
            role: 'Product Manager, AI Engineer',
            focus: 'Ambient interfaces',
            stack: ['wav2vec2', 'Python', 'Streamlit'],
            plate: 'bleed',
            stage: '#0c0d10',
            image: 'assets/ai-speech-rater/poster.jpg',
            heroVideo: 'assets/ai-speech-rater/demo.mp4',
            imagePosition: 'center center',
            indexLine: 'An in-ear AI cue that discreetly flags shifts in conversational tone.',
            description: 'Undertone is a discreet, in-ear speech interface that identifies emotional shifts in conversation and delivers a private audio cue through a single earbud.',
            overview: `<p>Undertone is a discreet, in-ear speech interface that identifies emotional shifts in conversation and delivers a private audio cue through a single earbud.</p>`,
            problem: `<p>Much of a conversation’s meaning is carried through tone, not just words. A phrase like “it’s fine” can communicate reassurance, frustration, or sadness depending on how it is said. For people who find these emotional cues difficult to interpret, that information can be easy to miss in real time. Any support also needs to be relayed discreetly, without interrupting the conversation or changing its natural flow.</p>`,
            users: `<p><strong>Neurodivergent listeners:</strong> Need optional, real-time support recognizing emotional shifts in conversation, delivered privately without interrupting the exchange.</p>`,
            build: `<p>I connected a speech-emotion model to a Python listening loop and spoken feedback. A Streamlit prototype shows the predictions and recent detections while I develop an interaction intended for a single earbud.</p>`,
            url: 'project.html?id=ai-speech-rater',
            images: []
        },
        {
            id: 'switchboard',
            hidden: true,
            title: 'Switchboard',
            year: '2025',
            medium: 'Design Engineering',
            caseStudy: true,
            kicker: 'AI planning',
            role: 'Product design',
            stack: ['React', 'Vite', 'Tailwind', 'TypeScript'],
            plate: 'bleed',
            image: 'assets/switchboard/ui-home.png',
            indexLine: 'Routing ambiguous goals into comparable plans.',
            description: 'A planning interface that turns ambiguous goals into comparable routes, paths, and actionable steps—so operators can choose a plan instead of drowning in options.',
            demoUrl: 'https://switchboard-phi.vercel.app/',
            problem: `<p>Ambiguous goals produce too many plausible plans and not enough structure to compare them. People jump between brainstorming, research, and execution without a shared view of routes, tradeoffs, or next steps—so decisions stall or get made on vibe instead of evidence.</p>`,
            users: `<p><strong>Individuals and small teams:</strong> Need to explore branching plans without losing the thread, and compare routes without drowning in options.</p>`,
            build: `<p>Core loop: prompt a goal → generate a <strong>route</strong> → expand into <strong>paths</strong> and <strong>steps</strong> → inspect tools per step → <strong>compare</strong> alternatives → save into <strong>projects</strong>. Progressive disclosure: overview first, step detail on demand, compare modal for tradeoffs.</p>
                <p>Front-end product surface in React/Vite. The design problem is not “generate text”—it is structuring AI-assisted planning into objects operators can navigate, compare, and commit to.</p>`,
            url: 'project.html?id=switchboard',
            images: [
                { url: 'assets/switchboard/flow/01-home.png', title: 'Home', materials: 'Entry · goal framing', layout: 'full' },
                { url: 'assets/switchboard/flow/02-prompt.png', title: 'Prompt', materials: 'Goal input', layout: 'full' },
                { url: 'assets/switchboard/flow/03-route.png', title: 'Route', materials: 'Primary plan spine', layout: 'full' },
                { url: 'assets/switchboard/flow/04-paths-and-steps.png', title: 'Paths & steps', materials: 'Branching structure', layout: 'full' },
                { url: 'assets/switchboard/flow/05-steps.png', title: 'Step detail', materials: 'Tools & actions', layout: 'full' },
                { url: 'assets/switchboard/ui-steps-tools.png', title: 'Steps + tools', materials: 'Dense step inspector', layout: 'full' },
                { url: 'assets/switchboard/flow/06-compare.png', title: 'Compare', materials: 'Path tradeoffs', layout: 'full' },
                { url: 'assets/switchboard/flow/06b-compare-modal.png', title: 'Compare modal', materials: 'Side-by-side evaluation', layout: 'full' },
                { url: 'assets/switchboard/flow/07-start-here.png', title: 'Start here', materials: 'Guided entry', layout: 'half-left' },
                { url: 'assets/switchboard/flow/07b-planner.png', title: 'Planner', materials: 'Structured planning surface', layout: 'half-right' },
                { url: 'assets/switchboard/flow/08-projects.png', title: 'Projects', materials: 'Saved plans', layout: 'full' },
                { url: 'assets/switchboard/flow/09-project-detail.png', title: 'Project detail', materials: 'Timeline & status', layout: 'full' }
            ]
        },
        {
            id: 'heai',
            hidden: true,
            title: 'HeAI',
            year: '2026',
            medium: 'Design Engineering',
            caseStudy: true,
            kicker: 'Health AI',
            role: 'Product design',
            stack: ['React', 'Vite', 'Tailwind', 'EfficientNet'],
            plate: 'inset',
            stage: '#e7eeec',
            image: 'assets/heai/heai-camera.png',
            indexLine: 'Home wound check-ins with a clear next action.',
            description: 'Post-op wound triage for patients at home: guided photo check-ins and clear on-track / watch / alert results—not a clinical diagnosis.',
            problem: `<p>After surgery, patients go home without daily clinical review. It is hard to know which wound changes are normal and which are warning signs, and harder still to communicate that clearly between visits. Consumer photo apps are not built for triage; hospital tools are not built for the kitchen table.</p>`,
            users: `<p><strong>Post-op patients:</strong> Need a clear next action from daily wound check-ins at home.</p>
                <p><strong>Clinicians:</strong> Need a simple triage signal, not raw model scores.</p>`,
            build: `<p>Onboarding → guided capture with alignment/lighting cues → short symptom survey → triage result (on track / watch closely / alert care) → timeline. The result screen leads with the decision; model internals stay secondary.</p>
                <p>Two EfficientNet-B1 models on cleaned SurgWound imagery (healing ~73.8%, infection risk ~89.3% on held-out test). Models output scores; the product maps them into three human actions. Research prototype—not for clinical use.</p>`,
            url: 'project.html?id=heai',
            images: [
                { url: 'assets/heai/heai-results.png', title: 'Triage Result', materials: 'On track / watch / alert', layout: 'half-left' },
                { url: 'assets/heai/heai-camera.png', title: 'Guided Capture', materials: 'Alignment & lighting cues', layout: 'half-right' },
                { url: 'assets/heai/pipeline.png', title: 'System Pipeline', materials: 'Photo → model → triage → app', layout: 'full' },
                { url: 'assets/heai/metrics.png', title: 'Test-Set Performance', materials: 'Accuracy & macro-F1', layout: 'full' }
            ]
        }
    ]
};

//next steps
//fill in project descriptions
//add code that says if there is no information, do not show that section (on page or in menu)
//fix image sizes
//finalize images and image quality
//add domain name and dont do vercel login
//noah AI chat bot??? maybe use vercel base
