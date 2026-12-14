# Brihadiswara Temple

[Watch the film and explore the reconstruction](https://samarth777.github.io/brihadiswara/)

An independent two-minute architectural film by Samarth. Created with Blender and Codex, rendered in Cycles on Modal. The proposed ramp sequence is a visual hypothesis. The precinct combines buildings from different periods.

The film uses an edited excerpt of [Kiravani](https://commons.wikimedia.org/wiki/File:Kiravani-L_Ramakrishnan.ogg), a veena improvisation by L. Ramakrishnan, released under CC0. Inspired by Krish Nerkar’s [Casa de Llum](https://sagrada.krish.sh/).

Run a static server in this directory to preview the site locally.

## Inside the site

The browser version is a 1080p copy of the instrumental edit. A [4K master](https://github.com/samarth777/brihadiswara/releases/download/v1.0/Darshan-4K-Veena.mp4) is available under Releases. Append `#t=68` to the site URL to open the proposed ascent. The six clay studies use the same cameras as their finished frames.

The crown viewer reads signed little-endian 16-bit XYZ positions in groups of three vertices, scaled by 4,000. The geometry was extracted directly from the production scene. To rebuild the viewer, install Three.js 0.187.0 and esbuild locally and run `npx esbuild study.src.js --bundle --format=esm --minify --outfile=crown.js`. The site uses locally hosted Cormorant Garamond and Manrope, with their licenses in fonts/.

The 1899 plate is from [Quaint Corners of Ancient Empires](https://upload.wikimedia.org/wikipedia/commons/9/9c/Quaint_corners_of_ancient_empires%3B_southern_India%2C_Burma%2C_and_Manila_%28IA_quaintcornersofa00shoeiala%29.pdf#page=79). Visit the archive section for the site survey, architectural sources and historical discussion of transport.
The crew uses the CC0 [MakeHuman mesh](https://github.com/makehumancommunity/makehuman/tree/master/makehuman/data/3dobjs) and adult male targets. See the asset headers for credits. Additional models and texture maps are CC0 from Poly Haven.

- [Island Tree 01](https://polyhaven.com/a/island_tree_01), Rob Tuytel and Rico Cilliers.
- [Shrub 01](https://polyhaven.com/a/shrub_01), [Bermuda grass](https://polyhaven.com/a/grass_bermuda_01), [Boulder 01](https://polyhaven.com/a/boulder_01), Rico Cilliers.
- [Dry Ground 01](https://polyhaven.com/a/dry_ground_01), [Wooden Rough Planks](https://polyhaven.com/a/wooden_rough_planks), Rob Tuytel.
- [Excavated Soil Wall](https://polyhaven.com/a/excavated_soil_wall), [Monastery Stone Floor](https://polyhaven.com/a/monastery_stone_floor), [Rocky Terrain](https://polyhaven.com/a/rocky_terrain), Amal Kumar.
- [Kloppenheim 06](https://polyhaven.com/a/kloppenheim_06), Greg Zaal. [Old Sandstone 02](https://polyhaven.com/a/old_sandstone_02), Dimitrios Savva, used for surface variation on the granite.


[Download the standalone Blender crown](assets/Brihadiswara-Crown.blend). This study contains the same geometry as the browser viewer, with a studio camera and lights. The full animated production scene is separate.
