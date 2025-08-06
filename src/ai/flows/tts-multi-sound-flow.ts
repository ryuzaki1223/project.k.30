
'use server';
/**
 * @fileOverview A text-to-speech AI flow that generates multiple sounds in one call.
 *
 * - textToSpeechMulti - A function that converts a list of texts to speech.
 * - TextToSpeechMultiInput - The input type for the textToSpeechMulti function.
 * - TextToSpeechMultiOutput - The return type for the textToSpeechMulti function.
 */
import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';
import { googleAI } from '@genkit-ai/googleai';

const SoundRequestSchema = z.object({
  key: z.string().describe('The unique identifier for the sound.'),
  text: z.string().describe('The text to be converted to speech.'),
});

const TextToSpeechMultiInputSchema = z.object({
  sounds: z.array(SoundRequestSchema),
});
export type TextToSpeechMultiInput = z.infer<typeof TextToSpeechMultiInputSchema>;

const SoundOutputSchema = z.object({
  key: z.string(),
  media: z.string().describe('The base64 encoded audio data URI.'),
});

const TextToSpeechMultiOutputSchema = z.object({
  sounds: z.record(z.string(), SoundOutputSchema),
});
export type TextToSpeechMultiOutput = z.infer<typeof TextToSpeechMultiOutputSchema>;

export async function textToSpeechMulti(
  input: TextToSpeechMultiInput
): Promise<TextToSpeechMultiOutput> {
  return textToSpeechMultiFlow(input);
}

const textToSpeechMultiFlow = ai.defineFlow(
  {
    name: 'textToSpeechMultiFlow',
    inputSchema: TextToSpeechMultiInputSchema,
    outputSchema: TextToSpeechMultiOutputSchema,
  },
  async ({ sounds }) => {
    const outputSounds: Record<string, { key: string; media: string }> = {};
    
    // This is not ideal, but it's a workaround for concurrent requests causing rate limit issues
    for (const sound of sounds) {
        const { media } = await ai.generate({
            model: googleAI.model('gemini-2.5-flash-preview-tts'),
            config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
                voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Algenib' },
                },
            },
            },
            prompt: sound.text,
        });

        if (!media) {
            throw new Error(`no media returned for sound key: ${sound.key}`);
        }
        const audioBuffer = Buffer.from(
            media.url.substring(media.url.indexOf(',') + 1),
            'base64'
        );
        const wavData = await toWav(audioBuffer);
        
        outputSounds[sound.key] = {
            key: sound.key,
            media: 'data:audio/wav;base64,' + wavData,
        };
    }

    return {
      sounds: outputSounds,
    };
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
