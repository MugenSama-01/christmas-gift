/**
 * ============================================================================
 * VISUAL NOVEL ENGINE - SCENE 1: SHIBUYA SCRAMBLE CROSSING
 * ============================================================================
 * Implements Scene 1 from Script_as_per_VN with:
 * - High-performance canvas snow particle simulation
 * - Procedural Web Audio API sound synthesis (Whoosh, Shake, Blips)
 * - Dynamic typewriter effect with skip-to-end functionality
 * - Character sprite expression and CSS scale transition controller
 * - Full VN features: Auto-play, Skip, Dialogue Backlog, Save/Load, Choices
 */

// ============================================================================
// 1. SCENE SCRIPT DEFINITION (Exact mapping of Script_as_per_VN scene1)
// ============================================================================
const SCENE_1_SCRIPT = [
  {
    id: 1,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "The scramble crossing is packed with holiday shoppers, couples, and neon lights reflecting off the December snow.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: null,
    gojoVisible: false,
    gojoScale: "normal",
    bg: "assets/backg/bg_shibuya_snow.jpg",
    bgm: "assets/music/crowded_city_sound.mp3",
    sfx: null,
    shake: false,
    flash: false
  },
  {
    id: 2,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "The world is moving in a chaotic, freezing blur until, suddenly, the crowd parts.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: null,
    gojoVisible: false,
    gojoScale: "normal",
    sfx: null,
    shake: false,
    flash: false
  },
  {
    id: 3,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Without warning, a towering figure drops directly into your line of sight, completely blocking out the giant screens of Shibuya.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoEntrance: true,
    gojoScale: "normal",
    sfx: "whoosh",
    shake: true,
    flash: true
  },
  {
    id: 4,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He shifts his black blindfold up just a fraction, locking onto you with one glowing, crystalline blue eye.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "normal",
    sfx: null,
    shake: false,
    flash: false
  },
  {
    id: 5,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Maaaan, your brother drives a hard bargain!",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    sfx: null,
    shake: false,
    flash: false
  },
  {
    id: 6,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "He tracked me down—which is almost impossible, by the way, I’m a very busy guy—and practically begged me to come out here in the freezing cold.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    sfx: null,
    shake: false,
    flash: false
  },
  {
    id: 7,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: 'He said, "Gojo-sensei, my little sister is your biggest fan in the world, you have to take her on a date for Christmas."',
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "zoomed", // Gojo sprite zooms in slightly (CSS scale)
    sfx: null,
    shake: false,
    flash: false
  },
  {
    id: 8,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Honestly? I was going to say no. I had a very important meeting with a limited-edition holiday crepe.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    sfx: null,
    shake: false,
    flash: false
  },
  {
    id: 9,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "But then I thought... it would be pretty cruel to deprive a fan of my impossibly handsome face on Christmas Eve, right?",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    sfx: null,
    shake: false,
    flash: false
  },
  {
    id: 10,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "So! Since your brother went through all that trouble to set this up, we can't let the night go to waste.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal", // Gojo resets to normal scale
    gojoClap: true,
    sfx: null,
    shake: false,
    flash: false
  },
  {
    id: 11,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "You're in charge of the route. What's the plan?",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    sfx: null,
    shake: false,
    flash: false,
    isChoicePoint: true
  }
];

// ============================================================================
// 1B. SCENE 2-1 SCRIPT (Exact mapping of scene2-1(shopping))
// ============================================================================
const SCENE_2_1_SCRIPT = [
  {
    id: 1,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "The moment the words leave your mouth, Gojo’s grin stretches into something positively mischievous.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "normal",
    bg: "assets/backg/bg_shibuya_snow.jpg",
    bgm: "assets/music/crowded_city_sound.mp3",
    boutiqueMode: false
  },
  {
    id: 2,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Oh? We’re diving straight into the battlefield, are we?",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "normal",
    boutiqueMode: false
  },
  {
    id: 3,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Shibuya on Christmas Eve is a warzone, but lucky for you, you’re with the strongest. Let’s go bankrupt the Jujutsu higher-ups. I'm using their corporate card tonight.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    boutiqueMode: false
  },
  {
    id: 4,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He steps smoothly to your side, and the dense sea of pedestrians seems to magically part around you.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    sfx: "infinity",
    boutiqueMode: false
  },
  {
    id: 5,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "In reality, he’s subtly expanded his Infinity just a few inches outward, creating an invisible, pressure-free bubble so you don't get shoved by the frantic holiday shoppers.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    boutiqueMode: false
  },
  {
    id: 6,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "The scene shifts to the brightly lit, chaotic interior of a high-end Shibuya boutique. The air is warm, smelling of expensive perfume and leather.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: null,
    gojoVisible: false,
    fadeTransition: true,
    bg: "assets/backg/shop.jpg",
    bgm: "assets/music/shop_bgm.mp3",
    boutiqueMode: true
  },
  {
    id: 7,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Gojo is an absolute menace in a retail environment.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    teleportFlash: true,
    sfx: "whoosh",
    boutiqueMode: true
  },
  {
    id: 8,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He vanishes from your side for exactly two seconds, only to reappear holding an absurdly fluffy, brightly colored winter coat and a pair of designer sunglasses.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    boutiqueMode: true
  },
  {
    id: 9,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: 'Okay, hear me out. This screams "I\'m important, don\'t talk to me." Or maybe it just screams.',
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    boutiqueMode: true
  },
  {
    id: 10,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Either way, it's very you. Go try it on. I command it as your sensei for the evening.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    boutiqueMode: true,
    isMiniChoicePoint: true,
    miniChoiceConfig: {
      title: "Make Your Choice",
      subtitle: '"I command it as your sensei for the evening."',
      iconLeft: "✨",
      iconRight: "👗",
      options: [
        {
          id: "tag",
          icon: "🏷️",
          title: "Check the price tag",
          desc: '"Wait, this has way too many zeroes!!"',
          targetIndex: 10
        },
        {
          id: "laugh",
          icon: "😂",
          title: "Laugh at the coat",
          desc: '"Are you seriously making me wear this?"',
          targetIndex: 11
        }
      ]
    }
  },
  // Mini-Choice Branch A: Check tag (index 10)
  {
    id: 11,
    speaker: "You",
    speakerType: "narrator",
    text: "Wait, this has way too many zeroes!!",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    boutiqueMode: true,
    nextStepIndex: 12
  },
  // Mini-Choice Branch B: Laugh at coat (index 11)
  {
    id: 12,
    speaker: "You",
    speakerType: "narrator",
    text: "Are you seriously making me wear this?",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    boutiqueMode: true,
    nextStepIndex: 12
  },
  // Convergence point (index 12)
  {
    id: 13,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "His Six Eyes catch your hesitation down to the micro-expression. Before you can even put it back on the rack, he plucks it from your hands with lightning speed.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    boutiqueMode: true
  },
  {
    id: 14,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He leans in close, lowering his voice into a quiet, smooth register that completely commands the room.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    boutiqueMode: true
  },
  {
    id: 15,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Ah, ah, ah. Rule number one of going on a date with Satoru Gojo: you never look at the price tag.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    boutiqueMode: true
  },
  {
    id: 16,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He taps you on the nose playfully before turning to a highly intimidated store clerk.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    sfx: "cash",
    boutiqueMode: true
  },
  {
    id: 17,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "We'll take this. And those boots over there. Actually, just wrap up the whole display.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    boutiqueMode: true
  },
  {
    id: 18,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Within an hour, you step back out into the neon-lit Shibuya night.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    fadeTransition: true,
    bg: "assets/backg/bg_shibuya_snow.jpg",
    bgm: "assets/music/crowded_city_sound.mp3",
    boutiqueMode: false
  },
  {
    id: 19,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Gojo is effortlessly balancing a towering stack of glossy shopping bags on one finger using a tiny application of cursed energy. He looks ridiculously pleased with himself.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    boutiqueMode: false
  },
  {
    id: 20,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Well, that was a decent warm-up!",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    boutiqueMode: false
  },
  {
    id: 21,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Suddenly, he dramatically clutches his stomach.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    boutiqueMode: false
  },
  {
    id: 22,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "But all this spending has severely depleted my blood sugar. If I don't get a Christmas crepe or a parfait in the next ten minutes, I might actually pass out, and you'd have to carry me.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    boutiqueMode: false
  },
  {
    id: 23,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "You wouldn't want that, would you? Come on—let's catch the Yamanote Line over to Akihabara. I know the exact spot.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    boutiqueMode: false,
    
  }
];


// ============================================================================
// 1C. SCENE 2-2 SCRIPT (Exact mapping of scene2-2(butler_cafe))
// ============================================================================
const SCENE_2_2_SCRIPT = [
  {
    id: 1,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Stepping out of the freezing neon chaos of Shibuya into the tucked-away butler cafe feels like walking into another century.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    bg: "assets/backg/butler-cafe.jpg",
    bgm: "assets/music/butler_cafe_bgm.mp3",
    butlerMode: true,
    fadeTransition: true
  },
  {
    id: 2,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Warm amber light spills from crystal chandeliers, reflecting off polished mahogany, plush velvet booths, and delicate porcelain.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true
  },
  {
    id: 3,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Before you can even take off your scarf, Gojo nudges you toward a secluded corner booth.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true
  },
  {
    id: 4,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Go ahead and get comfy. I just need to go negotiate with the manager about the secret Christmas menu.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true
  },
  {
    id: 5,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Don't miss me too much—I’ll be back in two seconds.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true
  },
  {
    id: 6,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Five minutes pass. Just as you're starting to wonder if he wandered off to buy out a bakery, a silver bell chimes.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: null,
    gojoVisible: false,
    sfx: "bell",
    butlerMode: true
  },
  {
    id: 7,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Smooth, unhurried footsteps approach your table. A tall shadow falls over the white tablecloth, followed by the soft clink of fine china.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: null,
    gojoVisible: false,
    butlerMode: true
  },
  {
    id: 8,
    speaker: "???",
    speakerType: "gojo",
    text: "Welcome home, Milady. I do hope the winter air hasn't been too cruel to you this evening.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_butler_smrik1.png",
    gojoVisible: true,
    gojoEntrance: true,
    gojoScale: "normal",
    butlerMode: true
  },
  {
    id: 9,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "You look up—and your brain completely short-circuits.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_butler_smrik1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true
  },
  {
    id: 10,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Standing beside the table is Satoru Gojo in a razor-sharp black tailcoat, crisp white waistcoat, silver cravat, and pristine white gloves.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_butler_smrik1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true
  },
  {
    id: 11,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "His blindfold is gone, replaced by dark round sunglasses perched just low enough for his glowing blue eyes to peek over the rims.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_butler_grin1.png",
    gojoVisible: true,
    gojoBounce: true,
    gojoScale: "normal",
    butlerMode: true
  },
  {
    id: 12,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "What? No applause?",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_butler_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true
  },
  {
    id: 13,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Do you have any idea how much I had to bribe the head butler to let me borrow this? Actually, I didn't even have to bribe him. I just looked at him and he realized I was going to wear it better anyway.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_butler_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true
  },
  {
    id: 14,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He pours steaming Earl Grey from an absurdly high angle without spilling a single drop, then slides a massive three-tier dessert tower and Christmas parfait between you.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_butler_smrik1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    butlerMode: true
  },
  {
    id: 15,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He leans down, resting his elbows on the table until his face is dangerously close to yours. His voice drops an octave, making the rest of the room fade out.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_butler_smrik1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    butlerMode: true
  },
  {
    id: 16,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Now, as your dedicated butler for the next forty-five minutes, my job is to anticipate your every whim.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_butler_smrik1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    butlerMode: true
  },
  {
    id: 17,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "And right now, my eyes are telling me your heart rate just jumped about twenty beats per minute. Is it the tailcoat? It’s definitely the tailcoat.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_butler_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true
  },
  {
    id: 18,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Before you can stammer out a defense, he scoops up a perfect bite of strawberry shortcake with a silver fork and holds it out to you.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_butler_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true
  },
  {
    id: 19,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: 'Say "ahh," Milady. Don\'t make me look bad in front of the other staff—I have a five-star rating to maintain here.',
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_butler_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true,
    isMiniChoicePoint: true,
    miniChoiceConfig: {
      title: "The Silver Fork Dilemma",
      subtitle: "\"Say 'ahh', Milady...\"",
      iconLeft: "🍰",
      iconRight: "🍴",
      options: [
        {
          id: "bite",
          icon: "🍓",
          title: "Take the bite",
          desc: '(Flustered) "Y-you\'re ridiculous..."',
          targetIndex: 19
        },
        {
          id: "steal",
          icon: "🍴",
          title: "Glare and steal the fork",
          desc: "\"You're definitely getting a one-star review.\"",
          targetIndex: 20
        }
      ]
    }
  },
  // Mini-Choice Branch A: Take the bite (index 19)
  {
    id: 20,
    speaker: "You",
    speakerType: "narrator",
    text: "(You take the bite, blushing furiously) Y-you're ridiculous...",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_butler_smrik1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true,
    nextStepIndex: 21
  },
  // Mini-Choice Branch B: Glare and steal the fork (index 20)
  {
    id: 21,
    speaker: "You",
    speakerType: "narrator",
    text: "(You snatch the silver fork right out of his hand) You're definitely getting a one-star review.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_butler_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true,
    nextStepIndex: 21
  },
  // Convergence point (index 21)
  {
    id: 22,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "For the next half hour, the cafe becomes your own private comedy routine.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_butler_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true,
    fadeTransition: true
  },
  {
    id: 23,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Gojo refuses to stay standing, sliding right into the booth beside you to \"quality-test\" half the dessert tower himself while aggressively defending the last macaron—and still calling you Milady every time you glare at him.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_butler_smrik1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: true
  },
  {
    id: 24,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "After leaving a tip large enough to cover the cafe's rent for a month, you both step back out into the crisp Shibuya night, Gojo back in his dark winter coat.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    bg: "assets/backg/bg_shibuya_snow.jpg",
    bgm: "assets/music/crowded_city_sound.mp3",
    butlerMode: false,
    fadeTransition: true
  },
  {
    id: 25,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Okay, I’ll admit it—I look phenomenal in a suit, and that parfait was top-tier.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: false
  },
  {
    id: 26,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "But sitting still and acting all polite is starting to make me itchy. I’ve got way too much sugar in my system right now.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: false
  },
  {
    id: 27,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He leans in with a wide, mischievous grin, jerking a thumb toward the glowing station entrance down the block.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: false
  },
  {
    id: 28,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Come on. Let’s hop on the train and head over to Akihabara. There’s a massive arcade over there, and I’m in the mood to completely destroy every claw machine on the first floor until you have too many plushies to carry. What do you say?",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    butlerMode: false,
    
  }
];

// ============================================================================
// 1D. SCENE 3 SCRIPT (Exact mapping of scene3(train))
// ============================================================================
const SCENE_3_SCRIPT = [
  {
    id: 1,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "The moment you swipe through the ticket gates and step onto the platform, the Christmas Eve rush hits in full force.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    bg: "assets/backg/train_interior3.png",
    bgm: "assets/music/bgm_train_ambiance.mp3",
    sfx: "doors_close",
    trainMode: true,
    fadeTransition: true
  },
  {
    id: 2,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "When the silver doors hiss open, the car is packed shoulder-to-shoulder.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    shake: true,
    trainLurch: true,
    sfx: "doors_open",
    trainMode: true
  },
  {
    id: 3,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Before you can brace for the squeeze, Gojo guides you smoothly into the corner by the glass doors, planting one hand casually against the frame above your head.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    trainMode: true
  },
  {
    id: 4,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Even as the train lurches forward, not a single person bumps into you. The surrounding passengers unconsciously drift a few inches away, repelled by the faint, invisible hum of his Infinity.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    sfx: "infinity",
    trainMode: true
  },
  {
    id: 5,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "You know, I can literally compress space and drop us right in front of the arcade in half a second. Zero effort. No crowds.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    trainMode: true
  },
  {
    id: 6,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "And yet, here I am, riding the train like a totally normal guy.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    trainMode: true
  },
  {
    id: 7,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "You should feel honored. I’m suffering through public transit purely for the aesthetic of your Christmas date.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    trainMode: true
  },
  {
    id: 8,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "As the train picks up speed, the dark window beside you turns into a mirror, reflecting the fluorescent lights and the two of you standing impossibly close.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    trainMode: true
  },
  {
    id: 9,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Outside, the glittering Tokyo skyline blurs into streaks of gold, red, and icy blue.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    trainMode: true
  },
  {
    id: 10,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "For a brief beat, the relentless teasing fades. Gojo’s gaze shifts to your reflection in the glass, his usual cocky smirk softening into something quieter—like he’s actually enjoying the slow, ordinary pace of getting from point A to point B.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    trainMode: true
  },
  {
    id: 11,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Then, the speakers chime with the approaching stop: Akihabara.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    sfx: "chime",
    trainMode: true
  },
  {
    id: 12,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Instantly, the spell snaps, and his grin shoots right back to maximum wattage.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    trainMode: true
  },
  {
    id: 13,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Alright, showtime. Brace yourself—we’re entering the neon jungle.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    trainMode: true
  },
  {
    id: 14,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Stepping out of Akihabara Station feels like walking straight into a video game.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    bg: "assets/backg/bg_akiba_arcade.png",
    bgm: "assets/music/soft_gaming.mp3",
    sfx: "doors_open",
    fadeTransition: true,
    trainMode: false,
    akibaMode: true
  },
  {
    id: 15,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Towering skyscrapers are plastered with glowing anime billboards and flashing LED tickers. Snowflakes drift through the electric haze, catching the pinks, cyans, and golds of Electric Town.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaMode: true
  },
  {
    id: 16,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Gojo walks a half-step ahead, stopping dead in front of a massive, six-story red-and-white arcade vibrating with clinking coins and synth music.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaMode: true
  },
  {
    id: 17,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He turns back to you, stretching his arms wide like he’s presenting a kingdom.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    gojoBounce: true,
    akibaMode: true
  },
  {
    id: 18,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Welcome to the battlefield!",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    gojoClap: true,
    akibaMode: true
  },
  {
    id: 19,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "First floor is claw machines, upper floors are rhythm games and air hockey. Pick your poison—because tonight, I’m officially making it my mission to empty out their entire inventory before midnight.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaMode: true,
    
  }
];

// ============================================================================
// 1E. SCENE 4 SCRIPT (Exact mapping of scene4(arcade))
// ============================================================================
const SCENE_4_SCRIPT = [
  // --- PART 1: FIRST FLOOR UFO CATCHERS ---
  {
    id: 1,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "The moment the automatic doors slide open, a wall of flashing neon, thumping synth beats, and button-mashing washes over you.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    bg: "assets/backg/arcade_clow.png",
    bgm: "assets/music/soft_gaming.mp3",
    arcadeClawMode: true,
    fadeTransition: true
  },
  {
    id: 2,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Gojo marches straight to the change machine, feeds in a crisp ten-thousand-yen bill, and catches the avalanche of 100-yen coins in a plastic cup.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    sfx: "coins",
    arcadeClawMode: true
  },
  {
    id: 3,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Alright, target acquired.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    arcadeClawMode: true
  },
  {
    id: 4,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He points toward a massive UFO catcher filled with oversized, grumpy-looking white cats wearing tiny Santa hats.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    arcadeClawMode: true
  },
  {
    id: 5,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "That one. It’s got your name written all over it. Watch a master at work.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "normal",
    arcadeClawMode: true
  },
  {
    id: 6,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He leans casually on the joystick and lets his Six Eyes do the heavy lifting—reading the exact tension of the metal prongs, the friction of the fabric, and the center of gravity down to the millimeter.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "normal",
    arcadeClawMode: true
  },
  {
    id: 7,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Whirrr. Clunk.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "normal",
    sfx: "claw_win",
    arcadeClawMode: true
  },
  {
    id: 8,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "The claw hooks cleanly under the cat’s Santa hat and drops it straight down the prize chute on the very first try.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    gojoBounce: true,
    arcadeClawMode: true
  },
  {
    id: 9,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Boom. Too easy. Honestly, it’s almost insulting.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    arcadeClawMode: true
  },
  {
    id: 10,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Within ten minutes, a nervous arcade attendant is watching in absolute horror as Gojo cleans out three different machines without missing a single grab. You can barely see over the tower of plushies in your arms.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    arcadeClawMode: true
  },
  {
    id: 11,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Okay, okay, I’ll let them keep the rest of their stock—it’s Christmas, after all.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    arcadeClawMode: true
  },
  {
    id: 12,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Come on, let's head upstairs. I need to see if you're actually any good at air hockey, or if I’m going to have to go easy on you.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    arcadeClawMode: true
  },

  // --- PART 2: THIRD FLOOR AIR HOCKEY ---
  {
    id: 13,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Up on the third floor, the neon shifts to deep blues and purples. Gojo claims an air hockey table and spins a striker expertly between his fingers.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    bg: "assets/backg/arcade_air_hockey.png",
    airHockeyMode: true,
    fadeTransition: true
  },
  {
    id: 14,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Here’s the deal. I won’t use Limitless. I’ll even play left-handed.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    airHockeyMode: true
  },
  {
    id: 15,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "If you manage to score three points on me, I’ll admit you’re better than me at something. Which, for the record, has never happened in human history.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    airHockeyMode: true
  },
  {
    id: 16,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "The puck drops, and the game immediately turns into absolute chaos. Gojo trash-talks relentlessly, banking the puck off the walls at absurd angles while effortlessly blocking everything you send his way.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    shake: true,
    airHockeyMode: true
  },
  {
    id: 17,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Whoa, careful! Almost lost your fingers there—oh, nice save! Wait, are you actually trying right now?",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    airHockeyMode: true,
    isMiniChoicePoint: true,
    miniChoiceConfig: {
      title: "Air Hockey Match Point!",
      subtitle: '"Wait, are you actually trying right now?"',
      iconLeft: "🏒",
      iconRight: "⚡",
      options: [
        {
          id: "middle",
          icon: "💥",
          title: "Aim straight down the middle",
          desc: "Put full force into a lightning-fast drive!",
          targetIndex: 17
        },
        {
          id: "ricochet",
          icon: "🎯",
          title: "Bank a wild ricochet shot",
          desc: "Bounce the puck off the corner wall at an impossible angle!",
          targetIndex: 18
        }
      ]
    }
  },
  // Mini-Choice Branch A: Middle drive (index 17)
  {
    id: 18,
    speaker: "You",
    speakerType: "narrator",
    text: "(You plant your feet and slam the striker straight down the middle with everything you have!)",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    airHockeyMode: true,
    nextStepIndex: 19
  },
  // Mini-Choice Branch B: Ricochet shot (index 18)
  {
    id: 19,
    speaker: "You",
    speakerType: "narrator",
    text: "(You fake left and slice a savage ricochet right off the side rail!)",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    airHockeyMode: true,
    nextStepIndex: 19
  },
  // Goal and Buzzer (index 19)
  {
    id: 20,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "BZZZZT! Your shot catches him completely off guard and slams straight into his goal.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "normal",
    shake: true,
    sfx: "buzzer",
    airHockeyMode: true
  },
  {
    id: 21,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Gojo freezes, staring down at the slot where the puck vanished. Slowly, he looks back up at you in theatrical betrayal.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "normal",
    airHockeyMode: true
  },
  {
    id: 22,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Wait a second. Did you just—no, the table’s slanted. That was definitely a glitch in the air vents.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    airHockeyMode: true
  },
  {
    id: 23,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Despite the whining, his grin is wider and more genuine than it’s been all night. He doesn't look like the untouchable, strongest sorcerer right now—just a guy having the time of his life.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    airHockeyMode: true
  },

  // --- PART 3: OUTSIDE IN MIDNIGHT SNOW ---
  {
    id: 24,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "By the time the final buzzer sounds—with him narrowly winning by a single point and shamelessly rubbing it in—the clock is creeping closer to midnight.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    bg: "assets/backg/bg_akiba_arcade.png",
    bgm: "assets/music/bg_snow_soft.mp3",
    akibaMidnightMode: true,
    fadeTransition: true
  },
  {
    id: 25,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "You step back outside, Gojo effortlessly balancing half the mountain of plushies in one arm. The snow is falling thicker now, blanketing Akihabara in a quiet, sparkling hush.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaMidnightMode: true
  },
  {
    id: 26,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He stops under the warm glow of a streetlight, the playful chaos settling into something softer. His bright blue eyes reflect the holiday lights.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    akibaMidnightMode: true
  },
  {
    id: 27,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "You know... your brother really wasn't kidding.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    akibaMidnightMode: true
  },
  {
    id: 28,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "You're actually a lot of fun to hang out with.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    akibaMidnightMode: true,
    
  }
];

// ============================================================================
// 1F. SCENE 5 SCRIPT (Exact mapping of scene5(cake).txt)
// ============================================================================
const SCENE_5_SCRIPT = [
  {
    id: 1,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Suddenly, Gojo lets out a dramatic gasp, freezing mid-step as a warm, rich scent drifts down the snowy side street.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    bg: "assets/backg/bg_akiba_arcade.png",
    akibaMidnightMode: true,
    fadeTransition: true
  },
  {
    id: 2,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Do you smell that? That is Grade-A, freshly glazed dark chocolate.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaMidnightMode: true
  },
  {
    id: 3,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "It would literally be a crime against Christmas Eve if we didn't get cake before midnight.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaMidnightMode: true
  },
  {
    id: 4,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Before you can protest, he steers you into a quiet, golden cafe tucked off the main neon strip. Condensation fogs the tall windows, framing the falling snow outside.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    bg: "assets/backg/bg_midnight_cafe.png",
    bgm: "assets/music/bgm_acoustic_xmas.mp3",
    sfx: "bell",
    midnightCafeMode: true,
    fadeTransition: true
  },
  {
    id: 5,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Gojo claims a corner booth and carefully props the grumpy white cat plushie right up against the glass like a VIP guest.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    midnightCafeMode: true
  },
  {
    id: 6,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Five minutes later, the centerpiece arrives: a glossy Christmas chocolate cake dusted with powdered sugar, topped with a bright strawberry and a tiny plaque reading Merry Christmas.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    prop: "assets/backg/cake_prop.png",
    midnightCafeMode: true
  },
  {
    id: 7,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Now this is what I call a proper holiday tradition. Forget fancy parfaits—nothing beats midnight chocolate cake.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    prop: "assets/backg/cake_prop.png",
    midnightCafeMode: true
  },
  {
    id: 8,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He slices off a generous piece and slides the plate right between you.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    prop: null,
    midnightCafeMode: true
  },
  {
    id: 9,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "And before you ask—yes, we’re sharing. Not because I can’t afford two, obviously, but because if you eat a whole one by yourself, your brother will come after me for giving you a sugar coma. I’m just being a responsible adult here.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    midnightCafeMode: true
  },
  {
    id: 10,
    speaker: "Narrator",
    speakerType: "narrator",
    text: 'The "responsible adult" act lasts approximately ten seconds. The moment you take your first bite, he leans across the table and shamelessly steals a forkful from your side.',
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    midnightCafeMode: true
  },
  {
    id: 11,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Mmm. Oh, that’s dangerous. Ten out of ten. You’ve got good taste, I’ll give you that.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    midnightCafeMode: true
  },
  {
    id: 12,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He pauses, tilting his head with a slow, wickedly amused smirk.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    midnightCafeMode: true
  },
  {
    id: 13,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Hold still. You’ve got a little—no, other side.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    midnightCafeMode: true
  },
  {
    id: 14,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Without waiting for you to reach for a napkin, he leans in, his Infinity completely switched off. He gently swipes a tiny smudge of frosting from the corner of your lip with his thumb—then pops it into his own mouth with a shameless grin.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    midnightCafeMode: true
  },
  {
    id: 15,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Relax, I was just saving good chocolate from going to waste.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_peek1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    midnightCafeMode: true
  },
  {
    id: 16,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "As you finish the last few bites, the frantic energy of the night melts away. The clock above the counter ticks two minutes shy of midnight.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_soft_smile1.png",
    gojoVisible: true,
    gojoScale: "normal",
    midnightCafeMode: true,
    fadeTransition: true
  },
  {
    id: 17,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Gojo folds his sunglasses neatly on the table and rests his chin in his palm. Without the dark lenses, his bright blue eyes look surprisingly warm in the amber light.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_soft_smile1.png",
    gojoVisible: true,
    gojoScale: "normal",
    midnightCafeMode: true
  },
  {
    id: 18,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "You know... I spend most of my life being treated like a weapon, or a problem, or a miracle.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_soft_smile1.png",
    gojoVisible: true,
    gojoScale: "normal",
    midnightCafeMode: true
  },
  {
    id: 19,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Nobody ever just… hangs out with me. Eats chocolate cake at midnight. Beats me at air hockey—well, almost beats me.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_soft_smile1.png",
    gojoVisible: true,
    gojoScale: "normal",
    midnightCafeMode: true
  },
  {
    id: 20,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He smiles—not his usual cocky smirk, but something smaller, softer, and completely real.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_soft_smile1.png",
    gojoVisible: true,
    gojoScale: "normal",
    midnightCafeMode: true
  },
  {
    id: 21,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "So, thanks. Seriously. This was the best Christmas Eve I’ve had in a long time.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_soft_smile1.png",
    gojoVisible: true,
    gojoScale: "normal",
    midnightCafeMode: true,
    
  }
];

// ============================================================================
// 1G. SCENE 6 SCRIPT (The Finale - Christmas Tree in Akihabara)
// ============================================================================
const SCENE_6_SCRIPT = [
  {
    id: 1,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "You step out of the warm cafe and walk down to the heart of Akihabara's main street.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    bg: "assets/backg/bg_akiba_tree.jpg",
    bgm: "assets/music/bgm_snow_soft.mp3",
    akibaTreeMode: true
  },
  {
    id: 2,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "A massive, towering Christmas tree rises against the neon skyline, draped in thousands of golden fairy lights and crimson ribbons. Around you, the holiday bustle has softened into a quiet midnight hush.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaTreeMode: true
  },
  {
    id: 3,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Gojo stops right beneath the glowing branches, hiding one hand behind his back with a theatrical flourish.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaTreeMode: true
  },
  {
    id: 4,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Alright, moment of truth.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaTreeMode: true
  },
  {
    id: 5,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    textDynamic: (engine) => {
      const pathText = (engine && engine.chosenRoute === 'butler') ? "five-star butler service" : "high-end boutiques";
      return `After a night of ${pathText} and a historic claw-machine heist, you're probably expecting a diamond necklace or the deed to a private island, right?`;
    },
    text: "After a night of high-end boutiques and a historic claw-machine heist, you're probably expecting a diamond necklace or the deed to a private island, right?",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaTreeMode: true
  },
  {
    id: 6,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "His sunglasses are already tucked away, letting you see the pure, unfiltered mischief dancing in his bright blue eyes.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_soft_smile1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    akibaTreeMode: true
  },
  {
    id: 7,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Well, sorry to disappoint. Your brother was very specific about this part.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_soft_smile1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    akibaTreeMode: true
  },
  {
    id: 8,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "With a dramatic snap of his wrist, he holds out the grand finale—not a velvet jewelry box, but a crinkled, brightly colored bag of authentic Japanese chips, complete with a tiny, slightly crooked red ribbon stuck to the front.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_soft_smile1.png",
    gojoVisible: true,
    gojoScale: "zoomed",
    prop: "assets/backg/prop_chips.png",
    sfx: "sparkle",
    akibaTreeMode: true
  },
  {
    id: 9,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He presses it into your hands, right on top of the mountain of arcade plushies, and tilts his head with a wicked smirk.",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    prop: "assets/backg/prop_chips.png",
    akibaTreeMode: true
  },
  {
    id: 10,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Isn't this what you told your brother you wanted for Christmas?",
    protagonistSprite: "assets/chars/sis/suprised1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    prop: "assets/backg/prop_chips.png",
    akibaTreeMode: true
  },
  {
    id: 11,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "For a heartbeat, the sheer absurdity of the strongest sorcerer alive presenting a bag of chips like a royal treasure hangs in the freezing air. Then, catching your stunned look, Gojo completely loses it.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    prop: null,
    akibaTreeMode: true
  },
  {
    id: 12,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He throws his head back and laughs—a bright, carefree laugh that echoes down the snowy street.",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaTreeMode: true
  },
  {
    id: 13,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Oh, man, your face right now is priceless!",
    protagonistSprite: "assets/chars/sis/lhough1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_grin1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaTreeMode: true
  },
  {
    id: 14,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Hey, don't look at me like that. A promise is a promise. Plus, I did all the heavy lifting tonight—your brother owes me big time.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: "assets/chars/gojo/gojo_tease1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaTreeMode: true
  },
  {
    id: 15,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He slides his hands into his coat pockets, the playful grin softening one last time into a warm, genuine smile as the midnight snow drifts between you.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_soft_smile1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaTreeMode: true
  },
  {
    id: 16,
    speaker: "Satoru Gojo",
    speakerType: "gojo",
    text: "Merry Christmas. Enjoy the chips. And try not to miss me too much.",
    protagonistSprite: "assets/chars/sis/blush1.png",
    protagonistBlush: true,
    gojoSprite: "assets/chars/gojo/gojo_soft_smile1.png",
    gojoVisible: true,
    gojoScale: "normal",
    akibaTreeMode: true
  },
  {
    id: 17,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "He gives you a casual two-finger salute, turns on his heel, and strolls lazily into the glowing lights of Akihabara.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: null,
    gojoVisible: false,
    gojoScale: "normal",
    sfx: "wind",
    akibaTreeMode: true
  },
  {
    id: 18,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "You blink once as a gust of winter wind sweeps past the tree—and when you look back, the street ahead is completely empty.",
    protagonistSprite: "assets/chars/sis/normal1.png",
    protagonistBlush: false,
    gojoSprite: null,
    gojoVisible: false,
    gojoScale: "normal",
    akibaTreeMode: true
  },
  {
    id: 19,
    speaker: "Narrator",
    speakerType: "narrator",
    text: "Only the faint crunch of snow, the towering Christmas tree glittering overhead, and the bag of Japanese chips in your arms remain.",
    protagonistSprite: "assets/chars/sis/smile1.png",
    protagonistBlush: false,
    gojoSprite: null,
    gojoVisible: false,
    gojoScale: "normal",
    akibaTreeMode: true
  }
];

const SCENE_METADATA = {
  scene1: {
    badge: "SCENE 1",
    title: "Shibuya Scramble Crossing"
  },
  scene2_1: {
    badge: "SCENE 2-1",
    title: "Boutique Shopping Spree"
  },
  scene2_2: {
    badge: "SCENE 2-2",
    title: "Victorian Butler Cafe"
  },
  scene3: {
    badge: "SCENE 3",
    title: "Yamanote Line to Akihabara"
  },
  scene4: {
    badge: "SCENE 4",
    title: "Akihabara Game Center"
  },
  scene5: {
    badge: "SCENE 5",
    title: "Midnight Chocolate Cake"
  },
  scene6: {
    badge: "SCENE 6 - FINALE",
    title: "The Akihabara Christmas Tree"
  }
};

// Epilogue branch text when player makes their route decision
const ROUTE_EPILOGUES = {
  branch_shopping: {
    title: "Destination: Shopping Spree!",
    avatar: "assets/chars/gojo/gojo_grin1.png",
    quote: '"Oh? We’re diving straight into the battlefield, are we? Shibuya on Christmas Eve is a warzone, but lucky for you, you’re with the strongest. Let’s go bankrupt the Jujutsu higher-ups—I\'m using their corporate card tonight!"'
  },
  branch_butler: {
    title: "Destination: Butler Cafe!",
    avatar: "assets/chars/gojo/gojo_tease1.png",
    quote: '"A Butler Cafe?! Haha, seriously?! You want other guys serving you tea and calling you \'Milady\' when you have the strongest sorcerer right here? ...Fine, fine! But only if I get to critique their tea-pouring technique!"'
  }
};

// ============================================================================
// 2. PROCEDURAL WEB AUDIO SYNTHESIZER
// ============================================================================
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.bgmAudio = null;
    this.currentBgmSrc = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    if (this.bgmAudio && this.bgmAudio.paused && !this.muted && this.currentBgmSrc) {
      this.bgmAudio.play().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.bgmAudio) {
      this.bgmAudio.muted = this.muted;
    }
    return !this.muted;
  }

  // Play background music track (loops continuously)
  playBGM(src, volume = 0.45) {
    if (this.currentBgmSrc === src && this.bgmAudio && !this.bgmAudio.paused) {
      return;
    }
    this.stopBGM(false);
    this.currentBgmSrc = src;
    try {
      this.bgmAudio = new Audio(src);
      this.bgmAudio.loop = true;
      this.bgmAudio.volume = volume;
      this.bgmAudio.muted = this.muted;
      const playPromise = this.bgmAudio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Playback blocked until first user interaction; handled on click
        });
      }
    } catch (e) {
      console.warn('Audio BGM playback error:', e);
    }
  }

  // Stop background music track
  stopBGM(fade = true) {
    if (!this.bgmAudio) return;
    const audio = this.bgmAudio;
    this.bgmAudio = null;
    this.currentBgmSrc = null;
    if (fade && audio.volume > 0.05) {
      const fadeInterval = setInterval(() => {
        if (audio.volume > 0.08) {
          audio.volume = Math.max(0, audio.volume - 0.08);
        } else {
          clearInterval(fadeInterval);
          audio.pause();
          audio.src = '';
        }
      }, 50);
    } else {
      audio.pause();
      audio.src = '';
    }
  }

  // Synthesized crystalline silver bell chime (Victorian Butler arrival)
  playSilverBell() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const ringTone = (freq, delay, dur) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
      gain.gain.setValueAtTime(0.28, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + delay + dur);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + dur);
    };

    ringTone(2093.00, 0.00, 1.25); // C7
    ringTone(3135.96, 0.04, 1.45); // G7
    ringTone(4186.01, 0.09, 1.05); // C8 shimmer
  }

  // Play audio file SFX
  playAudioSFX(src, volume = 0.6) {
    if (this.muted) return;
    try {
      const sfxAudio = new Audio(src);
      sfxAudio.volume = volume;
      sfxAudio.play().catch(() => {});
    } catch (e) {
      console.warn('Audio SFX playback error:', e);
    }
  }

  // Synthesized rushing wind / whoosh effect (Gojo's sudden teleport drop-in)
  playWhoosh() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const duration = 0.55;
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1; // White noise
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    // Bandpass filter for wind sweep
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(200, this.ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(1800, this.ctx.currentTime + 0.2);
    filter.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + duration);
    filter.Q.value = 2.5;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.65, this.ctx.currentTime + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start();
    noise.stop(this.ctx.currentTime + duration);
  }

  // Deep low-frequency impact rumble for screen shake
  playRumble() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(75, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + 0.45);

    gain.gain.setValueAtTime(0.5, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.45);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.45);
  }

  // Soft subtle typing feedback click
  playTypeBlip() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 750 + Math.random() * 100;

    gain.gain.setValueAtTime(0.025, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.025);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.025);
  }

  // UI Button Click Chime
  playClick() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, this.ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  }

  // Cash register two-tone bell chime
  playCashChime() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const playBell = (freq, delay) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
      gain.gain.setValueAtTime(0.35, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + 0.45);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + 0.45);
    };

    playBell(1568, 0);    // G6 note
    playBell(2093, 0.08); // C7 note ("cha-ching" register chime!)
  }

  // Subtle Infinity cursed energy bubble hum
  playInfinityHum() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(110, this.ctx.currentTime);
    osc2.frequency.setValueAtTime(165, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.01, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.18, this.ctx.currentTime + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1.2);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc2.start();
    osc.stop(this.ctx.currentTime + 1.2);
    osc2.stop(this.ctx.currentTime + 1.2);
  }
}

// ============================================================================
// 3. CANVAS SNOW PARTICLE SIMULATION
// ============================================================================
class SnowEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.maxParticles = 85;
    this.animationFrame = null;
    this.wind = 0;
    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('orientationchange', () => {
      setTimeout(() => this.resize(), 150);
    });

    // Generate initial snowflakes
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles.push(this.createSnowflake(true));
    }

    this.render();
  }

  resize() {
    this.width = this.canvas.parentElement.clientWidth;
    this.height = this.canvas.parentElement.clientHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  createSnowflake(randomY = false) {
    return {
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : -10,
      radius: Math.random() * 2.8 + 0.8,
      speedY: Math.random() * 1.4 + 0.8,
      speedX: Math.random() * 0.8 - 0.4,
      opacity: Math.random() * 0.7 + 0.3,
      swing: Math.random() * Math.PI * 2,
      swingSpeed: Math.random() * 0.02 + 0.01
    };
  }

  render() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.swing += p.swingSpeed;
      p.x += Math.sin(p.swing) * 0.6 + p.speedX;
      p.y += p.speedY;

      // Wrap around edges
      if (p.y > this.height) {
        this.particles[i] = this.createSnowflake(false);
      }
      if (p.x > this.width + 10) p.x = -10;
      if (p.x < -10) p.x = this.width + 10;

      // Draw snowflake with soft radial glow
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(240, 248, 255, ${p.opacity})`;
      this.ctx.shadowBlur = 4;
      this.ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
      this.ctx.fill();
    }

    this.animationFrame = requestAnimationFrame(() => this.render());
  }
}

// ============================================================================
// 4. MAIN VISUAL NOVEL CONTROLLER
// ============================================================================
class VisualNovel {
  constructor() {
    // DOM Elements
    this.container = document.getElementById('vn-container');
    this.bgLayer = document.getElementById('bg-layer');
    this.fxOverlay = document.getElementById('fx-overlay');
    this.snowCanvas = document.getElementById('snow-canvas');

    // Sprites & Portraits
    this.gojoContainer = document.getElementById('gojo-container');
    this.gojoSprite = document.getElementById('gojo-sprite');

    // Dialogue Elements
    this.dialogueArea = document.getElementById('dialogue-area');
    this.speakerBadge = document.getElementById('speaker-badge');
    this.dialogueText = document.getElementById('dialogue-text');
    this.nextIndicator = document.getElementById('next-indicator');

    // Modals & Panels
    this.choiceModal = document.getElementById('choice-modal');
    this.epilogueModal = document.getElementById('epilogue-modal');
    this.epilogueTitle = document.getElementById('epilogue-title');
    this.epilogueAvatar = document.getElementById('epilogue-gojo');
    this.epilogueQuote = document.getElementById('epilogue-quote');
    this.backlogModal = document.getElementById('backlog-modal');
    this.backlogList = document.getElementById('backlog-list');
    this.toast = document.getElementById('toast');
    this.finalPicScreen = document.getElementById('final-pic-screen');

    // Controls
    this.btnAuto = document.getElementById('btn-auto');
    this.btnSkip = document.getElementById('btn-skip');
    this.btnLog = document.getElementById('btn-log');
    this.btnSave = document.getElementById('btn-save');
    this.btnLoad = document.getElementById('btn-load');
    this.btnMute = document.getElementById('btn-mute');
    this.btnFullscreen = document.getElementById('btn-fullscreen');
    this.btnRestart = document.getElementById('btn-restart');
    this.btnFinalRestart = document.getElementById('btn-final-restart');
    this.btnCloseBacklog = document.getElementById('btn-close-backlog');
    this.rotatePrompt = document.getElementById('rotate-prompt');
    this.btnDismissRotate = document.getElementById('btn-dismiss-rotate');

    // Scene & Choice Elements
    this.sceneBadge = document.getElementById('scene-badge');
    this.sceneTitleText = document.getElementById('scene-title-text');
    this.miniChoiceModal = document.getElementById('mini-choice-modal');
    this.choiceTag = document.getElementById('choice-tag');
    this.choiceLaugh = document.getElementById('choice-laugh');
    this.epilogueBadge = document.getElementById('epilogue-badge');
    this.btnEpilogueScene1 = document.getElementById('btn-epilogue-scene1');

    // Engines
    this.sound = new SoundEngine();
    this.snow = new SnowEngine(this.snowCanvas);

    // Prop Elements
    this.propContainer = document.getElementById('prop-container');
    this.propImage = document.getElementById('prop-image');

    // Dynamic Mini-Choice Elements
    this.miniChoiceList = document.getElementById('mini-choice-list');
    this.miniChoiceTitle = document.getElementById('mini-choice-title');
    this.miniChoiceSubtitle = document.getElementById('mini-choice-subtitle');
    this.miniChoiceIconLeft = document.getElementById('mini-choice-icon-left');
    this.miniChoiceIconRight = document.getElementById('mini-choice-icon-right');

    // Multi-Scene State System
    this.btnEpilogueNext = document.getElementById('btn-epilogue-next');
    this.currentSceneKey = 'scene1';
    this.chosenRoute = 'shopping';
    this.scenes = {
      scene1: SCENE_1_SCRIPT,
      scene2_1: SCENE_2_1_SCRIPT,
      scene2_2: SCENE_2_2_SCRIPT,
      scene3: SCENE_3_SCRIPT,
      scene4: SCENE_4_SCRIPT,
      scene5: SCENE_5_SCRIPT,
      scene6: SCENE_6_SCRIPT
    };
    this.script = this.scenes.scene1;
    this.currentIndex = 0;
    this.isTyping = false;
    this.typewriterTimer = null;
    this.currentFullText = "";
    this.displayedChars = 0;
    this.autoPlay = false;
    this.autoPlayTimer = null;
    this.skipMode = false;
    this.dialogueHistory = [];
    this.isModalOpen = false;

    // Preload image assets
    this.preloadAssets();

    // Bind event listeners
    this.bindEvents();

    // Start Scene 1
    this.displayStep(0);
  }

  // Preload character PNGs to prevent pop-in delay
  preloadAssets() {
    const imagesToPreload = [
      'assets/backg/bg_shibuya_snow.jpg',
      'assets/backg/shop.jpg',
      'assets/backg/butler-cafe.jpg',
      'assets/backg/train_interior3.png',
      'assets/backg/bg_akiba_arcade.png',
      'assets/backg/arcade_clow.png',
      'assets/backg/arcade_air_hockey.png',
      'assets/backg/bg_midnight_cafe.png',
      'assets/backg/cake_prop.png',
      'assets/backg/bg_akiba_tree.jpg',
      'assets/backg/prop_chips.png',
      'assets/backg/final_pic.png',
      'assets/chars/gojo/gojo_peek1.png',
      'assets/chars/gojo/gojo_tease1.png',
      'assets/chars/gojo/gojo_grin1.png',
      'assets/chars/gojo/gojo_butler_grin1.png',
      'assets/chars/gojo/gojo_butler_smrik1.png',
      'assets/chars/gojo/gojo_soft_smile1.png'
    ];
    imagesToPreload.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }

  // Attach all user interactions
  bindEvents() {
    // Dialogue Area Click: skips typewriter or advances step
    this.dialogueArea.addEventListener('click', (e) => {
      // Don't advance if a modal is open
      if (this.isModalOpen) return;
      this.sound.init(); // Initialize audio context on first click
      this.handleAdvance();
    });

    // Keyboard navigation: SPACE/ENTER advances, ESC closes modals
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        if (!this.isModalOpen) {
          e.preventDefault();
          this.sound.init();
          this.handleAdvance();
        } else if (!this.epilogueModal.classList.contains('hidden') && this.btnEpilogueNext && !this.btnEpilogueNext.classList.contains('hidden')) {
          e.preventDefault();
          this.btnEpilogueNext.click();
        }
      } else if (e.code === 'Escape') {
        if (!this.backlogModal.classList.contains('hidden')) {
          this.closeBacklog();
        }
      }
    });

    // Top control buttons
    this.btnAuto.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleAutoPlay();
    });

    this.btnSkip.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleSkipMode();
    });

    this.btnLog.addEventListener('click', (e) => {
      e.stopPropagation();
      this.openBacklog();
    });

    this.btnCloseBacklog.addEventListener('click', (e) => {
      e.stopPropagation();
      this.closeBacklog();
    });

    this.btnSave.addEventListener('click', (e) => {
      e.stopPropagation();
      this.saveState();
    });

    this.btnLoad.addEventListener('click', (e) => {
      e.stopPropagation();
      this.loadState();
    });

    this.btnMute.addEventListener('click', (e) => {
      e.stopPropagation();
      const soundOn = this.sound.toggleMute();
      this.btnMute.textContent = soundOn ? "Sound: ON" : "Sound: MUTED";
      this.btnMute.classList.toggle('active', !soundOn);
    });

    if (this.btnFullscreen) {
      this.btnFullscreen.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleFullscreen();
      });
      document.addEventListener('fullscreenchange', () => this.updateFullscreenBtn());
      document.addEventListener('webkitfullscreenchange', () => this.updateFullscreenBtn());
    }

    if (this.btnDismissRotate && this.rotatePrompt) {
      this.btnDismissRotate.addEventListener('click', (e) => {
        e.stopPropagation();
        this.rotatePrompt.classList.add('dismissed');
      });
    }

    this.btnRestart.addEventListener('click', (e) => {
      e.stopPropagation();
      this.restartScene();
    });

    if (this.btnFinalRestart) {
      this.btnFinalRestart.addEventListener('click', (e) => {
        e.stopPropagation();
        this.sound.playClick();
        this.chosenRoute = 'shopping';
        this.dialogueHistory = [];
        if (this.backlogList) this.backlogList.innerHTML = '';
        this.skipMode = false;
        this.autoPlay = false;
        if (this.btnSkip) this.btnSkip.classList.remove('active');
        if (this.btnAuto) {
          this.btnAuto.textContent = "Auto: OFF";
          this.btnAuto.classList.remove('active');
        }
        this.loadScene('scene1', 0);
      });
    }

    // Route Choice Buttons
    const choiceShopping = document.getElementById('choice-shopping') || document.querySelector('[data-route="branch_shopping"]');
    if (choiceShopping) {
      choiceShopping.addEventListener('click', () => {
        this.sound.playClick();
        this.selectRoute('branch_shopping');
      });
    }

    const choiceButler = document.getElementById('choice-butler') || document.querySelector('[data-route="branch_butler"]');
    if (choiceButler) {
      choiceButler.addEventListener('click', () => {
        this.sound.playClick();
        this.selectRoute('branch_butler');
      });
    }

    // Mini-Choice Buttons (Scene 2-1 Boutique)
    if (this.choiceTag) {
      this.choiceTag.addEventListener('click', () => {
        this.sound.playClick();
        this.selectMiniChoice('tag');
      });
    }

    if (this.choiceLaugh) {
      this.choiceLaugh.addEventListener('click', () => {
        this.sound.playClick();
        this.selectMiniChoice('laugh');
      });
    }

    // Epilogue Replay, Scene 1 Return & Log Buttons
    document.getElementById('btn-epilogue-replay').addEventListener('click', () => {
      this.sound.playClick();
      this.epilogueModal.classList.add('hidden');
      this.isModalOpen = false;
      this.restartScene();
    });

    if (this.btnEpilogueScene1) {
      this.btnEpilogueScene1.addEventListener('click', () => {
        this.sound.playClick();
        this.epilogueModal.classList.add('hidden');
        this.isModalOpen = false;
        this.loadScene('scene1');
      });
    }

    document.getElementById('btn-epilogue-backlog').addEventListener('click', () => {
      this.sound.playClick();
      this.openBacklog();
    });

    if (this.btnEpilogueNext) {
      this.btnEpilogueNext.addEventListener('click', () => {
        this.sound.playClick();
        this.epilogueModal.classList.add('hidden');
        this.isModalOpen = false;

        let targetScene = 'scene3';
        let toastMsg = 'Boarding the Yamanote Line...';
        if (this.currentSceneKey === 'scene3') {
          targetScene = 'scene4';
          toastMsg = 'Entering the Akihabara Arcade!';
        } else if (this.currentSceneKey === 'scene4') {
          if (this.chosenRoute === 'butler') {
            targetScene = 'scene6';
            toastMsg = 'Heading to the Akihabara Christmas Tree...';
          } else {
            targetScene = 'scene5';
            toastMsg = 'Heading to the Midnight Cafe...';
          }
        } else if (this.currentSceneKey === 'scene5') {
          targetScene = 'scene6';
          toastMsg = 'Heading to the Akihabara Christmas Tree...';
        }

        this.showToast(toastMsg);
        this.fxOverlay.classList.add('fade-black');
        setTimeout(() => {
          this.loadScene(targetScene, 0);
          setTimeout(() => {
            this.fxOverlay.classList.remove('fade-black');
          }, 250);
        }, 500);
      });
    }
  }

  // Scene Switcher (Scene 1 <-> Scene 2-1)
  loadScene(sceneKey, startIndex = 0) {
    if (!this.scenes[sceneKey]) return;
    this.currentSceneKey = sceneKey;
    if (sceneKey === 'scene2_1') this.chosenRoute = 'shopping';
    if (sceneKey === 'scene2_2') this.chosenRoute = 'butler';
    this.script = this.scenes[sceneKey];

    // Update Top Title Bar
    const meta = SCENE_METADATA[sceneKey] || { badge: "SCENE", title: "Visual Novel" };
    if (this.sceneBadge) this.sceneBadge.textContent = meta.badge;
    if (this.sceneTitleText) this.sceneTitleText.textContent = meta.title;

    // Reset modals, prop & final screen
    if (this.choiceModal) this.choiceModal.classList.add('hidden');
    if (this.miniChoiceModal) this.miniChoiceModal.classList.add('hidden');
    if (this.epilogueModal) this.epilogueModal.classList.add('hidden');
    if (this.propContainer) this.propContainer.classList.add('hidden');
    if (this.finalPicScreen) this.finalPicScreen.classList.add('hidden');
    this.container.classList.remove('final-pic-mode');
    this.isModalOpen = false;

    this.displayStep(startIndex);
  }

  // Handle player advance action
  handleAdvance() {
    if (this.isTyping) {
      // If typing in progress, immediately finish the current line
      this.finishTypewriter();
    } else {
      const currentStep = this.script[this.currentIndex];
      // Branch jump via nextStepIndex
      if (currentStep && currentStep.nextStepIndex !== undefined) {
        this.displayStep(currentStep.nextStepIndex);
      } else if (this.currentIndex < this.script.length - 1) {
        this.displayStep(this.currentIndex + 1);
      } else {
        // Last step of the scene - seamless auto-transitions between scenes!
        if (currentStep && currentStep.isChoicePoint) {
          this.showChoiceModal();
        } else if (this.currentSceneKey === 'scene2_1' || this.currentSceneKey === 'scene2_2') {
          this.fxOverlay.classList.add('fade-black');
          setTimeout(() => {
            this.loadScene('scene3', 0);
            setTimeout(() => this.fxOverlay.classList.remove('fade-black'), 250);
          }, 500);
        } else if (this.currentSceneKey === 'scene3') {
          this.fxOverlay.classList.add('fade-black');
          setTimeout(() => {
            this.loadScene('scene4', 0);
            setTimeout(() => this.fxOverlay.classList.remove('fade-black'), 250);
          }, 500);
        } else if (this.currentSceneKey === 'scene4') {
          const nextScene = (this.chosenRoute === 'butler') ? 'scene6' : 'scene5';
          this.fxOverlay.classList.add('fade-black');
          setTimeout(() => {
            this.loadScene(nextScene, 0);
            setTimeout(() => this.fxOverlay.classList.remove('fade-black'), 250);
          }, 500);
        } else if (this.currentSceneKey === 'scene5') {
          this.fxOverlay.classList.add('fade-black');
          setTimeout(() => {
            this.loadScene('scene6', 0);
            setTimeout(() => this.fxOverlay.classList.remove('fade-black'), 250);
          }, 500);
        } else if (this.currentSceneKey === 'scene6') {
          this.showFinalPic();
        } else if (currentStep && currentStep.isSceneEnd) {
          this.showSceneEndModal();
        }
      }
    }
  }

  // Display a specific script step
  displayStep(index) {
    if (index < 0 || index >= this.script.length) return;
    this.currentIndex = index;
    const step = this.script[index];

    // Clear any active auto-play timer
    if (this.autoPlayTimer) {
      clearTimeout(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }

    // 0. Update Environment Atmosphere Mode & Background Image
    const isBoutique = !!step.boutiqueMode;
    const isButler = !!step.butlerMode;
    const isTrain = !!step.trainMode;
    const isAkiba = !!step.akibaMode;
    const isArcadeClaw = !!step.arcadeClawMode;
    const isAirHockey = !!step.airHockeyMode;
    const isAkibaMidnight = !!step.akibaMidnightMode;
    const isMidnightCafe = !!step.midnightCafeMode;
    const isAkibaTree = !!step.akibaTreeMode;

    this.container.classList.toggle('boutique-mode', isBoutique);
    this.container.classList.toggle('butler-mode', isButler);
    this.container.classList.toggle('train-mode', isTrain);
    this.container.classList.toggle('akiba-mode', isAkiba);
    this.container.classList.toggle('arcade-claw-mode', isArcadeClaw);
    this.container.classList.toggle('air-hockey-mode', isAirHockey);
    this.container.classList.toggle('akiba-midnight-mode', isAkibaMidnight);
    this.container.classList.toggle('midnight-cafe-mode', isMidnightCafe);
    this.container.classList.toggle('akiba-tree-mode', isAkibaTree);

    if (step.bg) {
      this.bgLayer.style.backgroundImage = `url('${step.bg}')`;
    } else if (isBoutique) {
      this.bgLayer.style.backgroundImage = `url('assets/backg/shop.jpg')`;
    } else if (isButler) {
      this.bgLayer.style.backgroundImage = `url('assets/backg/butler-cafe.jpg')`;
    } else if (isTrain) {
      this.bgLayer.style.backgroundImage = `url('assets/backg/train_interior3.png')`;
    } else if (isArcadeClaw) {
      this.bgLayer.style.backgroundImage = `url('assets/backg/arcade_clow.png')`;
    } else if (isAirHockey) {
      this.bgLayer.style.backgroundImage = `url('assets/backg/arcade_air_hockey.png')`;
    } else if (isMidnightCafe) {
      this.bgLayer.style.backgroundImage = `url('assets/backg/bg_midnight_cafe.png')`;
    } else if (isAkibaTree) {
      this.bgLayer.style.backgroundImage = `url('assets/backg/bg_akiba_tree.jpg')`;
    } else if (isAkiba || isAkibaMidnight) {
      this.bgLayer.style.backgroundImage = `url('assets/backg/bg_akiba_arcade.png')`;
    } else {
      this.bgLayer.style.backgroundImage = `url('assets/backg/bg_shibuya_snow.jpg')`;
    }

    // Center Stage Prop Item (Chocolate Cake, etc.)
    if (this.propContainer && this.propImage) {
      if (step.prop) {
        this.propImage.src = step.prop;
        this.propContainer.classList.remove('hidden');
      } else {
        this.propContainer.classList.add('hidden');
      }
    }

    // Train Lurch camera animation
    if (step.trainLurch) {
      this.container.classList.remove('train-lurch');
      void this.container.offsetWidth;
      this.container.classList.add('train-lurch');
      setTimeout(() => {
        this.container.classList.remove('train-lurch');
      }, 650);
    }

    // Background Music Track Control
    if (step.bgm) {
      this.sound.playBGM(step.bgm);
    } else if (step.stopBGM) {
      this.sound.stopBGM();
    }

    // Screen Fade Transition (Boutique entrance/exit)
    if (step.fadeTransition) {
      this.fxOverlay.classList.add('fade-black');
      setTimeout(() => {
        this.fxOverlay.classList.remove('fade-black');
      }, 550);
    }

    // 1. Update Speaker Badge & Styling
    this.speakerBadge.textContent = step.speaker;
    this.speakerBadge.className = 'speaker-badge';
    if (step.speakerType === 'gojo') {
      this.speakerBadge.classList.add('gojo-badge');
    } else {
      this.speakerBadge.classList.add('narrator-badge');
    }

    // 2. Update Protagonist Portrait Expression & Blush (if element exists)
    if (this.protagonistPortrait && step.protagonistSprite) {
      this.protagonistPortrait.src = step.protagonistSprite;
    }
    if (this.protagonistBox) {
      const frame = this.protagonistBox.querySelector('.protagonist-frame');
      if (frame) {
        frame.classList.toggle('blushing', !!step.protagonistBlush);
      }
    }

    // 3. Update Gojo Satoru Sprite, Scale, Entrance & Teleport
    if (step.gojoVisible && step.gojoSprite) {
      this.gojoContainer.classList.remove('hidden');
      const isButlerSprite = step.gojoSprite.includes('butler');
      this.gojoContainer.classList.toggle('raised-sprite', !isButlerSprite);

      // Gojo teleport vanish & flash back in (Scene 2-1 retail shopping)
      if (step.teleportFlash) {
        this.gojoContainer.classList.add('teleport-out');
        setTimeout(() => {
          this.gojoContainer.classList.remove('teleport-out');
          this.gojoSprite.src = step.gojoSprite;
          this.gojoContainer.classList.add('teleport-in');
          setTimeout(() => {
            this.gojoContainer.classList.remove('teleport-in');
          }, 450);
        }, 500);
      } else {
        this.gojoSprite.src = step.gojoSprite;
      }

      // Handle Gojo sudden drop-in entrance animation (Scene 1)
      if (step.gojoEntrance) {
        this.gojoContainer.classList.add('entering');
        setTimeout(() => {
          this.gojoContainer.classList.remove('entering');
        }, 600);
      }

      // Handle Gojo sprite zoom / normal scale
      this.gojoContainer.classList.remove('zoomed', 'normal-scale');
      if (step.gojoScale === 'zoomed') {
        this.gojoContainer.classList.add('zoomed');
      } else {
        this.gojoContainer.classList.add('normal-scale');
      }

      // Handle Gojo clap animation
      if (step.gojoClap) {
        this.gojoContainer.classList.add('clapping');
        setTimeout(() => {
          this.gojoContainer.classList.remove('clapping');
        }, 450);
      }

      // Handle Gojo butler bounce greeting
      if (step.gojoBounce) {
        this.gojoContainer.classList.add('butler-bounce');
        setTimeout(() => {
          this.gojoContainer.classList.remove('butler-bounce');
        }, 450);
      }
    } else {
      this.gojoContainer.classList.add('hidden');
      this.gojoContainer.classList.remove('zoomed', 'normal-scale');
    }

    // 4. Trigger Audio SFX
    if (step.sfx === 'whoosh') {
      this.sound.playWhoosh();
    } else if (step.sfx === 'cash') {
      this.sound.playCashChime();
    } else if (step.sfx === 'infinity') {
      this.sound.playInfinityHum();
    } else if (step.sfx === 'bell') {
      this.sound.playSilverBell();
    } else if (step.sfx === 'doors_open' || step.sfx === 'train_doors_open') {
      this.sound.playAudioSFX('assets/music/train_doors_opening.mp3', 0.7);
    } else if (step.sfx === 'doors_close' || step.sfx === 'train_doors_close') {
      this.sound.playAudioSFX('assets/music/train_door_closing.mp3', 0.7);
    } else if (step.sfx === 'chime' || step.sfx === 'station_chime') {
      this.sound.playAudioSFX('assets/music/station_chime.mp3', 0.75);
    } else if (step.sfx === 'coins' || step.sfx === 'sfx_coins') {
      this.sound.playAudioSFX('assets/music/sfx_coins.mp3', 0.8);
    } else if (step.sfx === 'claw_win' || step.sfx === 'sfx_claw_win') {
      this.sound.playAudioSFX('assets/music/sfx_claw_win.mp3', 0.85);
    } else if (step.sfx === 'buzzer' || step.sfx === 'sfx_buzzer') {
      this.sound.playAudioSFX('assets/music/sfx_buzzer.mp3', 0.9);
    } else if (step.sfx === 'sparkle' || step.sfx === 'sfx_sparkle') {
      this.sound.playAudioSFX('assets/music/sfx_sparkle.mp3', 0.85);
    } else if (step.sfx === 'wind' || step.sfx === 'sfx_wind') {
      this.sound.playAudioSFX('assets/music/sfx_wind.mp3', 0.85);
    }

    // 5. Trigger Screen Shake & Flash FX
    if (step.shake) {
      this.triggerScreenShake();
      this.sound.playRumble();
    }
    if (step.flash) {
      this.triggerFlash();
    }

    // 6. Resolve Dynamic Dialogue Text & Record in Backlog
    let resolvedText = step.text;
    if (typeof step.textDynamic === 'function') {
      resolvedText = step.textDynamic(this);
    } else if (typeof step.text === 'function') {
      resolvedText = step.text(this);
    }
    this.recordBacklog(step.speaker, resolvedText, step.speakerType);

    // 7. Start Typewriter text animation
    this.startTypewriter(resolvedText);
  }

  // Typewriter engine with animated text rendering
  startTypewriter(text) {
    if (this.typewriterTimer) {
      clearInterval(this.typewriterTimer);
    }

    this.isTyping = true;
    this.currentFullText = text;
    this.displayedChars = 0;
    this.dialogueText.innerHTML = '<span class="cursor"></span>';
    this.nextIndicator.classList.remove('visible');

    const typeSpeed = this.skipMode ? 5 : 24;

    this.typewriterTimer = setInterval(() => {
      this.displayedChars++;
      const currentSlice = this.currentFullText.slice(0, this.displayedChars);
      this.dialogueText.innerHTML = currentSlice + '<span class="cursor"></span>';

      // Subtle sound effect blip every 3 characters
      if (this.displayedChars % 3 === 0 && !this.skipMode) {
        this.sound.playTypeBlip();
      }

      if (this.displayedChars >= this.currentFullText.length) {
        this.finishTypewriter();
      }
    }, typeSpeed);
  }

  // Finish typing immediately
  finishTypewriter() {
    if (this.typewriterTimer) {
      clearInterval(this.typewriterTimer);
      this.typewriterTimer = null;
    }
    this.isTyping = false;
    this.dialogueText.textContent = this.currentFullText;
    this.nextIndicator.classList.add('visible');

    const step = this.script[this.currentIndex];

    // Check if this step is a route choice point (Scene 1)
    if (step.isChoicePoint) {
      setTimeout(() => this.showChoiceModal(), 450);
      return;
    }

    // Check if this step is a mini choice point (Scene 2-1 or Scene 2-2)
    if (step.isMiniChoicePoint) {
      setTimeout(() => this.showMiniChoiceModal(step.miniChoiceConfig), 400);
      return;
    }

    // Check if this step is the scene conclusion (Scene 6 Finale)
    if (step.isSceneEnd) {
      setTimeout(() => this.showSceneEndModal(), 1200);
      return;
    }

    // Auto-advance if Auto-Play or Skip is on
    if (this.skipMode) {
      setTimeout(() => this.handleAdvance(), 100);
    } else if (this.autoPlay) {
      const waitTime = Math.max(1600, this.currentFullText.length * 45);
      this.autoPlayTimer = setTimeout(() => {
        if (this.autoPlay && !this.isTyping) {
          this.handleAdvance();
        }
      }, waitTime);
    }
  }

  // Screen shake animation
  triggerScreenShake() {
    this.container.classList.remove('screen-shake');
    void this.container.offsetWidth; // Force CSS reflow
    this.container.classList.add('screen-shake');
    setTimeout(() => {
      this.container.classList.remove('screen-shake');
    }, 450);
  }

  // Camera flash effect
  triggerFlash() {
    this.fxOverlay.classList.remove('flash');
    void this.fxOverlay.offsetWidth;
    this.fxOverlay.classList.add('flash');
    setTimeout(() => {
      this.fxOverlay.classList.remove('flash');
    }, 350);
  }

  // Route Decision Modal at Climax (Scene 1)
  showChoiceModal() {
    this.isModalOpen = true;
    this.choiceModal.classList.remove('hidden');
  }

  // Dynamic Mini Choice Modal (Scene 2-1 Boutique & Scene 2-2 Butler Cafe)
  showMiniChoiceModal(config) {
    this.isModalOpen = true;
    if (!this.miniChoiceModal) return;

    if (config) {
      if (this.miniChoiceTitle && config.title) this.miniChoiceTitle.textContent = config.title;
      if (this.miniChoiceSubtitle && config.subtitle) this.miniChoiceSubtitle.textContent = config.subtitle;
      if (this.miniChoiceIconLeft && config.iconLeft) this.miniChoiceIconLeft.textContent = config.iconLeft;
      if (this.miniChoiceIconRight && config.iconRight) this.miniChoiceIconRight.textContent = config.iconRight;

      if (this.miniChoiceList && Array.isArray(config.options)) {
        this.miniChoiceList.innerHTML = '';
        config.options.forEach(opt => {
          const btn = document.createElement('button');
          btn.className = 'choice-card';
          btn.dataset.targetIndex = opt.targetIndex;
          btn.innerHTML = `
            <div class="choice-icon">${opt.icon || '✨'}</div>
            <div class="choice-info">
              <h3>${opt.title}</h3>
              <p>${opt.desc}</p>
            </div>
          `;
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.sound.playClick();
            this.miniChoiceModal.classList.add('hidden');
            this.isModalOpen = false;
            this.displayStep(opt.targetIndex);
          });
          this.miniChoiceList.appendChild(btn);
        });
      }
    }

    this.miniChoiceModal.classList.remove('hidden');
  }

  selectMiniChoice(choiceKey) {
    if (this.miniChoiceModal) {
      this.miniChoiceModal.classList.add('hidden');
    }
    this.isModalOpen = false;

    if (choiceKey === 'tag') {
      // Branch A: Check the price tag (Index 10)
      this.displayStep(10);
    } else {
      // Branch B: Laugh at the coat (Index 11)
      this.displayStep(11);
    }
  }

  // Scene Conclusion Modal (Scene 2-1, Scene 2-2, and Scene 3)
  showSceneEndModal() {
    this.isModalOpen = true;
    if (this.currentSceneKey === 'scene2_1') {
      if (this.epilogueBadge) {
        this.epilogueBadge.textContent = "SCENE 2-1 COMPLETED";
      }
      this.epilogueTitle.textContent = "Off to the Yamanote Line!";
      this.epilogueAvatar.src = "assets/chars/gojo/gojo_grin1.png";
      this.epilogueQuote.textContent = '"Laden with arms full of shopping bags, Gojo grabs your hand and rushes toward the Yamanote Line ticket gates. Next stop: Akihabara!"';
      if (this.btnEpilogueNext) {
        this.btnEpilogueNext.textContent = "Board Train (Scene 3) →";
        this.btnEpilogueNext.classList.remove('hidden');
      }
      this.epilogueModal.classList.remove('hidden');
      return;
    }

    if (this.currentSceneKey === 'scene2_2') {
      if (this.epilogueBadge) {
        this.epilogueBadge.textContent = "SCENE 2-2 COMPLETED";
      }
      this.epilogueTitle.textContent = "Off to the Akihabara Arcade!";
      this.epilogueAvatar.src = "assets/chars/gojo/gojo_grin1.png";
      this.epilogueQuote.textContent = '"With bellies full of royal Earl Grey and shortcake, Gojo slips his dark glasses back into his pocket and leads you to the train. Next stop: Akihabara!"';
      if (this.btnEpilogueNext) {
        this.btnEpilogueNext.textContent = "Board Train (Scene 3) →";
        this.btnEpilogueNext.classList.remove('hidden');
      }
      this.epilogueModal.classList.remove('hidden');
      return;
    }

    if (this.currentSceneKey === 'scene3') {
      if (this.epilogueBadge) {
        this.epilogueBadge.textContent = "SCENE 3 COMPLETED";
      }
      this.epilogueTitle.textContent = "Welcome to Electric Town!";
      this.epilogueAvatar.src = "assets/chars/gojo/gojo_grin1.png";
      this.epilogueQuote.textContent = '"First floor is claw machines, upper floors are rhythm games and air hockey. Pick your poison—because tonight, I’m officially making it my mission to empty out their entire inventory before midnight!"';
      if (this.btnEpilogueNext) {
        this.btnEpilogueNext.textContent = "Enter Arcade (Scene 4) →";
        this.btnEpilogueNext.classList.remove('hidden');
      }
      this.epilogueModal.classList.remove('hidden');
      return;
    }

    if (this.currentSceneKey === 'scene4') {
      if (this.epilogueBadge) {
        this.epilogueBadge.textContent = "SCENE 4 COMPLETED";
      }
      this.epilogueTitle.textContent = "Midnight in Electric Town!";
      this.epilogueAvatar.src = "assets/chars/gojo/gojo_grin1.png";
      this.epilogueQuote.textContent = '"You know... your brother really wasn\'t kidding. You\'re actually a lot of fun to hang out with." — Suddenly, a warm, rich scent drifts down the snowy side street...';
      if (this.btnEpilogueNext) {
        this.btnEpilogueNext.textContent = "Get Midnight Cake (Scene 5) →";
        this.btnEpilogueNext.classList.remove('hidden');
      }
      this.epilogueModal.classList.remove('hidden');
      return;
    }

    if (this.currentSceneKey === 'scene5') {
      if (this.epilogueBadge) {
        this.epilogueBadge.textContent = "SCENE 5 COMPLETED — MIDNIGHT FINALE";
      }
      this.epilogueTitle.textContent = "The Sweetest Christmas Eve";
      this.epilogueAvatar.src = "assets/chars/gojo/gojo_soft_smile1.png";
      this.epilogueQuote.textContent = '"So, thanks. Seriously. This was the best Christmas Eve I\'ve had in a long time." — The clock above the counter strikes 12:00 AM. Merry Christmas!';
      if (this.btnEpilogueNext) {
        this.btnEpilogueNext.textContent = "Walk to Akihabara Tree (Scene 6) →";
        this.btnEpilogueNext.classList.remove('hidden');
      }
      this.epilogueModal.classList.remove('hidden');
      return;
    }

    if (this.currentSceneKey === 'scene6') {
      this.showFinalPic();
      return;
    }
  }

  // Display only final_pic.png on the screen with nothing else
  showFinalPic() {
    this.isModalOpen = true;
    this.autoPlay = false;
    this.skipMode = false;
    if (this.autoPlayTimer) {
      clearTimeout(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
    if (this.btnAuto) {
      this.btnAuto.textContent = "Auto: OFF";
      this.btnAuto.classList.remove('active');
    }
    if (this.btnSkip) {
      this.btnSkip.classList.remove('active');
    }

    if (this.choiceModal) this.choiceModal.classList.add('hidden');
    if (this.miniChoiceModal) this.miniChoiceModal.classList.add('hidden');
    if (this.epilogueModal) this.epilogueModal.classList.add('hidden');
    if (this.backlogModal) this.backlogModal.classList.add('hidden');
    if (this.toast) this.toast.classList.add('hidden');

    if (this.finalPicScreen) {
      this.finalPicScreen.classList.remove('hidden');
      setTimeout(() => {
        this.container.classList.add('final-pic-mode');
      }, 800);
    } else {
      this.container.classList.add('final-pic-mode');
    }
  }

  selectRoute(routeKey) {
    this.choiceModal.classList.add('hidden');
    this.chosenRoute = (routeKey === 'branch_butler') ? 'butler' : 'shopping';

    if (routeKey === 'branch_shopping') {
      this.showToast('Starting Scene 2-1: Shibuya Shopping Spree!');
      this.fxOverlay.classList.add('fade-black');
      setTimeout(() => {
        this.loadScene('scene2_1', 0);
        setTimeout(() => {
          this.fxOverlay.classList.remove('fade-black');
        }, 250);
      }, 500);
      return;
    }

    if (routeKey === 'branch_butler') {
      this.showToast('Starting Scene 2-2: Victorian Butler Cafe!');
      this.fxOverlay.classList.add('fade-black');
      setTimeout(() => {
        this.loadScene('scene2_2', 0);
        setTimeout(() => {
          this.fxOverlay.classList.remove('fade-black');
        }, 250);
      }, 500);
      return;
    }

    const epilogueData = ROUTE_EPILOGUES[routeKey];
    if (!epilogueData) return;

    this.epilogueTitle.textContent = epilogueData.title;
    this.epilogueAvatar.src = epilogueData.avatar;
    this.epilogueQuote.textContent = epilogueData.quote;
    if (this.epilogueBadge) {
      this.epilogueBadge.textContent = "SCENE 1 COMPLETED";
    }

    // Show completion modal
    this.epilogueModal.classList.remove('hidden');
    this.isModalOpen = true;

    // Add final response to backlog
    this.recordBacklog("Satoru Gojo", epilogueData.quote.replace(/"/g, ''), "gojo");
  }

  // Dialogue Backlog Logger
  recordBacklog(speaker, text, speakerType) {
    this.dialogueHistory.push({ speaker, text, speakerType });

    const item = document.createElement('div');
    item.className = `backlog-item ${speakerType}`;
    item.innerHTML = `
      <div class="backlog-speaker">${speaker}</div>
      <div class="backlog-text">${text}</div>
    `;
    this.backlogList.appendChild(item);
  }

  openBacklog() {
    this.isModalOpen = true;
    this.backlogModal.classList.remove('hidden');
    // Scroll to bottom
    this.backlogList.scrollTop = this.backlogList.scrollHeight;
  }

  closeBacklog() {
    this.backlogModal.classList.add('hidden');
    // Only clear isModalOpen if choice modal is not open
    if (this.choiceModal.classList.contains('hidden') && 
        (!this.miniChoiceModal || this.miniChoiceModal.classList.contains('hidden')) && 
        this.epilogueModal.classList.contains('hidden')) {
      this.isModalOpen = false;
    }
  }

  // Auto-Play Mode
  toggleAutoPlay() {
    this.autoPlay = !this.autoPlay;
    this.btnAuto.textContent = this.autoPlay ? "Auto: ON" : "Auto: OFF";
    this.btnAuto.classList.toggle('active', this.autoPlay);

    if (this.autoPlay && !this.isTyping) {
      this.handleAdvance();
    }
  }

  // Fast-Forward Skip Mode
  toggleSkipMode() {
    this.skipMode = !this.skipMode;
    this.btnSkip.classList.toggle('active', this.skipMode);
    if (this.skipMode) {
      if (this.isTyping) {
        this.finishTypewriter();
      } else {
        this.handleAdvance();
      }
    }
  }

  // Save / Load via LocalStorage
  saveState() {
    const saveData = {
      scene: this.currentSceneKey,
      index: this.currentIndex,
      route: this.chosenRoute,
      timestamp: new Date().toISOString()
    };
    try {
      localStorage.setItem('shibuya_vn_save', JSON.stringify(saveData));
      this.showToast('Scene state saved to browser!');
    } catch (e) {
      this.showToast('Could not save state.');
    }
  }

  loadState() {
    try {
      const raw = localStorage.getItem('shibuya_vn_save');
      if (raw) {
        const data = JSON.parse(raw);
        if (data.route) this.chosenRoute = data.route;
        if (data.scene && data.scene !== this.currentSceneKey) {
          this.loadScene(data.scene, data.index || 0);
        } else {
          this.displayStep(data.index || 0);
        }
        this.showToast('Loaded saved scene state!');
      } else {
        this.showToast('No saved state found.');
      }
    } catch (e) {
      this.showToast('Error loading saved state.');
    }
  }

  showToast(message) {
    this.toast.textContent = message;
    this.toast.classList.remove('hidden');
    setTimeout(() => {
      this.toast.classList.add('hidden');
    }, 2000);
  }

  // Fullscreen & Orientation Lock for Mobile Landscape
  toggleFullscreen() {
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      const docEl = document.documentElement;
      if (docEl.requestFullscreen) {
        docEl.requestFullscreen().catch(() => {});
      } else if (docEl.webkitRequestFullscreen) {
        docEl.webkitRequestFullscreen();
      }

      // Lock to landscape if supported by mobile browser
      if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock('landscape').catch(() => {});
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    }
  }

  updateFullscreenBtn() {
    const isFull = !!(document.fullscreenElement || document.webkitFullscreenElement);
    if (this.btnFullscreen) {
      this.btnFullscreen.textContent = isFull ? "🗗 Exit" : "⛶ Full";
      this.btnFullscreen.classList.toggle('active', isFull);
    }
  }

  // Restart Active Scene
  restartScene() {
    if (this.choiceModal) this.choiceModal.classList.add('hidden');
    if (this.miniChoiceModal) this.miniChoiceModal.classList.add('hidden');
    if (this.epilogueModal) this.epilogueModal.classList.add('hidden');
    this.isModalOpen = false;
    this.skipMode = false;
    this.btnSkip.classList.remove('active');
    this.loadScene(this.currentSceneKey, 0);
  }
}

// Initialize Visual Novel once DOM is fully parsed
window.addEventListener('DOMContentLoaded', () => {
  window.vnGame = new VisualNovel();
});
