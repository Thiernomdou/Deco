import Replicate from "replicate";
import type { Style } from "@/types";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

const STYLE_PROMPTS: Record<Style, string> = {
  moderne:
    "Professional modern interior design, minimalist furniture, clean lines, neutral colors, contemporary style, high-end materials, cinematic lighting, 8k resolution, photorealistic",
  luxe: "Luxury interior design, premium furniture, elegant decor, sophisticated style, rich materials, gold accents, marble surfaces, cinematic lighting, 8k resolution, photorealistic",
  bureau:
    "Professional office interior design, modern workspace, ergonomic furniture, clean and organized, professional lighting, 8k resolution, photorealistic",
  "afro-chic":
    "Afro-chic interior design, vibrant colors, African-inspired patterns, modern furniture with cultural elements, warm lighting, artistic decor, 8k resolution, photorealistic",
  scandinave:
    "Scandinavian interior design, light wood furniture, white and beige colors, minimalist decor, cozy textiles, natural materials, soft natural lighting, hygge style, 8k resolution, photorealistic",
  industriel:
    "Industrial interior design, exposed brick walls, metal furniture, concrete surfaces, vintage elements, raw materials, Edison bulbs, urban loft style, 8k resolution, photorealistic",
  minimaliste:
    "Minimalist interior design, very clean lines, neutral palette, few furniture pieces, open spaces, natural light, simple decor, zen atmosphere, 8k resolution, photorealistic",
  bohemien:
    "Bohemian interior design, eclectic mix of patterns, vibrant colors, plants, vintage furniture, layered textiles, artistic decor, warm cozy atmosphere, 8k resolution, photorealistic",
};

const NEGATIVE_PROMPT =
  "distorted, messy, low quality, bad proportions, blurry, extra walls, doors in wrong places, windows in wrong places, unrealistic architecture, deformed furniture";

export const generateDesign = async (
  imageUrl: string,
  style: Style
): Promise<string> => {
  const prompt = STYLE_PROMPTS[style];

  // Using ControlNet Hough model for interior design
  // Note: Update the model version hash with the latest from Replicate
  const model = process.env.REPLICATE_MODEL || "jagilley/controlnet-hough";
  
  const output = await replicate.run(model as any, {
    input: {
      image: imageUrl,
      prompt: prompt,
      negative_prompt: NEGATIVE_PROMPT,
      num_inference_steps: 30,
      guidance_scale: 7.5,
      controlnet_conditioning_scale: 1.0,
    },
  });

  if (Array.isArray(output) && output.length > 0) {
    return output[0] as string;
  }

  throw new Error("Failed to generate design");
};

