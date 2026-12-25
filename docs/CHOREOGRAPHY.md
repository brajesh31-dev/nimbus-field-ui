# Choreography & asset integration

Nimbus Field is a manual observation instrument collection, not a weather information service. Every instrument exposes a native-accessible state and separate visual layers. Motion is derived from that state and may be reversed. The illustrated scene is decorative; values remain directly readable.

| Instrument | Visual layers | State and reversal |
|---|---|---|
| Wind Vane | enamel face, needle, pivot | Shortest-arc bearing rotation; drag cancels to pre-drag state; native slider is equivalent. |
| Temperature Threshold | metal thermometer, liquid, rotating clip, bulb | Reference and signed sample remain independent; sample-reference difference is recalculated. |
| Rain Gauge | glass shell, water, scoop | Exact tenth-millimetre accumulation; undo restores previous total, empty preserves undo. |
| Pressure Calibration | scale, needle, adjustment wheel | Offset rotates wheel and changes corrected pressure; independent raw sample, zero correction. |
| Cloud Cover Grid | cirrus, cumulus, stratocumulus | Eight individual sectors cycle four states; tally and undo preserve exact classifications. |
| Dew Observation | frosted plate, dew drops, wiper | Wet zones toggle; wipe moves over plate; undo restores all zones. |
| Snow Depth | snow layer, metal ruler, depth marker | Marker and fill follow measured depth. Cancelled pointer set restores prior reading. |
| Visibility Scope | lens housing, mountain, fog | Selected observation changes illustration opacity; unknown is an explicit state. |
| Cup Anemometer | body, three-cup rotor, brass plate | Mean of three independent input speeds drives rotation rate; zero pauses. |
| Gust Recorder | chart recorder, grid paper, orange peak marker | Chart plots all observed points, peak marker follows max; undo removes last recorded sample. |
| Humidity Dial | analog face, blue pointer, droplet badge | Bounded circular pointer and equivalent range; pointer cancel restores previous value. |
| Wind Rose Tally | field notebook, tally pegs | Direction counts are independent; ties shown explicitly; undo restores previous tally. |
| Frost Tile | slate, crystal frost, inspection loupe | Quadrant coverage is independently estimated at quarter increments; four values averaged; undo. |
| Ground Temperature Profile | layered soil, probe, clip | Focus selects the illustrated layer; independent observed values determine mean and spread. |
| Thermal Unit Converter | two scales and brass rocker | Rocker reverses units while preserving canonical Celsius; display is rounded separately. |
| Pressure Unit Converter | two enamel scales, selector | Selector slides to source unit; canonical hPa remains unchanged on reversal. |
| Rain Rate Calculator | collector, stopwatch, water drop | Manual duration and amount produce arithmetic rate. Drop illustration follows rate and pauses at zero. |
| Snow Water Ratio | snow tray, measuring cylinder, marker | Marker follows ratio comparison. Zero water explicitly produces undefined. |
| Sky Aperture | optical body, iris, sky | Independent width and height control clipped view; linked adjustment keeps both equal. |
| Light Intensity Meter | analog meter, dome, pointer | Auto selects smallest fitting scale; manual scale shows overrange without hiding input. |
| Shadow Azimuth | ivory dial, gnomon, shadow | Shadow rotates to opposite entered bearing; reverse switches light / shadow direction. |
| Sun Position Note | dome, sun token, ground | Azimuth and elevation map independently to illustrated dome position. |
| Horizon Survey | ridge, sighting tool, marker | Each direction stores its measured angle; preview moves marker and undo restores prior sample. |
| Lens Filter Comparison | neutral/amber lens rings, same original scene | Pointer and keyboard reveal control the split; swap reverses filter sides, center restores midpoint. |

| Cloud Form Picker | three independent cloud sprites | Native checkbox selections move and emphasize the selected cloud forms. |
| Cloud Layer Arrangement | distinct cloud specimen strips | Reorders actual visual DOM, with stable focus, FLIP-style motion and undo. |
| Fog Observation Map | terrain board, mist, fog | Paints each cell with selected observed category; clear and undo are exact. |
| Twilight Observation | dusk scene, timepiece, marker | Computes same-day/next-day interval and shades scene without astronomical prediction. |
| Star Visibility Count | dark inspection board, glass stars, counter | Twelve independent toggles illuminate actual selected points and turn the count wheel. |
| Sky Photo Comparison | two slide frames, brass divider | Decodes local allowed file types; compare by reveal, swap, clear; no upload. |
| Sampling Timer | pocket watch face, hand, plunger | Monotonic countdown, pause/resume/reset, visual rotation follows remaining time. |
| Observation Interval | calibrated strip, two limit markers | Native ranges enforce 15-minute minimum and preserve same-day order. |
| Sample Count Stepper | two mechanical readouts and colored plunger keys | Independent counters, exact undo and clear, limits at 999 each. |
| Sampling Sequence | enamel tags, grip, marker | Drag or buttons reorder actual DOM; undo and reset restore exact sequence. |
| Instrument Readiness | open case, modules, latch | Each check controls a visual slot; reference depends on power/inventory. |
| Sample Label | archival tag, loop, stamp | Draft validation, apply snapshot, stamp movement, discard restores reviewed data. |

| Sample Depth Range | core, upper and lower markers | Limits maintain a valid one-centimetre interval, linked to the displayed sample. |
| Measurement Replicate Grid | sample tray and reading tiles | Inputs update arithmetic mean; values remain individually editable. |
| Measurement Median | tray, tokens and indicator | Actual recorded values sort and return to input order; median stays unchanged. |
| Measurement Spread | comparison rail and markers | Dynamic extrema and range track editable observations. |
| Outlier Review | specimen, review frame, marker | Toggle inclusion without deleting observations; include-all restores original mean. |
| Sensor Offset | calibrated dial, pointer, marker | Select sensor and adjust only its correction; zero restores selected reference. |
| Sensor Precision | instrument frame, display and scale | Display digits may change; raw value never changes. |
| Field Unit Selector | three instrument tokens | Selection changes unit metadata, not entered values. |
| Measurement Uncertainty | caliper, scale, marker | Endpoints represent entered estimate ± uncertainty. |
| Station Marker | map, pin, indicator | Drag or keyboard edit local percentage coordinates; center restores midpoint. |
| Station Code | blank tag, ink stamp, clip | Validate draft and apply only valid station identifier. |
| Elevation Profile | terrain, profile markers | Four editable samples change the profile and exact min/max. |
| Terrain Aspect | relief disc, compass bezel, pointer | The pointer uses shortest-path rotation; opposite bearing wraps at 360°. |
| Site Slope | slate base, hinged plate, protractor | Plate tilts with signed angle and returns to level. |
| Coordinate Entry | graticule, pin, brass locator | Apply valid decimal coordinates; invalid and discarded drafts do not move pin. |
| Location Label | enamel sign, code strip, latch | Draft raises latch; apply updates label; undo restores exact previous values. |
| Shelter Orientation | platform, shelter, pointer | Building and proposed bearing turn independently; swap reverses comparison. |
| Equipment Slot Tray | fitted case, two instruments | Actual occupancy drives translated tools; only free slots accept moves; undo restores allocation. |
| Instrument Mount | mast, sensor, lock | Sensor translates between free positions; occupied mount remains locked. |
| Station Battery Log | gauge, fill, lever | Fill reveals latest recorded percent; bounded log supports undo. |
| Calibration Date | tag, stamp, clip | Valid date settles stamp; independent draft and undo preserve reviewed date. |

| Equipment Checklist | clipboard, check tokens, stamp | Four real checks reveal corresponding tokens; editing invalidates completed review. |
| Inspection Sequence | rack, tag, handle | Drag or button reorder physical tags; undo restores exact prior order. |
| Field Pack Capacity | bag, pouches, scale | Total weight drives occupancy layers; limits prevent over-allocation, undo reverses. |

| Daily Observation Calendar | calendar, marker, tab | Select and independently mark real local dates; month navigation preserves marks. |
| Observation Timestamp | clock face and hands | Enter date/time/offset before apply; computed UTC and analog hands track committed value. |
| Observation Note | notebook, pencil, clasp | Draft raises pencil; Save commits and undo restores text. |
| Observation Tags | hook board and tags | Real normalized label list drives hanging tags, including deduplicated add/remove/undo. |
| Weather Diary Filter | diary, divider tabs, lens | Actual filter intersection reveals only matching records. |
| Reading Timeline | contact tray, carriage, pointer | Native slider scrubs actual snapshots and reverse moves back. |
| Reading Compare | dual frame, dial, pointer | Two independent readings control signed delta, swap reverses it. |
| Series Highlight | grid and two marker types | Checked series reveal actual point sets, without altering recorded values. |
| Local Chart Range | graph channel and end stops | Bounded selection dims excluded observations; nulls stay distinct from zero. |
| Observation Sorting | index tray, labels, direction key | Stable visual and DOM reorder; reverse preserves ties. |
| Missing Sample Marker | wells, plugs, caps | Explicit missing caps preserve zero readings and raw source. |
| Observation Approval | record slip, seal, latch | Separate review and approval; editing revokes previously confirmed snapshot. |
| Observation Correction | twin record strip, slide, lever | Original stays fixed; apply/undo updates correction only. |
| Station Bookmark | landscape booklet, ribbon, clip | Native selections reveal persisted local bookmarks. |
| Observation Archive | archive box, record card, handle | Exact filters constrain record IDs; selecting reveals read-only index card. |

| Field Navigation | sign, arrow, hinge | Real fragments update history, active link and mobile reveal; escape closes menu. |
| Instrument Search | index plate, lens, pointer | Local query/category intersection drives true matching names. |
| Collection Tabs | file folder, enamel and brass tabs | Roving tab focus and actual panels, kinetic tab marker. |
| Local Preferences | switch panel, lever, dial | Unit and reduced-motion selections persist independently, with quiet motion. |
| Observation Import | reader, data card, eject handle | File decoded as text and strictly parsed; card seats only after a valid preview; invalid import preserves applied data. |
| Observation Export | printer, report slip, release latch | Local JSON/CSV preview matches actual downloadable file; note inclusion explicit. |
| Report Field Selector | column board, selection markers, tab | Selection inserts marker and displays only chosen fields. |
| Chart Label Editor | plot, label plate, clamp | Live draft never changes applied labels; apply/discard/undo preserve values. |
| Local Image Attachment | slide frame, card, clip | Real decoded image fitted to frame; invalid replacement leaves existing attachment, remove releases URL. |
| Sample Print Preview | report, roller, lever | Optional note and compact layout change actual local print document. |
| Station Summary | board, readout dials, pin | Independent valid readings calculate exact committed extrema and mean. |
| Shift Handover | clipboard, pen, clasp | Required draft moves to reviewed then confirmed snapshot; edit revokes confirmation. |
| Field Report Builder | binder, insert cards, clamp | Chosen observations drive physical cards; exact reviewed rows are locked until edit. |
| Report Checklist | lamp board, lens, lever | Three valid fields enable review; any edit revokes completion; real progress follows validity. |
| Final Observation Board | instrument panel, readout plates, release lever | Four validated measurements make a reviewed, exact downloadable JSON snapshot; edit resets review. |

## Accessibility and timing

Native buttons/ranges/radio groups/number inputs support keyboard use and disabled states; controls serialize canonical values via form-associated custom elements. Decorative instruments have hidden image layers and labels/outputs for the same state. Motion uses finite CSS transitions and reduced-motion rules; continuous animations (rotor/drop) are stopped for zero, disabled, or reduced motion. CSS transitions are brief, typically 220–450 ms, tuned by mechanism.

## Provenance

Each instrument artwork layer is an original generated asset, separated and exported to WebP. The gallery uses a separate original illustrated alpine field scene. No third-party soundtrack or external weather API is bundled.
