import neostandard from "neostandard";
import eslintPluginBetterTailwindcss from "eslint-plugin-better-tailwindcss";

export default [
    // Spread neostandard configuration
    ...neostandard({
        ts: true,
        noStyle: true,
    }),

    // Better Tailwind CSS configuration
    {
        files: ["**/*.{jsx,tsx}"],
        plugins: {
            "better-tailwindcss": eslintPluginBetterTailwindcss,
        },
        rules: {
            // enable all recommended rules to report a warning
            ...eslintPluginBetterTailwindcss.configs["recommended-warn"].rules,
            // enable all recommended rules to report an error
            ...eslintPluginBetterTailwindcss.configs["recommended-error"].rules,

            // configure rules individually
            "better-tailwindcss/enforce-consistent-line-wrapping": [
                "warn",
                { printWidth: 100 },
            ],
        },
        settings: {
            "better-tailwindcss": {
                // tailwindcss 4: the path to the entry file of the css based tailwind config
                entryPoint: "src/index.css",
            },
        },
    },
];
