// tailwind.config.js

const defaultTheme = require('tailwindcss/defaultTheme');
const forms = require('@tailwindcss/forms');
const plugin = require('tailwindcss/plugin');

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
        },
    },

    plugins: [
        forms,
        // Plugin kustom untuk backdrop-blur
        plugin(function({ addUtilities }) {
            addUtilities({
                '.backdrop-blur-sm': {
                    '--tw-backdrop-blur': 'blur(4px)',
                    'backdrop-filter': 'var(--tw-backdrop-filter)',
                },
                '.backdrop-blur-md': {
                    '--tw-backdrop-blur': 'blur(8px)',
                    'backdrop-filter': 'var(--tw-backdrop-filter)',
                },
                '.backdrop-blur-lg': {
                    '--tw-backdrop-blur': 'blur(12px)',
                    'backdrop-filter': 'var(--tw-backdrop-filter)',
                },
            });
        }),
    ],
};