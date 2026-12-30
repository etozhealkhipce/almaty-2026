// The icons, drawn for this game: grid 24, line 2, round ends and corners. Used in the interface and (through Path2D) on the maps.
export const PATHS={
 pin:'M12 21.5s7-6.7 7-12a7 7 0 0 0-14 0c0 5.3 7 12 7 12zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
 flag:'M6 21.5V3M6 4h12.5l-3.5 4 3.5 4H6',
 close:'M6 6l12 12M18 6L6 18',
 back:'M19 12H5M11 5l-7 7 7 7',
 check:'M4.5 12.5l5 5L19.5 7',
 left:'M18 20v-7a4 4 0 0 0-4-4H5M10 4L5 9l5 5',
 right:'M6 20v-7a4 4 0 0 1 4-4h9M14 4l5 5-5 5',
 around:'M17.5 20V9.5a5 5 0 0 0-10 0V18M3.5 14l4 4 4-4',
 place:'M3 21h18M5 18V10M10 18V10M14 18V10M19 18V10M3 10l9-6 9 6z'};
export const ICON=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[n]||PATHS.pin}"/></svg>`;
