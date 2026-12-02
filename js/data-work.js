/* THINGS I'VE MADE. Edit text or add a project by copying one block.
   cover: thumbnail photo   coverPos: which part stays visible when cropped (optional)
   video: an .mp4 in videos/    embed: a YouTube/Vimeo embed link (use instead of video)
   gallery: list of page images (magazine/deck) shown as a swipeable strip
   link: a button to a deck/magazine (leave url empty to hide it) */

const PROJECTS = [
  {
    "id": "everywhere",
    "title": "Everywhere",
    "category": "Music Video",
    "type": "Academic Project",
    "cover": "images/everywhere.jpg",
    "coverPos": "50% 100%",
    "video": "videos/everywhere.mp4",
    "embed": "",
    "link": {
      "label": "",
      "url": ""
    },
    "contribution": [
      "Direction",
      "Visual Direction",
      "Shot Planning"
    ],
    "about": [
      "A visual interpretation of Fleetwood Mac’s <em>Everywhere</em>, exploring the relationship between music, imagery and storytelling.",
      "The story follows a woman deeply in love with her husband, wanting to be wherever he is. Following his death in an accident, she struggles with grief and eventually dies by suicide.",
      "The film explores love, loss and emotional attachment through a cinematic visual treatment."
    ],
    "note": "Presented with sensitivity. The film does not romanticise or glorify suicide. If this theme affects you, please reach out to someone you trust or a local helpline."
  },
  {
    "id": "strings",
    "title": "All Strings Attached",
    "category": "Short Film",
    "type": "Academic Project",
    "cover": "images/strings.jpg",
    "video": "videos/strings.mp4",
    "embed": "",
    "link": {
      "label": "",
      "url": ""
    },
    "contribution": [
      "Concept Development",
      "Scriptwriting"
    ],
    "about": [
      "Inspired by the Invisible String Theory, the film explores the idea that certain people are connected by an unseen, unbreakable thread.",
      "No matter how far apart life takes them or what circumstances they encounter, those destined to be part of each other’s lives will always find their way to one another.",
      "It is a story about fate, connection and the invisible bonds that bring people together."
    ]
  },
  {
    "id": "dior",
    "title": "Dior — Magazine Editorial",
    "category": "Product Photography",
    "type": "Academic Project",
    "cover": "images/dior.jpg",
    "video": "",
    "embed": "",
    "link": {
      "label": "",
      "url": ""
    },
    "gallery": [
      "images/dior/page-01.jpg",
      "images/dior/page-02.jpg",
      "images/dior/page-03.jpg",
      "images/dior/page-04.jpg",
      "images/dior/page-05.jpg",
      "images/dior/page-06.jpg",
      "images/dior/page-07.jpg",
      "images/dior/page-08.jpg",
      "images/dior/page-09.jpg",
      "images/dior/page-10.jpg",
      "images/dior/page-11.jpg",
      "images/dior/page-12.jpg",
      "images/dior/page-13.jpg",
      "images/dior/page-14.jpg",
      "images/dior/page-15.jpg",
      "images/dior/page-16.jpg",
      "images/dior/page-17.jpg",
      "images/dior/page-18.jpg",
      "images/dior/page-19.jpg",
      "images/dior/page-20.jpg"
    ],
    "galleryLabel": "The magazine",
    "landscape": false,
    "contribution": [
      "Photography",
      "Art Direction",
      "Styling"
    ],
    "about": [
      "A luxury-inspired visual study centred on Dior Sauvage.",
      "The composition uses dramatic lighting, deep contrasts and striking blue accents to create a bold, atmospheric aesthetic that reflects the fragrance’s distinctive identity."
    ],
    "note": "A collaborative magazine: each page and photograph carries its own credit."
  },
  {
    "id": "lakme",
    "title": "Lakmé — Commercial",
    "category": "Product Photography",
    "type": "Academic Project",
    "cover": "images/lakme.jpg",
    "video": "videos/lakme.mp4",
    "embed": "",
    "link": {
      "label": "",
      "url": ""
    },
    "contribution": [
      "Photography",
      "Cinematography",
      "Art Direction",
      "Styling"
    ],
    "about": [
      "A vibrant product commercial featuring Lakmé Absolute lip products.",
      "Through vivid pink tones, reflective surfaces and carefully composed product arrangements, the visual brings out the boldness, colour and glamour of the collection."
    ]
  },
  {
    "id": "sootrae",
    "title": "SOOTRĀÉ — Launching a Luxury Menswear Brand",
    "category": "Brand Strategy & Launch",
    "type": "Academic Project",
    "cover": "images/sootrae.jpg",
    "video": "",
    "embed": "",
    "link": {
      "label": "",
      "url": ""
    },
    "gallery": [
      "images/sootrae/page-01.jpg",
      "images/sootrae/page-02.jpg",
      "images/sootrae/page-03.jpg",
      "images/sootrae/page-04.jpg",
      "images/sootrae/page-05.jpg",
      "images/sootrae/page-06.jpg",
      "images/sootrae/page-07.jpg",
      "images/sootrae/page-08.jpg",
      "images/sootrae/page-09.jpg",
      "images/sootrae/page-10.jpg",
      "images/sootrae/page-11.jpg",
      "images/sootrae/page-12.jpg",
      "images/sootrae/page-13.jpg",
      "images/sootrae/page-14.jpg",
      "images/sootrae/page-15.jpg",
      "images/sootrae/page-16.jpg",
      "images/sootrae/page-17.jpg",
      "images/sootrae/page-18.jpg",
      "images/sootrae/page-19.jpg",
      "images/sootrae/page-20.jpg",
      "images/sootrae/page-21.jpg",
      "images/sootrae/page-22.jpg",
      "images/sootrae/page-23.jpg",
      "images/sootrae/page-24.jpg",
      "images/sootrae/page-25.jpg",
      "images/sootrae/page-26.jpg",
      "images/sootrae/page-27.jpg",
      "images/sootrae/page-28.jpg",
      "images/sootrae/page-29.jpg",
      "images/sootrae/page-30.jpg",
      "images/sootrae/page-31.jpg"
    ],
    "galleryLabel": "The deck",
    "landscape": true,
    "about": [
      "A strategic brand launch project built around SOOTRĀÉ, a contemporary luxury menswear label that brings India’s rich craftsmanship heritage into modern couture.",
      "The project explores the brand’s positioning, target consumer, identity and launch strategy, with a focus on creating a world of understated luxury through storytelling, exclusivity and experiential marketing."
    ],
    "areas": [
      "Brand positioning",
      "Consumer profiling",
      "Competitive analysis",
      "Luxury marketing",
      "Launch communication",
      "Guerrilla marketing"
    ],
    "thought": [
      "“The Room Without Mirrors”",
      "Exit line: “Style begins where reflection ends.”"
    ],
    "ideasLabel": "Strategic ideas",
    "ideas": [
      "Traditional craft with future-forward materials",
      "Vegan metallic silks",
      "Temperature-regulating fabrics",
      "Recycled zari",
      "A luxury consumer persona",
      "Flagship boutiques and an exclusive website",
      "Social reels and storytelling",
      "AR try-on",
      "Brand ambassadors",
      "Product placement",
      "Print and outdoor communication",
      "Membership and loyalty"
    ]
  },
  {
    "id": "manyavar",
    "title": "Manyavar — Brand Film",
    "category": "Brand Film",
    "type": "Academic Project",
    "cover": "images/manyavar.jpg",
    "video": "videos/manyavar.mp4",
    "embed": "",
    "link": {
      "label": "",
      "url": ""
    },
    "contribution": [
      "Cinematography"
    ],
    "contributionText": "Responsible for the film’s cinematography, focusing on framing, composition and visual storytelling to create a cinematic, fashion-led treatment.",
    "about": [
      "A cinematic brand film set against the backdrop of an Indian wedding, capturing the beauty of bridal traditions, getting-ready moments and the emotions woven into wedding celebrations.",
      "Through traditional wedding attire, intimate interactions and outdoor wedding sequences, the film brings together the visual richness of Indian wedding aesthetics and the warmth of the occasion."
    ]
  }
];
