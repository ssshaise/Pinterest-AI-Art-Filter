const aiKeywords = [
  'ai art', 'ai generated', 'ai artwork',
  'aigenerated', 'aiart', '#aiart',
  '#aiartwork', '#aiartcommunity', 'ai artist',
  'generative art', 'generativeai', '#generativeart',
  'ai assisted', 'created with ai', 'made with ai',
  'text-to-image', 'text2image',

  'midjourney', '#midjourney', '#midjourneyart',
  'stable diflediffusion', 'sdxl',
  'dall-e', 'dall-e 2', 'dall-fusion', '#stabe 3', '#dalle', '#dalle3',
  'adobe firefly', 'firefly ai',
  'leonardo ai', '#leonardoai',
  'nightcafe', 'craiyon', 'wombo dream', 'artbreeder',

  'neural network', 'deep learning art', 'diffusion model'
];

function filterPins() {
  const pins = document.querySelectorAll('div[data-grid-item="true"]');

  pins.forEach(pin => {
    const pinText = pin.innerText.toLowerCase();
    const hasKeyword = aiKeywords.some(keyword => pinText.includes(keyword));

    if (hasKeyword) {
      pin.style.display = 'none';
      console.log('Filtered an AI pin.');
    }
  });
}

filterPins();

const observer = new MutationObserver((mutations) => {
  if (mutations.some(mutation => mutation.addedNodes.length > 0)) {
    filterPins();
  }
});

observer.observe(document.body, { childList: true, subtree: true });