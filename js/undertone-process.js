// Visual process and development evidence for Undertone.
(() => {
    const project = window.projects.designEngineering.find(p => p.id === 'ai-speech-rater');
    if (!project) return;
    project.buildLabel = 'Process';
    project.build = `
    <div class="ut-process">
        <div class="ut-prose">
            <p><strong>Capture:</strong>I built a recording loop that listens through the microphone in three-second samples of mono audio at 16 kHz. Each sample is passed to the classifier before recording begins again.</p>
            <p><strong>Interpret:</strong>For each sample, my fine-tuned wav2vec2 model scores six categories: anger, disgust, fear, happiness, neutral, and sadness. The application uses the highest-scoring category to decide what feedback to offer. It interprets the sound of the voice rather than transcribing the words.</p>
            <p><strong>Respond:</strong>I turn the prediction into a short spoken cue, such as “This sounds angry.” For four categories, I also wrote a coaching phrase, such as “Try softening your tone and slowing down.” I added a rule that suppresses a cue when its label matches the last spoken label, so the system does not keep repeating the same feedback. Local text-to-speech delivers the cue through the selected audio output.</p>
            <p><strong>Model development:</strong>I fine-tuned facebook/wav2vec2-base on CREMA-D to classify vocal emotion. I wrote a preparation script that groups recordings by speaker, using 5,967 clips from 73 speakers for training and 1,475 clips from 18 different speakers for validation. Keeping speakers separate lets me evaluate the model on voices it did not encounter during training.</p>
            <p>I prepared the audio as mono waveforms at 16 kHz, randomly cropped recordings longer than six seconds, and padded samples to form batches. I configured a six-category classification head and trained for 10 epochs with a batch size of 8, a learning rate of 0.00002, a 10% warmup, and weight decay of 0.01.</p>
            <p>I evaluated and saved a checkpoint after each epoch, selecting the model with the best macro F1, which gives each emotion category equal weight. Epoch 9 achieved 72.8% validation accuracy and 0.728 macro F1. These results describe performance on the held-out CREMA-D speakers; everyday conversation still needs separate evaluation.</p>
            <p><strong>Application and interaction:</strong>I built the Python and Streamlit application around this listening and feedback loop. Start and stop controls let me manage a session, while the top prediction, confidence history, and timestamped detection log let me inspect what the model is doing alongside what I hear. The app can load my local fine-tuned checkpoint, connecting the training work to the spoken feedback.</p>
        </div>
        <div class="ut-flow" aria-label="Capture speech, estimate tone, deliver feedback">
            <section class="ut-step">
                <span class="ut-label">01 / Capture</span>
                <h3>Listen in short samples</h3>
                <div class="ut-windows" aria-label="Schematic: successive three-second audio samples">
                    <span>Sample 1<svg viewBox="0 0 60 32" aria-hidden="true"><path d="M4 13v6 M12 8v16 M20 11v10 M28 2v28 M36 13v6 M44 6v20 M52 11v10"/></svg>3s</span>
                    <span>Sample 2<svg viewBox="0 0 60 32" aria-hidden="true"><path d="M4 11v10 M12 6v20 M20 13v6 M28 8v16 M36 2v28 M44 11v10 M52 13v6"/></svg>3s</span>
                    <span>Sample 3<svg viewBox="0 0 60 32" aria-hidden="true"><path d="M4 13v6 M12 11v10 M20 6v20 M28 11v10 M36 8v16 M44 13v6 M52 11v10"/></svg>3s</span>
                </div>
                <small>Audio-window schematic · not a recording</small>
            </section>
            <section class="ut-step">
                <span class="ut-label">02 / Interpret</span>
                <h3>Estimate the vocal tone</h3>
                <div class="ut-model"><span>wav2vec2</span><span aria-hidden="true">↓</span>
                    <div class="ut-categories"><span>Anger</span><span>Disgust</span><span>Fear</span><span>Happy</span><span>Neutral</span><span>Sad</span></div>
                </div>
                <small>A prediction about the sound of speech, not certainty about someone’s feelings.</small>
            </section>
            <section class="ut-step">
                <span class="ut-label">03 / Respond</span>
                <h3>Choose when to speak</h3>
                <div class="ut-decision"><span>Different from the last spoken label?</span><div><span>Yes → Spoken cue</span><span>No → No new cue</span></div></div>
                <small>Earbud input and output are selected through the computer’s audio settings.</small>
            </section>
        </div>

        <div class="ut-evidence">
            <section>
                <span class="ut-label">Model development</span><h3>Train, evaluate, select</h3>
                <figure><a href="assets/ai-speech-rater/process/training-results.svg" target="_blank" rel="noopener"><img src="assets/ai-speech-rater/process/training-results.svg" width="1000" height="660" alt="Validation accuracy rises from 47.1% at epoch 1 to 72.8% at the selected epoch 9. Macro F1 rises from 0.429 to 0.728, then falls slightly at epoch 10." loading="lazy"></a>
                <figcaption>Saved training logs · 72.8% validation accuracy and 0.728 macro F1 at epoch 9. These are dataset validation results.</figcaption></figure>
            </section>
            <section>
                <span class="ut-label">Application & interaction</span><h3>Make the predictions inspectable</h3>
                <figure><a href="assets/ai-speech-rater/ui.png" target="_blank" rel="noopener"><img src="assets/ai-speech-rater/ui.png" width="1536" height="1024" alt="Interface visualization for AI Speech Rater showing listening controls, example emotion scores, and a detection log" loading="lazy"></a>
                <figcaption>Interface visualization · not a captured session or evaluation result. The intended everyday interface is an audio cue.</figcaption></figure>
            </section>
        </div>

    </div>`;

})();
