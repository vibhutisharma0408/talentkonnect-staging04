import copy from './copy.json';

const usedKeys = ['home.title', 'home.description', 'footer.contact']; // simulate used keys
const unused = Object.keys(copy).filter(key => !usedKeys.includes(key));

if (unused.length) {
  console.log('Unused keys:');
  console.log(unused.join('\n'));
} else {
  console.log('No unused keys 🎉');
}
