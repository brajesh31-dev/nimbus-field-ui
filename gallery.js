import './wind-vane/wind-vane.js?v=3';
import './temperature-threshold/temperature-threshold.js?v=3';
import './rain-gauge/rain-gauge.js?v=3';
import './pressure-calibration/pressure-calibration.js?v=6';
import './cloud-cover-grid/cloud-cover-grid.js?v=9';
import './dew-observation/dew-observation.js?v=9';
import './snow-depth/snow-depth.js?v=15';
import './visibility-scope/visibility-scope.js?v=9';
import './cup-anemometer/cup-anemometer.js?v=9';

import './gust-recorder/gust-recorder.js?v=18';
import './humidity-dial/humidity-dial.js?v=12';
import './wind-rose-tally/wind-rose-tally.js?v=12';
import './frost-tile/frost-tile.js?v=15';
import './ground-temperature-profile/ground-temperature-profile.js?v=15';
import './thermal-unit-converter/thermal-unit-converter.js?v=15';
import './pressure-unit-converter/pressure-unit-converter.js?v=18';
import './rain-rate-calculator/rain-rate-calculator.js?v=18';
import './snow-water-ratio/snow-water-ratio.js?v=24';
import './sky-aperture/sky-aperture.js?v=21';
import './light-intensity-meter/light-intensity-meter.js?v=21';
import './shadow-azimuth/shadow-azimuth.js?v=21';
import './sun-position-note/sun-position-note.js?v=24';
import './horizon-survey/horizon-survey.js?v=24';
import './lens-filter-comparison/lens-filter-comparison.js?v=24';
const search=document.querySelector('#search'),category=document.querySelector('#category'),count=document.querySelector('#filter-count');const entries=[...document.querySelectorAll('.control')];
function filter(){let q=search.value.trim().toLowerCase(),c=category.value;let shown=0;for(let e of entries){const h=e.querySelector('header');let text=h.textContent.toLowerCase(),cat=h.querySelector('span').textContent.split('·').at(-1).trim();let match=text.includes(q)&&(!c||c===cat);e.hidden=!match;if(match)shown++}count.textContent=shown+' shown'}
search.addEventListener('input',filter);category.addEventListener('change',filter);document.querySelector('#reset-filters').addEventListener('click',()=>{search.value='';category.value='';filter()});
