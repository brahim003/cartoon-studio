# Scary House

3D night environment (three.js, built in code, no external models): haunted house, forest, hall, stairs, locked door, TV living room, kitchen.

## Build
    npm i three@0.175.0
    python3 build.py      # makes world/index.html (the interactive viewer)

Open world/index.html in a browser.

## Stills and walk tests (need global playwright)
    mkdir -p chk
    node shots.js salon,couzina
    node route.js
    node route2.js
