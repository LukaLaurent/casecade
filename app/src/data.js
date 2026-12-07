(function (root) {
  const D = {};
  D.VERSION = '1.1.1';
  D.RTP = 0.95;
  D.TICKETS = 1000000;
  D.RAR = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];
  D.RCOL = ['#8b9bb0', '#3f9bff', '#8d68ff', '#e84bd0', '#ff4848', '#ffbf2e'];
  D.WEAR = [
    { id: 'pristine', max: 0.10, m: 1.5 },
    { id: 'clean', max: 0.35, m: 1.2 },
    { id: 'used', max: 0.70, m: 1 },
    { id: 'worn', max: 0.90, m: 0.8 },
    { id: 'battered', max: 1.01, m: 0.65 }
  ];
  D.PRIME_P = 0.05;
  D.PRIME_M = 2;
  D.WEARMEAN = D.WEAR.reduce((a, w, i) => a + (Math.min(1, w.max) - (i ? D.WEAR[i - 1].max : 0)) * w.m, 0);
  D.MEAN = D.WEARMEAN * (1 - D.PRIME_P + D.PRIME_P * D.PRIME_M);

  D.WEAPONS = {
    wren: ['Wren', 'pistol'], maul: ['Maul', 'pistol'], sprite: ['Sprite', 'pistol'], osprey: ['Osprey', 'rifle'], twins: ['Twins', 'heavy'], thorn: ['Thorn', 'sniper'], odachi: ['Odachi', 'blade'], hatchet: ['Hatchet', 'blade'], duke: ['Duke', 'pistol'],
    hornet: ['Hornet', 'smg'], pulse: ['Pulse', 'smg'],
    bulwark: ['Bulwark', 'heavy'], goliath: ['Goliath', 'heavy'],
    ravager: ['Ravager', 'rifle'], sentinel: ['Sentinel', 'rifle'], kestrel: ['Kestrel', 'rifle'],
    longbow: ['Longbow', 'sniper'], heron: ['Heron', 'sniper'],
    talon: ['Talon', 'blade'], fang: ['Fang', 'blade'], flutter: ['Flutter', 'blade'], needle: ['Needle', 'blade'], crescent: ['Crescent', 'blade'], cleaver: ['Cleaver', 'blade'],
    grips: ['Grips', 'gloves']
  };
  D.CLASSES = ['pistol', 'smg', 'heavy', 'rifle', 'sniper', 'blade', 'gloves'];

  D.SETS = [
    { id: 'rustyard', name: 'Rust Yard', m: 0.4, pal: ['#8a4a2b', '#c8793f', '#3d2a22'], rows: `
      wren Scrap|camo|#6b4a38,#a0653f,#3a2d28
      hornet Oxide|marble|#5c3524,#b5652f,#2c2320
      bulwark Patchwork|plates|#7d6a58,#a88a63,#4d4038
      duke Old Nail|solid|#8d8378,#5c544c,#c0834a
      goliath Girder|hazard|#b88a2e,#2b2723,#7a5a24
      sentinel Weld Line|plates|#5d6468,#848c90,#c06a30
      kestrel Primer|splat|#b9b2a4,#a1492c,#5b4a40
      maul Corrosion|marble|#34504a,#7fae96,#8a4a2b
      ravager Junkyard Dog|camo|#a34f25,#e09a4d,#2b211d
      heron Copper Wire|waves|#7c3f20,#e0915a,#3a1f14
      longbow Last Train|hazard|#c8552b,#241d1a,#e8b06a
      cleaver Slag|lava|#1b1512,#b8461c,#ffb35c` },
    { id: 'canopy', name: 'Canopy', m: 0.6, pal: ['#2f6b3c', '#86b84f', '#16301f'], rows: `
      hornet Fern|camo|#35543a,#5f8a4c,#22352a
      wren Moss|marble|#2c4a30,#6f9a58,#1d2c20
      heron Bark|waves|#5a4632,#80674a,#33281d
      bulwark Undergrowth|camo|#4a5a2e,#8a9a48,#232c18
      pulse Tree Frog|scales|#3fae52,#c6e34f,#145c34
      duke Orchid|petals|#2d5a40,#e08ac8,#f4d7ec
      sentinel Viper Pit|scales|#1f4f3b,#58b06a,#d8d25a
      goliath Overgrown|topo|#203d2a,#7fb85a,#d4e89a
      kestrel Macaw|fade|#e23b3b,#f5c431,#1f7bd8
      longbow Jaguar|spots|#d9a441,#2a1d12,#8a5a24
      ravager Emerald Idol|crystal|#0d6b45,#3fe09a,#063a28
      crescent Canopy King|scales|#0f7a4a,#9df04f,#05301f` },
    { id: 'dune', name: 'Dune', m: 0.75, pal: ['#d8a657', '#f0d8a0', '#6b4a24'], rows: `
      ravager Sandbag|camo|#c2a878,#9c8256,#6e5a3c
      maul Dry Well|solid|#b89a6a,#8f744c,#e0caa0
      pulse Drifter|waves|#c9a468,#e4cb98,#93744a
      wren Caravan|carpet|#8a2f2a,#d8a657,#2f4a5c
      heron Mirage|fade|#f2c078,#e07a5f,#4aa6a0
      bulwark Sandstone|plates|#c8955a,#e0b880,#8a5f34
      hornet Scarab|scales|#1e7a7a,#d8a93f,#0f3d4a
      sentinel Dust Devil|marble|#a8743c,#f0d8a0,#5c3a1c
      duke Oasis|topo|#1a6b72,#5fd0c4,#e8c878
      goliath Sirocco|tiger|#e0a040,#4a2a14,#f4d48a
      longbow Pharaoh|carpet|#1b3f7a,#f0b93a,#c23b2a
      fang Sunstroke|fade|#ffd166,#f2703f,#8a1f3c` },
    { id: 'frostbite', name: 'Frostbite', m: 0.95, pal: ['#6fc3e8', '#e6f6ff', '#2a5f8f'], rows: `
      bulwark Slush|marble|#a8bcc8,#dfe9ee,#6f8796
      sentinel Whiteout|camo|#e4ebf0,#b4c4d0,#8ea3b3
      duke Black Ice|carbon|#26333f,#3d5162,#8fd0f0
      hornet Sleet|glitch|#5a7f9c,#bfe0f2,#33526b
      kestrel Permafrost|topo|#2d5a7d,#8fd3f5,#e6f8ff
      maul Icebreaker|hazard|#e8f2f8,#2f7fc0,#15364f
      ravager Cold Snap|crystal|#3f8fc8,#bfe8ff,#1d4d78
      pulse Aurora|fade|#27d3a2,#3f7be0,#9b5cf0
      goliath Avalanche|crystal|#cfe6f4,#ffffff,#7fa8c8
      heron Snow Owl|spots|#f2f5f8,#7c8fa0,#c8d4de
      longbow Absolute Zero|crystal|#5fd4ff,#f4fdff,#1a5fb0
      needle Icicle|crystal|#8ee6ff,#ffffff,#3a8fe0` },
    { id: 'biohazard', name: 'Biohazard', m: 1.1, pal: ['#9be01f', '#e8f53f', '#24331a'], rows: `
      pulse Sludge|marble|#3f4f1f,#7f9a2f,#222a14
      wren Quarantine|hazard|#e2c92b,#23241f,#9a8a22
      goliath Runoff|camo|#4c5f34,#7fae3f,#2a3422
      bulwark Spore|dots|#39432f,#a8d83f,#1d2319
      sentinel Reactor|circuit|#20281a,#a4f02f,#4f6f24
      heron Mutagen|splat|#4b2f6b,#a8f03f,#e0ff8a
      maul Acid Wash|marble|#7fd02a,#e8ff5f,#3a7a1f
      kestrel Contagion|spots|#b6e83a,#2e4a1a,#e8ff9a
      hornet Nuclear Wasp|tiger|#e8f02f,#1c2012,#8fd01f
      longbow Hazmat|hazard|#ffd21f,#1b1d18,#ff7a1f
      ravager Meltdown|lava|#17200f,#6fd81f,#f0ff7a
      talon Venom Gland|lava|#10220f,#5cf02f,#d8ffb0` },
    { id: 'undertow', name: 'Undertow', m: 1.3, pal: ['#0f7f9c', '#4fe0d0', '#0b2f4a'], rows: `
      wren Barnacle|spots|#51707a,#a8bdb8,#2f4a55
      hornet Riptide|waves|#1f5f7f,#4fa8c0,#103a52
      bulwark Anchor|plates|#34506b,#6d8aa5,#c0912f
      maul Kelp|topo|#1c4a3f,#4fa87a,#9ad0a0
      heron Coral|petals|#e8705f,#ffd0b8,#3fb0b8
      ravager Deep Scale|scales|#0f5f78,#2fc0c0,#0b2f48
      pulse Jellyfish|fade|#f07ad0,#7a6ff0,#2fd8e8
      sentinel Great White|fade|#e8eef2,#7f98a8,#3f566b
      duke Sunken Gold|spots|#0c4a58,#f2c04a,#1f8f9a
      kestrel Leviathan|scales|#173a8a,#3fe0d0,#0a1a4a
      longbow Abyssal|galaxy|#04162e,#0f7f9c,#5ff2e0
      flutter Tidebreaker|waves|#0a5fa0,#6ff2f0,#0b2a5c` },
    { id: 'mainframe', name: 'Mainframe', m: 1.5, pal: ['#1f2b3a', '#31e0ff', '#7a8fa8'], rows: `
      sentinel Boot Error|glitch|#1c2f6b,#4f8fff,#c8dcff
      pulse Breadboard|dots|#1d5c3a,#e8c96f,#0f3322
      wren Punch Card|dots|#d8cca8,#4a4434,#a89a70
      goliath Server Rack|plates|#2b323c,#4a5563,#3fe07a
      heron Fiber|waves|#16202e,#2fb0e8,#e84fd0
      duke Solder|circuit|#1c4030,#d0b25a,#0f241b
      ravager Overclock|circuit|#1a1f2c,#ff5a3f,#8a2a2a
      hornet Packet Loss|glitch|#14171f,#2ff0a8,#e83f7f
      maul Root Access|circuit|#0c120e,#2fff7a,#0f6b3a
      bulwark Firewall|lava|#12151c,#ff4a2f,#ffd04f
      longbow Zero Day|circuit|#0d1420,#2fe0ff,#1f5fff
      crescent Kernel Panic|glitch|#0f1fb0,#f4f6ff,#2fd0ff` },
    { id: 'noir', name: 'Noir', m: 1.8, pal: ['#17181c', '#e8e6e0', '#d02234'], rows: `
      duke Cigarette|fade|#e8e4da,#b8aa94,#c86a3a
      maul Pinstripe|stripes|#22252c,#5a5f6b,#14161a
      kestrel Newsprint|dots|#e4e0d6,#2a2a2c,#8f8b82
      wren Alibi|carbon|#1c1d21,#33353c,#d02234
      bulwark Checkmate|checker|#f0eee8,#1a1b1f,#8a8a8a
      hornet Dead Drop|splat|#e6e3dc,#1a1b1f,#d02234
      heron Silhouette|topo|#131418,#e8e6e0,#d02234
      pulse Vertigo|rings|#f0ede6,#17181c,#d02234
      sentinel Red Ink|marble|#0f1013,#d8203a,#f0e8e4
      goliath Monochrome|crystal|#2a2c31,#f2f2f2,#101114
      ravager Crimson Case|lava|#0e0f12,#c8142f,#ff8a8a
      fang Last Witness|marble|#08090b,#e81838,#f8f4f0` },
    { id: 'sugarrush', name: 'Sugar Rush', m: 2.2, pal: ['#ff7ab8', '#7ae0f0', '#fff0c8'], rows: `
      pulse Bubblegum|fade|#ff8fc4,#ffc0dd,#ff6fae
      hornet Jawbreaker|rings|#f2f0ea,#ff6fa8,#5fc8f0
      wren Mint Chip|spots|#9fe6cc,#4a3428,#d8f7ec
      bulwark Waffle|checker|#d8a05f,#a8703a,#f0cfa0
      sentinel Candy Cane|stripes|#f6f2f0,#e8304a,#f6f2f0
      duke Macaron|fade|#c8a8f0,#f8c8e0,#f7e8b8
      goliath Gummy|dots|#ff5f6f,#ffd24a,#4fd06f
      heron Sprinkles|confetti|#ffd6ea,#ff5fa8,#4fc8ff
      maul Cotton Candy|marble|#ff9fd4,#8fd8ff,#ffffff
      kestrel Sour Worm|tiger|#b4f03f,#ff4fa0,#ffe04f
      longbow Sugar Crash|confetti|#6a3fd0,#ff6fb8,#5ff0e8
      flutter Lollipop|rings|#ff3f8f,#fff4f8,#4fd8ff` },
    { id: 'neon', name: 'Neon District', m: 2.7, pal: ['#ff2fb0', '#22e6ff', '#1a1038'], rows: `
      wren Back Alley|splat|#221a38,#e03fa8,#3fc8e8
      bulwark Vending|stripes|#1f2a5c,#f04f7a,#4fe0f0
      hornet Pachinko|dots|#2a1a4a,#ffcf3f,#ff4fa8
      duke Night Market|carpet|#3a1448,#ff8a3f,#2fd0e0
      pulse Holo Sign|glitch|#1a1038,#ff2fb0,#22e6ff
      sentinel Rain Check|waves|#151a3a,#2fa8ff,#ff4fc8
      maul Arcade|circuit|#180f30,#ff3fc0,#2ff0ff
      heron Afterglow|fade|#ff7a3f,#ff2f8f,#5a2fe0
      ravager Turf War|splat|#12121c,#ff2fa0,#2fffd0
      goliath Bassline|tiger|#12e0ff,#1a0f3a,#ff2fd0
      longbow Vice|fade|#ff3fa8,#8f3fff,#1fe0ff
      talon Ultraviolet|crystal|#7a1fff,#ff4ff0,#2a0a7a` },
    { id: 'wildfire', name: 'Wildfire', m: 3.3, pal: ['#ff5a1f', '#ffc02f', '#2a0f0a'], rows: `
      hornet Ash|marble|#3a3634,#7a726c,#d8643a
      kestrel Smolder|marble|#2a1c18,#a83f1f,#4a3028
      wren Matchstick|fade|#e8d0a0,#c0603a,#e02f2f
      heron Backdraft|flames|#3a1a12,#e8602a,#ffc04f
      goliath Furnace|lava|#2a1410,#c8421a,#ff9a3f
      pulse Hot Rod|flames|#14141a,#ff4a1f,#ffd03f
      duke Phoenix Down|petals|#8a1a1a,#ffb03f,#ff6a2f
      bulwark Dragonfire|scales|#8f1414,#ff6a1f,#3a0808
      sentinel Solar Flare|flames|#c81f0f,#ff8a1f,#fff07a
      maul Combustion|lava|#1a0a08,#ff3f0f,#ffe06f
      ravager Hellmouth|flames|#0f0808,#ff2f0f,#ffc83f
      cleaver Magma Core|lava|#120606,#ff4a0f,#fff0a0` },
    { id: 'hanami', name: 'Hanami', m: 4.4, pal: ['#f7a8c0', '#fff0f2', '#8a2f4a'], rows: `
      pulse Paper Crane|crystal|#f0e8e0,#fffaf4,#d89a8a
      bulwark Tatami|carpet|#b0a468,#d8cc90,#6f6a3f
      wren Koi Pond|spots|#f4efe8,#f0602f,#24262c
      sentinel Lantern|stripes|#c82f2f,#f2c86f,#7a1a1a
      hornet Wisteria|petals|#5a4a9a,#c8b0f0,#e8dcff
      duke Kintsugi|lava|#2c2a30,#4a464f,#f2c84f
      heron Moonlit|galaxy|#1a1f4a,#5a6fd0,#f0f2ff
      maul Oni|flames|#4a0f14,#e0303a,#f8d8b0
      kestrel Blossom|petals|#f2c8d8,#ff6f9a,#fff6f8
      ravager Ronin|waves|#141c3a,#e8e4da,#d0303f
      longbow Great Wave|seigaiha|#16406f,#e8f2f4,#4a9ac0
      fang Sakura Steel|petals|#2a1a2c,#ff8ab0,#ffe0ea` },
    { id: 'starfall', name: 'Starfall', m: 6.5, pal: ['#3a1f8a', '#ff7ad0', '#0a0820'], rows: `
      duke Regolith|spots|#8a8a94,#5c5c68,#b0b0ba
      hornet Satellite|plates|#c8b06a,#e8d8a0,#3a4a6b
      goliath Meteorite|lava|#24222a,#4f4a58,#d87a3a
      wren Comet Tail|fade|#e8f8ff,#4f9aff,#1a1f5a
      bulwark Gas Giant|waves|#c87a4a,#f0d0a0,#8a4a3a
      kestrel Red Dwarf|lava|#2a0810,#e0303f,#ff9a7a
      sentinel Orion|galaxy|#0f1440,#4f6fff,#ffffff
      pulse Pulsar|rings|#0a0a24,#7a5fff,#5ff0ff
      heron Nebula|galaxy|#2a0f5a,#ff5fc0,#5fc8ff
      maul Supernova|galaxy|#4a0f1a,#ff8a2f,#fff0b0
      longbow Event Horizon|rings|#050508,#ff9a2f,#fff0d0
      talon Cosmic Drift|galaxy|#140a3a,#d04fff,#3fe0ff` },
    { id: 'crown', name: 'Crown Jewels', m: 10, pal: ['#d8a82f', '#fff2b8', '#5a1230'], rows: `
      wren Velvet|filigree|#4a1230,#8a2f5a,#c89a4a
      pulse Ivory|filigree|#efe6d4,#c8b48a,#8f7a4f
      bulwark Coat of Arms|carpet|#1f2f6b,#d8b04a,#8a1f2f
      hornet Opal|fade|#b8f0e8,#e8c8f8,#ffe0c8
      heron Sapphire Court|crystal|#1a3fb0,#6fa0ff,#0c1f5c
      goliath Ballroom|checker|#f2e8d0,#1c1a20,#d8a82f
      duke Ruby Seal|crystal|#a0102f,#ff5f7a,#4a0616
      kestrel Regalia|filigree|#2a1250,#d8a82f,#7a4fd0
      sentinel Emerald Crown|crystal|#0a7a4a,#5fffb0,#d8b83f
      maul Midas|filigree|#e0a82a,#fff0a0,#a8701a
      longbow Dragon King|scales|#c8901f,#fff0a8,#7a1230
      crescent Sovereign|filigree|#f0c03f,#fffbe0,#8a1a3a` },
    { id: 'harvest', name: 'Harvest', m: 0.5, pal: ['#b8642a', '#e8b04a'], rows: `
      hornet Cornhusk|leaves|#b89a4a,#8a6a2a,#e0c878
      bulwark Haystack|waves|#c8a04a,#e0c070,#8a6a2a
      sprite Acorn|fade|#8a5a2f,#b8804a,#5a3a1f
      duke Pumpkin Patch|stripes|#d8702a,#a84a1a,#e8a04a
      pulse Scarecrow|plaid|#a84a2a,#e0b05a,#4a3420
      kestrel Cider|marble|#b8642a,#f0b85a,#6a2f1a
      osprey Fallen Leaves|leaves|#5a2f1f,#e8702a,#f0c04a
      wren Maple|leaves|#f0e0c0,#d83a2a,#e8903a
      twins Bonfire|flames|#3a1f14,#e8602a,#ffc85a
      heron Red Barn|plaid|#a82020,#f0e8d8,#4a1414
      ravager Harvest Moon|sunset|#2a1a3a,#f08a3a,#ffd87a
      hatchet Lumberjack|plaid|#c82a2a,#1a1414,#f0d0a0` },
    { id: 'blueprint', name: 'Blueprint', m: 0.7, pal: ['#1f4f9a', '#a8d0ff'], rows: `
      wren Draft|grid|#2a4a7a,#8ab0e0,#5a80b0
      goliath Scaffold|hazard|#4a5a78,#8a9ab8,#c8d0e0
      heron Plumb Line|grid|#3a5a8a,#c0d8f0,#7090c0
      sentinel Ink Wash|marble|#1f3a6a,#5a80c0,#142a4a
      maul Cutaway|plates|#2a5aa0,#8ac0f0,#e8f0f8
      thorn Trebuchet|grid|#c8b890,#6a5430,#947a4a
      pulse Patent Pending|grid|#163a7a,#d0e8ff,#5a9af0
      duke Rivet|dots|#22406a,#9ac8f8,#e0e8f0
      longbow Isometric|checker|#1f5ab0,#163f80,#8ad0ff
      ravager Prototype|circuit|#123468,#bfe0ff,#4f9aff
      osprey Masterplan|grid|#0c2450,#5fd8ff,#ffffff
      fang Compass Rose|stars|#143a80,#f0d88a,#ffffff` },
    { id: 'cartridge', name: 'Cartridge', m: 0.9, pal: ['#5a3fa8', '#8af04a'], rows: `
      sprite Low Battery|pixel|#4a5a3a,#8a9a5a,#2a341f
      bulwark Game Over|pixel|#2a2a34,#8a3a3a,#5a5a6a
      hornet Dungeon|checker|#4a4652,#34303c,#6a6474
      wren Player Two|pixel|#2a4ab0,#e0e0f0,#5a7af0
      kestrel Coin Slot|pixel|#3a2a5a,#f0c03a,#8a5ad0
      maul Extra Life|pixel|#1f2430,#e84a5a,#ffb0b8
      goliath Power Up|pixel|#e0503a,#ffd24a,#f8f0e0
      sentinel Tile Set|pixel|#3a8a3a,#8a5a2a,#7ad05a
      heron High Score|pixel|#101018,#4af08a,#f04ad0
      twins Final Boss|pixel|#3a0a14,#f02a3a,#ffb02a
      longbow Warp Zone|rings|#14104a,#5af0f0,#f05ad0
      crescent Glitch Sword|pixel|#0f0f1a,#4affd0,#ff4aa0` },
    { id: 'speedway', name: 'Speedway', m: 1.05, pal: ['#d82a2a', '#f0f0f0'], rows: `
      pulse Asphalt|carbon|#34363a,#4a4d52,#8a8d92
      bulwark Tire Wall|stripes|#26282c,#4a4c50,#26282c
      duke Pit Lane|hazard|#d8d8d8,#3a3c40,#8a8c90
      wren Number Nine|checker|#f0f0ea,#d83a2a,#1f2024
      hornet Nitrous|flames|#1a2a5a,#3a8af0,#a0e0ff
      osprey Tarmac|stripes|#2a2c30,#f0c02a,#2a2c30
      sentinel Racing Green|stripes|#0f4a2f,#f0e8c8,#0f4a2f
      maul Checkered Flag|checker|#f8f8f4,#141518,#d82a2a
      ravager Redline|fade|#f0f0f0,#f03a2a,#5a0a0a
      kestrel Drift King|glitch|#f2f2ee,#ff2a6a,#2ad0ff
      longbow Pole Position|hazard|#f02a2a,#f8f8f4,#141518
      grips Victory Lap|checker|#f8f8f4,#141518,#f0c02a` },
    { id: 'haunted', name: 'Haunted', m: 1.25, pal: ['#5a4a7a', '#b0f08a'], rows: `
      heron Cobweb|topo|#34303c,#8a8494,#5a5464
      twins Coffin Nail|plates|#4a3828,#6a5240,#2a2018
      wren Graveyard Shift|camo|#3a4440,#5a6a64,#24292a
      sprite Candlelight|fade|#2a2430,#c87a3a,#f8d88a
      goliath Crypt|marble|#3a3e4a,#7a8294,#1f222a
      bulwark Ghost Story|splat|#2a3a4a,#c8e0e8,#7aa0b0
      kestrel Witching Hour|stars|#2a1a4a,#b080f0,#8af08a
      maul Ouija|filigree|#3a2818,#d8b070,#1f140a
      hornet Poltergeist|fade|#b0ffd8,#4aa0a0,#1a2a4a
      sentinel Vampire|lava|#120a10,#a0101f,#f04a5a
      longbow Wraith|galaxy|#0a1418,#2a8a7a,#c0fff0
      odachi Soul Reaper|lava|#0a0a12,#3aa05a,#d0ffb0` },
    { id: 'tiki', name: 'Tiki', m: 1.45, pal: ['#e86a3a', '#3ac8b0'], rows: `
      pulse Driftwood|waves|#8a7458,#b09a7a,#5f4f3a
      wren Coconut|spots|#5a3f28,#8a6a48,#e8dcc8
      osprey Bamboo|stripes|#8aa04a,#b8c878,#5a7030
      duke Lagoon|waves|#2a9a9a,#8ae8d8,#1a5a6a
      bulwark Pineapple|scales|#e8b02a,#f8d85a,#8a5a1a
      hornet Hibiscus|petals|#1f7a6a,#f04a6a,#ffb0c0
      ravager Surf Shack|stripes|#f8f0e0,#f07a4a,#3ab8c0
      thorn Outrigger|carpet|#7a3f1f,#f0c870,#1f1410
      goliath Volcano|lava|#1f1412,#f0501a,#ffc04a
      kestrel Parrot|leaves|#1fa04a,#f0c02a,#e83a3a
      longbow Sunset Reef|sunset|#f04a7a,#ffb04a,#2ab0b8
      cleaver Moai|plates|#5a6460,#8a9690,#3ae0b0` },
    { id: 'sketch', name: 'Sketchbook', m: 1.7, pal: ['#e8e4da', '#3a3a44'], rows: `
      sentinel Pencil|grid|#e0dcd0,#a8a49a,#6a665e
      hornet Eraser|fade|#e8a0a8,#f0c8cc,#8ab0d8
      heron Charcoal|marble|#3a3a3c,#8a8a8c,#1c1c1e
      bulwark Cardboard|stripes|#b8905a,#a07a48,#b8905a
      wren Sticky Note|splat|#f0e05a,#f07ab0,#5ac0f0
      sprite Doodle|topo|#f8f4ea,#3a5ad0,#e04a4a
      pulse Watercolour|fade|#8ad0e8,#e8b0d8,#f8e08a
      duke Crayon|stripes|#e84a3a,#f0c03a,#3a8ae0
      maul Comic Strip|dots|#f8e84a,#e83a4a,#1a1a1a
      ravager Spray Can|splat|#f4f2ec,#ff3a8a,#3ad0e8
      osprey Masterpiece|galaxy|#1a3a7a,#f0d04a,#8ac0f0
      needle Paintbrush|splat|#fffaf0,#ff5a3a,#4a6aff` },
    { id: 'voltage', name: 'Voltage', m: 2, pal: ['#f0e02a', '#3a5af0'], rows: `
      bulwark Fuse Box|plates|#5a5f6a,#7a808c,#e0c02a
      wren Static|glitch|#3a3e4a,#8a90a0,#d0d4e0
      goliath Generator|hazard|#e8c82a,#26282e,#8a7a1a
      kestrel Copper Coil|waves|#8a4a24,#e8985a,#4a2410
      heron High Wire|circuit|#22262e,#f0d82a,#5a6070
      sprite Taser|bolts|#1f2a5a,#f0e84a,#5a8af0
      hornet Short Circuit|bolts|#14161c,#4ad0ff,#e8f8ff
      maul Dynamo|rings|#24304a,#f0c82a,#4a9af0
      sentinel Overload|bolts|#2a0f4a,#e04aff,#fff07a
      osprey Arc Flash|bolts|#0f1a3a,#8ae0ff,#ffffff
      ravager Thunderhead|bolts|#1a1f30,#ffe83a,#7aa0ff
      flutter Live Wire|bolts|#0a0f2a,#3affff,#f8ff8a` },
    { id: 'bazaar', name: 'Bazaar', m: 2.5, pal: ['#a82a4a', '#e8b03a'], rows: `
      pulse Saffron|fade|#e8a82a,#d8702a,#f0c85a
      duke Brass Lamp|filigree|#8a6a2a,#d8b05a,#5a4418
      twins Camel Hide|spots|#b08a5a,#8a6840,#d0b080
      wren Kilim|carpet|#a83a2a,#f0d8a0,#2a4a6a
      sentinel Mosaic|carpet|#1a7a8a,#f0f0e0,#e8b03a
      heron Henna|filigree|#d8a878,#7a2f1a,#b07848
      bulwark Flying Carpet|carpet|#5a1a5a,#f0b03a,#e84a6a
      thorn Scimitar Moon|stars|#1a1a4a,#f0c85a,#a080e0
      maul Turquoise|crystal|#1a9a9a,#7af0e0,#0f5a6a
      ravager Silk Road|filigree|#a01a3a,#f0c04a,#5a0a2a
      longbow Thousand Nights|stars|#1a0f4a,#ffd85a,#7a5af0
      crescent Sultan|filigree|#1a5a8a,#ffd86a,#e8304a` },
    { id: 'aviary', name: 'Aviary', m: 3.1, pal: ['#2a8ac8', '#f0c03a'], rows: `
      hornet Sparrow|scales|#8a7458,#b8a080,#5a4830
      bulwark Magpie|splat|#f0f0f0,#1f2430,#2a5a8a
      wren Robin|fade|#6a5a48,#d8602a,#f0e8d8
      kestrel Pigeon|scales|#7a828e,#a0a8b4,#5a8a7a
      pulse Finch|fade|#f0d03a,#8a9a3a,#3a3a24
      osprey Barn Owl|spots|#d8b888,#8a6438,#f8f0e0
      goliath Cardinal|scales|#c81f2a,#f04a4a,#3a0a10
      duke Kingfisher|fade|#1a7ad0,#3ae0d0,#f08a3a
      heron Flamingo|scales|#f07a9a,#ffb8c8,#a83a5a
      longbow Bald Eagle|scales|#4a3020,#f8f4e8,#f0b82a
      ravager Firebird|flames|#8a0f1f,#ff6a1f,#ffe06a
      odachi Peacock|scales|#0f5a9a,#1fe0a0,#4a1a8a` },
    { id: 'sunset', name: 'Sunset Drive', m: 3.8, pal: ['#ff5a9a', '#5a3af0'], rows: `
      sprite Cassette|stripes|#3a3444,#e07a5a,#e8d0a0
      hornet Palm Street|leaves|#2a5a6a,#f08ab0,#f8c88a
      sentinel Roller Rink|confetti|#4a3a7a,#f0c04a,#4ad0d0
      bulwark Boombox|grid|#26242e,#f04a8a,#4ac0e0
      wren Neon Palm|leaves|#1f1a4a,#ff5ab0,#4ae8e8
      kestrel Motel|stripes|#f08a9a,#4ac0c0,#f8e8d0
      maul Drive-In|stars|#1a1440,#ff7ac0,#7ae8ff
      pulse Synth|grid|#1f0f4a,#ff4ad0,#4ae0ff
      twins Miami|fade|#ff6ab0,#ffb05a,#4ad8d0
      osprey Chrome Heart|fade|#d8e0f0,#ff8ad0,#5a6af0
      ravager Night Drive|sunset|#1a0a4a,#ff4a9a,#ffc85a
      talon Retrowave|grid|#140a3a,#ff3ad0,#3af0ff` },
    { id: 'jade', name: 'Jade Temple', m: 5.2, pal: ['#1f9a6a', '#e8d8a0'], rows: `
      bulwark Incense|marble|#5a5448,#a89c84,#34302a
      goliath Guardian Lion|plates|#8a7a5a,#b8a880,#1f6a4a
      hornet Bamboo Grove|stripes|#2a6a3a,#7ac05a,#1a4a28
      duke Tea Ceremony|seigaiha|#4a6a4a,#d8e0b8,#8aa878
      wren Lotus|petals|#1f5a4a,#f0a0b8,#f8e0e8
      heron Terracotta|plates|#b05a3a,#d8845a,#7a3a24
      sentinel Cloud Dragon|seigaiha|#1a6a5a,#e8f0e0,#5ab098
      kestrel Red Lacquer|filigree|#a01a1a,#f0c04a,#5a0a0a
      thorn Celadon|marble|#8ac8b0,#d8f0e4,#4a9a80
      maul Imperial Jade|crystal|#0f7a4a,#8af0b8,#0a4a30
      longbow Koi Dragon|scales|#f05a2a,#fff0e0,#1a8a6a
      odachi Jade Emperor|filigree|#1fb07a,#fff0a8,#0a5a40` },
    { id: 'carnival', name: 'Midnight Carnival', m: 7.6, pal: ['#8a1a5a', '#f0c03a'], rows: `
      twins Ticket Stub|stripes|#d8c8a0,#b03a3a,#d8c8a0
      wren Popcorn|stripes|#f8f0e0,#d83a3a,#f8f0e0
      hornet Bumper Car|hazard|#2a4ac0,#f0c83a,#e8e8f0
      sprite Balloon|dots|#3a1a5a,#f04a6a,#4ac0f0
      bulwark Big Top|stripes|#8a1a3a,#f0d070,#8a1a3a
      pulse Hall of Mirrors|crystal|#8a9ac8,#f0f4ff,#4a5a8a
      goliath Ringmaster|filigree|#6a0f1f,#f8d06a,#1a0a10
      kestrel Harlequin|carpet|#1a1a24,#e03a6a,#f0c03a
      sentinel Fortune Teller|stars|#2a0f5a,#f0c85a,#e05af0
      osprey Fireworks|confetti|#0a0a2a,#ff4a7a,#4ae0ff
      ravager Jester|carpet|#5a1a9a,#4af09a,#f0d04a
      fang Grand Finale|confetti|#14081f,#ffc83a,#ff3a8a` },
    { id: 'prism', name: 'Prism', m: 13, pal: ['#8a5aff', '#5affe0'], rows: `
      hornet Frosted|fade|#c8d8e8,#e8f0f8,#a0b8d0
      duke Quartz|crystal|#e8c8d8,#fff0f8,#b890a8
      bulwark Smoked Glass|crystal|#3a3a48,#6a6a80,#22222c
      sprite Citrine|crystal|#e0a82a,#ffe88a,#a06a14
      wren Amethyst|crystal|#7a3ac0,#d0a0ff,#4a1a80
      pulse Aquamarine|crystal|#2ab0c8,#b0fff8,#1a6a8a
      heron Moonstone|galaxy|#c8d0e8,#8a9ac8,#ffffff
      maul Black Opal|galaxy|#14141f,#3ae0a0,#f05ad0
      goliath Alexandrite|fade|#1fa06a,#6a3ad0,#d03a8a
      osprey Refraction|fade|#ff5a5a,#5aff8a,#5a8aff
      ravager Kaleidoscope|carpet|#4a1ad0,#5affe0,#ff5ad0
      needle Diamond Edge|crystal|#e0f8ff,#ffffff,#8ac8ff` },
    { id: 'relic', name: 'Relics', m: 0, pal: ['#5f6b7f', '#ffbf2e', '#20242c'], rows: `
      needle Street Sweep|solid|#9aa4b0,#6a7480,#d04a3a|3|95
      grips Roadwork|hazard|#e8962a,#22242a,#c8c8c8|3|110
      cleaver Night Shift|carbon|#1e2126,#3a4048,#8a94a0|4|180
      grips Slate|camo|#4a5664,#7a8898,#2c343e|4|210
      flutter Cobalt|marble|#1f4fb0,#6fa8ff,#12265a|4|420
      fang Tiger Eye|tiger|#e8a02f,#3a1f0f,#ffd87a|4|560
      grips Crimson Weave|carpet|#a01a2f,#f0d8c0,#2a1418|4|780
      needle Damascus|damascus|#3a424e,#c8d2de,#7a8694|5|1150
      crescent Marble Fade|fade|#ff3f4f,#ffd23f,#2f7fff|5|1900
      grips Arctic Fox|spots|#f4f7fa,#7fb0d8,#ff8a3f|5|2600
      flutter Spectrum|fade|#ff4fa8,#8a4fff,#2fe0ff|5|5200
      talon Midnight Sun|filigree|#15131f,#ffb82f,#ff6a3f|5|12500
      grips Bloodhound|scales|#7a1a1a,#c83a3a,#2a0a0a|3|88
      hatchet Firewood|waves|#8a5a30,#c08a50,#4a2f18|3|130
      odachi Bamboo Cutter|leaves|#3a5a30,#a0c060,#e0e8b0|4|260
      crescent Boneyard|marble|#d8d0c0,#a89880,#5a5040|4|340
      grips Racer|stripes|#1a3a8a,#f0f0f0,#1a3a8a|4|490
      cleaver Carbon Fade|fade|#2a2a30,#8a2aff,#ff2a8a|4|690
      hatchet Northern Lights|fade|#0f3a5a,#2af0a0,#a05af0|5|1400
      grips Dragon Skin|scales|#8a0f1f,#ffb02a,#3a0508|5|3300
      needle Royal Web|topo|#14102a,#f0c84a,#8a4aff|5|4100
      odachi Crimson Dawn|sunset|#3a0510,#ff2a3a,#ffd08a|5|7400
      flutter Black Diamond|crystal|#0f1014,#5a6274,#1f232c|5|9600
      odachi Eternity|galaxy|#05030f,#8a4aff,#ffd85a|5|24000` }
  ];

  D.SETS.sort((a, b) => (a.m || 99) - (b.m || 99));
  const BASE = [70, 100, 140, 200, 280, 420, 560, 900, 1900, 3200, 10500, 52000];
  const RPOS = [0, 0, 0, 1, 1, 1, 2, 2, 3, 3, 4, 5];
  const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  D.hash = hash;
  D.ITEMS = [];
  D.I = {};
  for (const s of D.SETS) {
    s.items = [];
    s.rows.trim().split('\n').forEach((line, k) => {
      const [head, style, cols, rar, price] = line.trim().split('|');
      const sp = head.indexOf(' '), w = head.slice(0, sp), name = head.slice(sp + 1);
      const id = s.id + '-' + k, j = 0.85 + (hash(id + name) % 1000) / 1000 * 0.3;
      let v = price ? Number(price) * 100 : Math.round(BASE[k] * s.m * j);
      if (v > 10000) v = Math.round(v / 100) * 100; else if (v > 1000) v = Math.round(v / 10) * 10;
      const it = { id, set: s.id, w, wn: D.WEAPONS[w][0], cls: D.WEAPONS[w][1], name, style, cols: cols.split(','), r: rar ? Number(rar) : RPOS[k], v: Math.max(5, v) };
      D.ITEMS.push(it); D.I[id] = it; s.items.push(it);
    });
    delete s.rows;
  }
  D.BYVAL = D.ITEMS.slice().sort((a, b) => a.v - b.v);
  const spread = (list, lo, hi, n) => {
    const l = list.filter(i => i.v >= lo * 100 && i.v <= hi * 100).sort((a, b) => a.v - b.v);
    if (l.length <= n) return l;
    const out = [];
    for (let k = 0; k < n; k++) { const x = l[Math.round(k * (l.length - 1) / (n - 1))]; if (!out.includes(x)) out.push(x); }
    return out;
  };
  const cls = (...c) => D.ITEMS.filter(i => c.includes(i.cls));
  const nice = v => { v = Math.max(0.25, v); const e = v < 10 ? 100 : v < 100 ? 10 : v < 1000 ? 1 : 0.1; return Math.round(v * e) / e; };

  D.solve = (items, price, rtp) => {
    const ev = items.map(i => i.v * D.MEAN), target = price * rtp;
    const at = a => { let sw = 0, s = 0; for (const v of ev) { const w = Math.exp(-a * Math.log(v)); sw += w; s += w * v; } return s / sw; };
    let lo = -1, hi = 8;
    if (at(lo) < target || at(hi) > target) return null;
    for (let k = 0; k < 70; k++) { const m = (lo + hi) / 2; if (at(m) > target) lo = m; else hi = m; }
    const w = ev.map(v => Math.exp(-lo * Math.log(v))), sw = w.reduce((a, b) => a + b, 0);
    return D.tickets(w.map(x => x / sw));
  };
  D.HIT = { budget: 0.28, themes: 0.26, classes: 0.25, premium: 0.23 };
  D.solveHit = (items, price, rtp, hit) => {
    const ev = items.map(i => i.v * D.MEAN), win = items.map(i => i.v >= price), lw = ev.map((v, k) => win[k] ? 0 : Math.pow(v, -0.15)), ls = lw.reduce((a, b) => a + b, 0);
    if (!ls || !win.includes(true)) return null;
    const le = lw.reduce((a, w, k) => a + w * ev[k], 0) / ls;
    for (let h = hit; h > 0.08; h -= 0.01) {
      const want = (price * rtp - (1 - h) * le) / h;
      const at = a => { let sw = 0, q = 0; ev.forEach((v, k) => { if (win[k]) { const w = Math.exp(-a * Math.log(v)); sw += w; q += w * v; } }); return q / sw; };
      let lo = 0.6, hi = 4; if (at(lo) < want || at(hi) > want) continue;
      for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (at(m) > want) lo = m; else hi = m; }
      if (lo > 1.75 && h > 0.14) continue;
      const w = ev.map((v, k) => win[k] ? Math.exp(-lo * Math.log(v)) : 0), sw = w.reduce((a, b) => a + b, 0);
      return D.tickets(w.map((x, k) => win[k] ? x / sw * h : lw[k] / ls * (1 - h)));
    }
    return null;
  };
  D.tickets = ps => {
    const t = ps.map(p => Math.max(1, Math.round(p * D.TICKETS)));
    let big = 0; t.forEach((x, i) => { if (x > t[big]) big = i; });
    t[big] += D.TICKETS - t.reduce((a, b) => a + b, 0);
    return t;
  };
  const build = c => {
    c.items = c.items.slice().sort((a, b) => b.v - a.v);
    if (c.odds) {
      const top = D.I[c.hero], rest = c.items.filter(i => i !== top), p = c.odds;
      const w = rest.map(i => 1 / i.v), sw = w.reduce((a, b) => a + b, 0);
      const ps = c.items.map(i => i === top ? p : (1 - p) * (1 / i.v) / sw);
      c.t = D.tickets(ps);
      c.price = Math.round(nice(c.items.reduce((a, i, k) => a + c.t[k] / D.TICKETS * i.v * D.MEAN, 0) / D.RTP / 100) * 100);
    } else {
      c.t = (!c.ev && D.solveHit(c.items, c.price, D.RTP, D.HIT[c.cat])) || D.solve(c.items, c.ev || c.price, c.ev ? 1 : D.RTP);
      if (!c.t) throw new Error('case odds ' + c.id);
    }
    if (!c.hero) c.hero = c.items[0].id;
    return c;
  };
  D.build = build;
  D.caseEV = c => c.items.reduce((a, i, k) => a + c.t[k] / D.TICKETS * i.v * D.MEAN, 0);

  D.CATS = ['budget', 'themes', 'classes', 'premium', 'longshot'];
  const cases = [];
  const add = (cat, id, name, price, col, shape, items, o = {}) => cases.push(build(Object.assign({ cat, id, name, price: Math.round(price * 100), col, shape, items }, o)));
  const guns = D.ITEMS.filter(i => i.r < 5 && i.set !== 'relic'), all = D.ITEMS;

  add('budget', 'pocket', 'Pocket Change', 0.49, ['#7f8da3', '#c8d2e0'], 'crate', spread(guns, 0.08, 40, 14));
  add('budget', 'screws', 'Loose Screws', 1.25, ['#c07a3f', '#f0c08a'], 'crate', spread(guns, 0.2, 110, 15));
  add('budget', 'mixed', 'Mixed Bag', 2.9, ['#3f9b7a', '#9fe6c8'], 'crate', spread(all, 0.5, 280, 16));
  add('budget', 'graveyard', 'Night Bus', 4.9, ['#4a5aa8', '#a8b8ff'], 'crate', spread(all, 0.9, 600, 16));

  for (const s of D.SETS) if (s.m) add('themes', s.id, s.name, nice(s.m * 3.8), [s.pal[0], s.pal[1]], 'hard', s.items, { hero: s.items[11].id, set: s.id });

  add('classes', 'quickdraw', 'Quick Draw', 5.5, ['#d86a3f', '#ffc09a'], 'brief', spread(cls('pistol'), 0.4, 500, 15));
  add('classes', 'spray', 'Spray Control', 4.5, ['#2fb0c8', '#a8f0ff'], 'brief', spread(cls('smg'), 0.3, 400, 14));
  add('classes', 'heavyload', 'Heavy Load', 7.9, ['#8a7a4f', '#e8d8a0'], 'brief', spread(cls('heavy'), 0.4, 600, 14));
  add('classes', 'fullauto', 'Full Auto', 16, ['#c83f3f', '#ffa08f'], 'brief', spread(cls('rifle'), 1, 1500, 16));
  add('classes', 'longrange', 'Long Range', 24, ['#4f7a3f', '#c0e89a'], 'brief', spread(cls('sniper'), 1.5, 2000, 16));
  add('classes', 'handmade', 'Hand in Glove', 120, ['#b0724a', '#f2cfa8'], 'brief', spread(guns, 15, 130, 8).concat(cls('gloves')), { hero: 'relic-9' });

  add('premium', 'overkill', 'Overkill', 35, ['#e0402f', '#ff9a5f'], 'safe', spread(all, 5, 2500, 16));
  add('premium', 'blackout', 'Blackout', 95, ['#3a3f4a', '#aab4c4'], 'safe', spread(all, 14, 6000, 16));
  add('premium', 'coldsteel', 'Cold Steel', 240, ['#5f8fb0', '#e0f2ff'], 'safe', spread(guns, 60, 200, 5).concat(spread(cls('blade'), 150, 13000, 17)), { hero: 'relic-10' });
  add('premium', 'gold', 'Gold Reserve', 420, ['#d8a02a', '#fff0b0'], 'safe', spread(all, 80, 13000, 16));
  add('premium', 'monolith', 'Monolith', 1250, ['#6a3fd0', '#e0b0ff'], 'safe', spread(all, 260, 16000, 16), { hero: 'relic-11' });
  add('premium', 'apex', 'Apex', 3200, ['#b01a3a', '#ffd86a'], 'safe', spread(all, 650, 30000, 16), { hero: 'relic-23' });

  const junk = (lo, hi) => spread(guns, lo, hi, 5);
  const shot = (id, name, hero, odds, col, lo, hi) => add('longshot', id, name, 1, col, 'capsule', [D.I[hero]].concat(junk(lo, hi)), { hero, odds });
  shot('s10', 'Vice 10%', 'neon-10', 0.10, ['#ff3fa8', '#2fd8ff'], 0.9, 5);
  shot('s5a', 'Icicle 5%', 'frostbite-11', 0.05, ['#5fc8f0', '#f0fcff'], 0.9, 5);
  shot('s5b', 'Tiger Eye 5%', 'relic-5', 0.05, ['#e8a02f', '#ffe09a'], 0.9, 5);
  shot('s2', 'Ultraviolet 2%', 'neon-11', 0.02, ['#8a2fff', '#ff6ff0'], 0.9, 5);
  shot('s1', 'Spectrum 1%', 'relic-10', 0.01, ['#ff4fa8', '#8fd8ff'], 0.9, 5);
  shot('s05', 'Midnight Sun 0.5%', 'relic-11', 0.005, ['#ffb82f', '#ff7a4f'], 0.9, 5);

  D.CASES = cases;
  D.C = {};
  cases.forEach(c => D.C[c.id] = c);

  D.FREE = [];
  const free = (id, name, lvl, ev, col, lo, hi) => { const c = build({ id, name, free: true, lvl, ev: Math.round(ev * 100), price: 0, cat: 'free', col, shape: 'capsule', items: spread(all, lo, hi, 10) }); D.FREE.push(c); D.C[id] = c; };
  free('f1', 'Bronze', 1, 3, ['#b0703f', '#f0c09a'], 0.5, 120);
  free('f2', 'Silver', 5, 8, ['#8f9bab', '#f0f4f8'], 1.2, 300);
  free('f3', 'Gold', 10, 22, ['#d8a02a', '#fff0b0'], 3, 900);
  free('f4', 'Platinum', 20, 60, ['#4fb0b8', '#d8fff8'], 9, 2600);
  free('f5', 'Diamond', 35, 180, ['#4f7aff', '#d0e0ff'], 30, 6000);
  free('f6', 'Obsidian', 50, 500, ['#4a3f6b', '#d8c0ff'], 80, 13000);

  D.need = l => Math.round(30 * Math.pow(l, 1.42)) * 100;
  D.lvlReward = l => Math.round((8 + l * 2.5 + (l % 5 === 0 ? l * 4 : 0)) * 100);
  D.DAILY = [2000, 2500, 3500, 5000, 7500, 10000, 25000];
  D.TAP = 1500;
  D.TAP_MS = 20 * 60000;
  D.TAP_FAST = 2 * 60000;
  D.POOR = 300;
  D.START = 15000;

  D.QUESTS = {
    open: { n: [8, 15, 25], rw: [600, 1000, 1500] },
    battle: { n: [1, 2, 3], rw: [800, 1400, 2000] },
    bwin: { n: [1, 2], rw: [1200, 2200] },
    upg: { n: [2, 4], rw: [700, 1200] },
    upgwin: { n: [1, 2], rw: [1000, 1800] },
    contract: { n: [1, 2], rw: [800, 1400] },
    rare: { n: [3, 6], rw: [800, 1500] },
    sell: { n: [10, 20], rw: [500, 900] },
    themes: { n: [3, 5], rw: [900, 1500] },
    neu: { n: [4, 8], rw: [900, 1600] }
  };
  D.ACH = [
    ['open1', 'opened', 1, 300], ['open100', 'opened', 100, 2500], ['open1k', 'opened', 1000, 20000], ['open5k', 'opened', 5000, 80000],
    ['epic', 'bestR', 3, 1000], ['leg', 'bestR', 4, 3000], ['myth', 'bestR', 5, 10000],
    ['x10', 'bestX', 10, 1500], ['x100', 'bestX', 100, 10000],
    ['prime1', 'primes', 1, 1000], ['prime50', 'primes', 50, 12000],
    ['bw1', 'bwins', 1, 1000], ['bw25', 'bwins', 25, 10000], ['bw100', 'bwins', 100, 40000],
    ['up1', 'upwins', 1, 800], ['up50', 'upwins', 50, 15000], ['long', 'uplow', 1, 8000],
    ['ct1', 'contracts', 1, 800], ['ct25', 'contracts', 25, 10000],
    ['col25', 'col', 90, 4000], ['col50', 'col', 180, 20000], ['col100', 'col', 360, 400000],
    ['rich1', 'peak', 100000, 3000], ['rich2', 'peak', 1000000, 25000], ['rich3', 'peak', 10000000, 150000],
    ['str7', 'streakBest', 7, 8000], ['lab1', 'labs', 1, 800], ['lv25', 'level', 25, 15000]
  ];
  D.setReward = s => Math.round((s.m || 12) * 15000);
  D.BOTS = ['Pixel', 'Tango', 'Mochi', 'Vex', 'Juno', 'Rook', 'Biscuit', 'Echo', 'Nimbus', 'Pesto', 'Ziggy', 'Comet', 'Waffle', 'Onyx', 'Pip', 'Sable', 'Fizz', 'Gizmo', 'Koda', 'Maple'];
  D.SHAPES = ['hard', 'crate', 'brief', 'safe', 'capsule'];
  D.LABCOLS = [['#e0402f', '#ff9a5f'], ['#d8a02a', '#fff0b0'], ['#3f9b5a', '#a8f0b8'], ['#1f9ab0', '#8ff0f0'], ['#3f6ae0', '#a8c8ff'], ['#8a4fe0', '#e0b0ff'], ['#e04f9a', '#ffb8d8'], ['#4a515e', '#c8d0dc']];
  D.caseKey = c => c.shape + '-' + c.col.map(x => x.slice(1)).join('-');
  D.AV = ['#ff6a4f', '#ffb02f', '#4fc86f', '#2fb8d8', '#5f7aff', '#b05fff', '#f05fa8', '#8f9bab'];

  if (typeof module !== 'undefined') module.exports = D;
  else root.CC.D = D;
})(typeof window !== 'undefined' ? window : globalThis);
