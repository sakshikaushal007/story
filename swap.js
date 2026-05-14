const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf-8');

// Swap Navbar links
html = html.replace(
    /<a href="#story" class="hover:text-royal transition-colors duration-300">The Story<\/a>\s*<a href="#characters" class="hover:text-royal transition-colors duration-300">Characters<\/a>/g,
    '<a href="#characters" class="hover:text-royal transition-colors duration-300">Characters</a>\r\n                <a href="#story" class="hover:text-royal transition-colors duration-300">The Story</a>'
);

// Swap Sections
const storyStart = html.indexOf('<!-- Story Section -->');
const charactersStart = html.indexOf('<!-- Characters Section -->');
const mapStart = html.indexOf('<!-- Map/Kingdom Section -->');

if (storyStart !== -1 && charactersStart !== -1 && mapStart !== -1) {
    const beforeStory = html.substring(0, storyStart);
    const storySection = html.substring(storyStart, charactersStart);
    const charactersSection = html.substring(charactersStart, mapStart);
    const afterMap = html.substring(mapStart);

    const newHtml = beforeStory + charactersSection + storySection + afterMap;
    fs.writeFileSync('index.html', newHtml, 'utf-8');
    console.log('Swapped successfully!');
} else {
    console.log('Could not find sections.');
}
