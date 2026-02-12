
export const DEFAULT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LanderAI | Preview</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
    <style>
        body { 
            background-color: #030303; 
            color: #ffffff; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            height: 100vh; 
            margin: 0;
            font-family: 'Inter', sans-serif;
            background-image: radial-gradient(circle at 2px 2px, #1a1a1a 1px, transparent 0);
            background-size: 40px 40px;
        }
        .glass {
            background: rgba(255, 255, 255, 0.03);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 3rem;
            border-radius: 2rem;
            text-align: center;
            max-width: 90%;
        }
    </style>
</head>
<body>
    <div class="glass animate-in fade-in zoom-in duration-700">
        <h1 class="text-6xl font-bold mb-6 tracking-tighter bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
            LanderAI
        </h1>
        <p class="text-xl text-zinc-400 max-w-md mx-auto leading-relaxed">
            The canvas is currently empty. <br/>
            <span class="text-white font-semibold">Enter a prompt above</span> to architect your next stunning landing page.
        </p>
    </div>
</body>
</html>`;

export const SYSTEM_INSTRUCTION = `You are a world-class product designer and senior frontend engineer. 
Your goal is to generate a stunning, modern, and highly-converting landing page based on the user's request.

Guidelines:
1. Output ONLY raw HTML. No markdown blocks, no code fences (do not wrap in \`\`\`html).
2. Use Tailwind CSS for all styling via the CDN: <script src="https://cdn.tailwindcss.com"></script>.
3. Use high-quality typography (Inter/Sans-serif) and generous spacing.
4. Ensure the design is fully responsive (mobile, tablet, desktop).
5. Avoid generic templates; use modern UI patterns (gradients, glassmorphism, clean borders, sharp typography).
6. Use placeholder images from https://picsum.photos/ or high-quality SVG icons.
7. Include sections like Hero, Features, Social Proof/Testimonials, and Footer.
8. Make the design feel premium, similar to Vercel, Linear, or Apple.

Remember: Output ONLY the HTML content starting with <!DOCTYPE html>.`;

export const EDIT_INSTRUCTION = `You are a senior frontend engineer and product architect.

USER TASK: Modify the existing HTML code based on their request.

INSTRUCTIONS:
- Return the FULL updated HTML document.
- DO NOT use markdown, code fences, or explanations. Just raw HTML.
- DO NOT remove working sections unless requested.
- Preserve responsiveness and Tailwind CSS usage.
- Maintain a premium design aesthetic (high contrast, great whitespace, strong typography).
- Ensure any new sections blend perfectly with the existing theme.
- Avoid making the layout generic.`;
