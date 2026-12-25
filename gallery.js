import './wind-vane/wind-vane.js?v=3';
import './temperature-threshold/temperature-threshold.js?v=3';
import './rain-gauge/rain-gauge.js?v=3';
import './pressure-calibration/pressure-calibration.js?v=6';
import './cloud-cover-grid/cloud-cover-grid.js?v=9';
import './dew-observation/dew-observation.js?v=9';
import './snow-depth/snow-depth.js?v=9';
import './visibility-scope/visibility-scope.js?v=9';
import './cup-anemometer/cup-anemometer.js?v=9';

import './gust-recorder/gust-recorder.js?v=12';
import './humidity-dial/humidity-dial.js?v=12';
import './wind-rose-tally/wind-rose-tally.js?v=12';
const search=document.querySelector('#search'),category=document.querySelector('#category'),count=document.querySelector('#filter-count');const entries=[...document.querySelectorAll('.control')];
function filter(){let q=search.value.trim().toLowerCase(),c=category.value;let shown=0;for(let e of entries){const h=e.querySelector('header');let text=h.textContent.toLowerCase(),cat=h.querySelector('span').textContent.split('·').at(-1).trim();let match=text.includes(q)&&(!c||c===cat);e.hidden=!match;if(match)shown++}count.textContent=shown+' shown'}
search.addEventListener('input',filter);category.addEventListener('change',filter);document.querySelector('#reset-filters').addEventListener('click',()=>{search.value='';category.value='';filter()});
