// Compact process diagrams shared by photography and technology project pages.
window.artProcesses = {
    precedence: {
        process: `
            <div class="process-story">
                <div class="process-original">${window.projects.photography.find(project => project.id === 'precedence').process}</div>
                <div class="process-flow" aria-label="Drawing to computational intervention to finished image">
                    <figure class="flow-stage">
                        <a class="flow-media" href="assets/precedence/process/green-drawing.jpg" target="_blank" rel="noopener"><img src="assets/precedence/process/green-drawing.jpg" alt="Original Green drawing with outlined forms and flat green color fields" loading="lazy" width="2100" height="1500"></a>
                        <figcaption><span class="flow-label">01 / My drawing</span>I make the original drawing by hand, setting the forms, perspective, and composition.</figcaption>
                    </figure>
                    <span class="flow-arrow" aria-hidden="true">→</span>
                    <div class="flow-stage">
                        <div class="flow-compute" aria-label="Pipeline diagram: image direction, SDXL Turbo rendering, Real-ESRGAN upscaling">
                            <span class="compute-caption">Pipeline diagram</span>
                            <div class="compute-node human-node"><span>My direction</span>Drawing + prompts</div>
                            <span class="compute-arrow" aria-hidden="true">↓</span>
                            <div class="compute-node"><span>SDXL Turbo</span>Render materials &amp; light</div>
                            <span class="compute-arrow" aria-hidden="true">↓</span>
                            <div class="compute-node"><span>Real-ESRGAN</span>Upscale the image</div>
                        </div>
                        <div class="flow-caption"><span class="flow-label">02 / My intervention</span>I write the prompts, tune inference settings, incorporate patch generation for larger renders, and choose which images to develop.</div>
                        <details class="process-code">
                            <summary>How this works</summary>
                            <p>I use two inputs for SDXL Turbo: my drawing establishes the composition, and my text prompt describes the materials, architectural setting, and lighting. I choose which generated images to develop.</p>
                            <p>I tune SDXL Turbo’s inference settings to refine the generated images.</p>
                            <p>I then pass the selected images through Real-ESRGAN, incorporating patch generation into the upscaling stage to support larger images with finer detail, before fabricating selected forms as physical sculptures myself.</p>
                        </details>
                    </div>
                    <span class="flow-arrow" aria-hidden="true">→</span>
                    <figure class="flow-stage">
                        <a class="flow-media" href="assets/precedence/render-05.png" target="_blank" rel="noopener"><img src="assets/precedence/render-05.png" alt="Finished Green image: the drawn forms rendered as sculptures in a lit interior" loading="lazy" width="1024" height="731"></a>
                        <figcaption><span class="flow-label">03 / Finished image</span><em>Green.</em> A photographic scene built from a drawing.</figcaption>
                    </figure>
                </div>
            </div>`
    },
    pareidolia: {
        process: `
            <div class="process-story">
                <div class="process-original">${window.projects.photography.find(project => project.id === 'pareidolia').process}</div>
                <div class="process-flow" aria-label="Original photograph to computational intervention to edited image">
                    <figure class="flow-stage">
                        <a class="flow-media" href="assets/pareidolia/process/cactus-original.jpg" target="_blank" rel="noopener"><img src="assets/pareidolia/process/cactus-original.jpg" alt="Original photograph of tall cacti against an orange wall" loading="lazy" width="250" height="333"></a>
                        <figcaption><span class="flow-label">01 / My photograph</span>The original scene supplies the shapes, light, and context.</figcaption>
                    </figure>
                    <span class="flow-arrow" aria-hidden="true">→</span>
                    <div class="flow-stage">
                        <div class="flow-compute" aria-label="Pipeline diagram: SAM 2 isolates regions, OpenCLIP ranks vocabulary labels, I choose an interpretation, image API edits the region">
                            <span class="compute-caption">Pipeline diagram</span>
                            <div class="compute-node"><span>SAM 2 + OpenCLIP</span>Isolate → rank vocabulary</div>
                            <span class="compute-arrow" aria-hidden="true">↓</span>
                            <div class="compute-node human-node"><span>My selection</span>Choose an interpretation</div>
                            <span class="compute-arrow" aria-hidden="true">↓</span>
                            <div class="compute-node"><span>gpt-image-2</span>Photograph + mask + prompt</div>
                        </div>
                        <div class="flow-caption"><span class="flow-label">02 / My intervention</span>I connect segmentation, vocabulary ranking, and masked editing in Python. I choose which resemblance to make visible.</div>
                        <details class="process-code">
                            <summary>How this works</summary>
                            <p>OpenCLIP compares each region crop with my 253-label vocabulary. For each label, my code averages five photographic text descriptions into one normalized embedding, then compares it with the normalized image embedding.</p>
                            <p class="code-caption">From the classifier: rank labels by cosine similarity and retain the top candidates.</p>
                            <pre><code>sims = (img_feat @ txt.T).squeeze(0).float().cpu().numpy()
order = np.argsort(-sims)
top_idx = order[:k]
top_sims = sims[top_idx]</code></pre>
                            <p>The saved runs usually retain four labels per region. Any displayed percentages are normalized within that shortlist; they are not calibrated probabilities of an object’s identity. I choose which reading to turn into an edit.</p>
                        </details>
                    </div>
                    <span class="flow-arrow" aria-hidden="true">→</span>
                    <figure class="flow-stage">
                        <a class="flow-media" href="assets/pareidolia/cactus.png" target="_blank" rel="noopener"><img src="assets/pareidolia/cactus.png" alt="Edited cactus image with stems resembling flat cut-paper forms" loading="lazy" width="768" height="1024"></a>
                        <figcaption><span class="flow-label">03 / Edited image</span><em>Cactus.</em> A selected resemblance made visible within the original scene.</figcaption>
                    </figure>
                </div>

            </div>`
    }
};
