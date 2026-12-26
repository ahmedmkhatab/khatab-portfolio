/* =====================================================================
   PROJECTS — the only file you need to edit to add work.
   Add an item to "items":
     { "section": "films", "kind": "video", "drive": "<Google Drive file id>",
       "title": "...", "client": "...", "year": 2026, "type": "Commercial" }
   kind: video | image | pdf | link   (link needs "url" and "cover")
   A video kept in the repo instead of Drive: "file": "assets/videos/x.mp4" + "cover"
   Then run:  python3 scripts/covers.py   → makes assets/covers/<id>.webp
   (a real frame from inside the video, never the black first frame)
   and assets/previews/<id>.mp4 (silent hover preview) for videos.
   Clients: add { "name": "...", "logo": "assets/logos/<file>.webp" } to "clients"
   (logo optional — a transparent PNG; make one with python3 scripts/logos.py <image> <name>).
   Industry popup (About section tags): give a client "ind": ["Food & hospitality"] — the tag's exact
   text; a client can sit under more than one tag. It then shows when that tag is tapped, in the same
   order as the clients section. A client with no "ind" just doesn't appear in any popup.
   Optional per item: "cover": "assets/covers/custom.webp", (LATEST WORK in the top bar fills itself from upload dates)
   Showreel: when the film is ready put it in assets/videos/ (new file name) and write its path in "showreel" → "file".
   Then run python3 scripts/share.py and python3 scripts/seo.py. Empty "file" = "coming soon" still.
   ===================================================================== */
window.PROJECTS = {
 "showreel": {
  "title": "Showreel 2026",
  "file": "assets/videos/khatab-showreel-2026.mp4",
  "still": "assets/showreel/still.webp"
 },
 "sections": [
  {
   "key": "films",
   "title": "Films & Commercials",
   "sub": "AI films, cause films, product ads and reels.",
   "layout": "wide"
  },
  {
   "key": "animation",
   "title": "2D Animation & Motion Design",
   "sub": "Character animation, animatics and music clips.",
   "layout": "wide"
  },
  {
   "key": "logo",
   "title": "Logo Motion",
   "sub": "Logo animations, intros and outros.",
   "layout": "square"
  },
  {
   "key": "brand",
   "title": "Branding, Packaging & Print",
   "sub": "Identities, packaging, editorial, company profiles, web and print.",
   "layout": "doc"
  },
  {
   "key": "social",
   "title": "Social & Key Visuals",
   "sub": "Social motion ads, key visuals and campaign posts.",
   "layout": "portrait"
  },
  {
   "key": "illustration",
   "title": "Illustration & Characters",
   "sub": "Characters, environments, style frames and storyboards.",
   "layout": "doc"
  }
 ],
 "items": [
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/cbk-launch-film.mp4",
   "preview": "assets/previews/cbk-launch-film.mp4",
   "cover": "assets/covers/cbk-launch-film.webp",
   "title": "Cure Bank For Kids — Launch Film",
   "client": "بنك شفاء الأطفال · Cure Bank For Kids",
   "year": 2026,
   "type": "AI launch film · 2:40 · 30s TV spot on Shahid",
   "pos": "50% 30%",
   "badge": "Aired on Shahid",
   "episodes": [
    {
     "label": "Full film · 2:40",
     "file": "assets/videos/cbk-launch-film.mp4"
    },
    {
     "label": "30s TV spot · Shahid",
     "file": "assets/videos/cbk-tv-spot-30s.mp4"
    }
   ],
   "epsWord": "cuts",
   "added": "2026-12-19T12:38Z",
   "added_cuts": 2
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1eawlH8642Wb2sD2BcZa1m_sFlyCoFxiO",
   "title": "15 Years of Egyptian Cure Bank",
   "client": "Egyptian Cure Bank",
   "year": 2025,
   "type": "Anniversary film",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/15-years-of-egyptian-cure-bank.mp4",
   "preview": "assets/previews/1eawlH8642Wb2sD2BcZa1m_sFlyCoFxiO.mp4"
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/tfbl-10-years.mp4",
   "preview": "assets/previews/tfbl-10-years.mp4",
   "cover": "assets/covers/tfbl-10-years.webp",
   "title": "10 Years of Together For Better Life",
   "client": "معًا لحياة أفضل · TFBL",
   "year": 2026,
   "type": "Anniversary motion film · 4:34",
   "added": "2026-12-08T13:31Z"
  },
  {
   "section": "films",
   "kind": "video",
   "url": "https://www.behance.net/gallery/254853511/Al-Mouled-Al-Nabawy-(AI-Project)",
   "cover": "assets/covers/al-mouled-behance.webp",
   "title": "El Leila El Kebira — Al-Mawlid Al-Nabawi",
   "client": "Target Digital Solutions",
   "year": 2026,
   "type": "AI film · type animation",
   "badge": "Award-winning",
   "embed": "https://www-ccv.adobe.io/v1/player/ccv/6BhQUMAByUM/embed?api_key=behance1&bgcolor=%23000000",
   "preview": "assets/previews/al-mouled-behance.mp4",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/rcrc-full.mp4",
   "preview": "assets/previews/rcrc.mp4",
   "cover": "assets/covers/rcrc.webp",
   "title": "Riyadh, Then & Now — Royal Commission for Riyadh City",
   "client": "Royal Commission for Riyadh City · Whizz Film",
   "year": 2026,
   "type": "AI film sequences · music video",
   "episodes": [
    {
     "label": "Full reel",
     "file": "assets/videos/rcrc-full.mp4"
    },
    {
     "label": "Camel Caravan",
     "file": "assets/videos/rcrc-caravan.mp4"
    },
    {
     "label": "The Eye & the Door",
     "file": "assets/videos/rcrc-eye.mp4"
    },
    {
     "label": "Old vs. Young",
     "file": "assets/videos/rcrc-matchcut.mp4"
    },
    {
     "label": "Wadi Hanifa",
     "file": "assets/videos/rcrc-wadi.mp4"
    },
    {
     "label": "King Salman Park",
     "file": "assets/videos/rcrc-park.mp4"
    },
    {
     "label": "Map Expand",
     "file": "assets/videos/rcrc-map.mp4"
    }
   ],
   "epsWord": "sequences",
   "added": "2026-12-13T13:43Z",
   "added_cuts": 7
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/tfbl-sadaqa-doors.mp4",
   "preview": "assets/previews/tfbl-sadaqa-doors.mp4",
   "cover": "assets/covers/tfbl-sadaqa-doors.webp",
   "pos": "50% 48%",
   "title": "One Sadaqa, Many Doors — صدقة واحدة",
   "client": "معًا لحياة أفضل · TFBL",
   "year": 2026,
   "type": "AI cause film · 1:12",
   "added": "2026-12-08T15:08Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/toyota-amtc-ramadan.mp4",
   "preview": "assets/previews/toyota-amtc-ramadan.mp4",
   "cover": "assets/covers/toyota-amtc-ramadan.webp",
   "title": "Toyota × AMTC — Ramadan",
   "client": "Toyota · AMTC",
   "type": "Motion commercial",
   "added": "2026-12-08T16:13Z"
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/sipes-eid-w.mp4",
   "preview": "assets/previews/sipes-eid.mp4",
   "cover": "assets/covers/sipes-eid.webp",
   "title": "SIPES — Eid Mubarak",
   "client": "SIPES",
   "type": "Motion film",
   "added": "2026-12-08T16:13Z"
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/samy-hotline-genie.mp4",
   "preview": "assets/previews/samy-hotline.mp4",
   "cover": "assets/covers/samy-hotline.webp",
   "title": "Samy Salem — Hotline 777111 · الخط الساخن",
   "client": "Samy Salem",
   "year": 2026,
   "type": "AI hotline launch campaign · 2 films + jingle motion",
   "episodes": [
    {
     "label": "The Genie · 0:45",
     "file": "assets/videos/samy-hotline-genie.mp4",
     "ar": 0.562
    },
    {
     "label": "Hot, for real · 0:15",
     "file": "assets/videos/samy-hotline-hot.mp4",
     "ar": 0.562
    },
    {
     "label": "Jingle motion · 0:30",
     "file": "assets/videos/samy-hotline-jingle-motion-v2.mp4",
     "ar": 0.562
    },
    {
     "label": "Jingle · v2 (audio)",
     "file": "assets/videos/samy-hotline-jingle-2.mp4",
     "ar": 0.562
    }
   ],
   "epsWord": "pieces",
   "added": "2026-12-23T11:05Z",
   "added_cuts": 4,
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/zabehaty-rutab-season.mp4",
   "preview": "assets/previews/zabehaty-rutab-season.mp4",
   "cover": "assets/covers/zabehaty-rutab-season.webp",
   "pos": "50% 55%",
   "title": "Zabehaty — Rutab Season · موسم الرطب يجمعنا",
   "client": "Zabehaty · Oasis Livestock",
   "type": "AI commercial",
   "added": "2026-12-13T11:38Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1nhvIe5uoOiKwKVeGBPGqOouOIKbcqdm5",
   "title": "Al-Mouled Al-Nabawy",
   "client": "Target Digital Solutions",
   "year": 2025,
   "type": "AI film",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/al-mouled-al-nabawy.mp4",
   "preview": "assets/previews/1nhvIe5uoOiKwKVeGBPGqOouOIKbcqdm5.mp4"
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/sipes-the-painters.mp4",
   "preview": "assets/previews/sipes-the-painters.mp4",
   "cover": "assets/covers/sipes-the-painters.webp",
   "title": "SIPES — The Painters",
   "client": "SIPES",
   "year": 2026,
   "type": "AI commercial · 0:39",
   "added": "2026-12-12T23:06Z"
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/sipes-new-year-2027.mp4",
   "preview": "assets/previews/sipes-new-year-2027.mp4",
   "cover": "assets/covers/sipes-new-year-2027.webp",
   "pos": "50% 62%",
   "title": "SIPES — Happy New Year 2027 · سنة جديدة سعيدة",
   "client": "SIPES",
   "year": 2026,
   "type": "AI ad · 0:20",
   "added": "2026-12-21T11:39Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/samy-salem-mangia-una.mp4",
   "preview": "assets/previews/samy-salem-mangia-una.mp4",
   "cover": "assets/covers/samy-salem-mangia-una.webp",
   "title": "Samy Salem — Mangia Una · منجاونا",
   "client": "Samy Salem",
   "type": "AI film",
   "episodes": [
    {
     "label": "Mangia Una",
     "file": "assets/videos/samy-salem-mangia-una.mp4",
     "ar": 0.562
    },
    {
     "label": "Mangia Una 2026",
     "file": "assets/videos/samy-salem-mangia-una-2026.mp4",
     "ar": 0.562
    }
   ],
   "epsWord": "films",
   "pos": "50% 45%",
   "added": "2026-12-13T12:10Z",
   "added_cuts": 2,
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/abstract-real-estate.mp4",
   "preview": "assets/previews/abstract-real-estate.mp4",
   "cover": "assets/covers/abstract-real-estate.webp",
   "title": "Abstract — Revealing the Essence",
   "client": "Abstract",
   "type": "AI real-estate film",
   "added": "2026-12-13T12:10Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/baqiyat-father.mp4",
   "preview": "assets/previews/baqiyat-father.mp4",
   "cover": "assets/covers/baqiyat-father.webp",
   "title": "Al-Baqiyat — A Father’s Worry",
   "client": "Al-Baqiyat Al-Salihat",
   "type": "AI cause film",
   "pos": "50% 22%",
   "added": "2026-12-13T12:10Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/baqiyat-mother-night.mp4",
   "preview": "assets/previews/baqiyat-mother-night.mp4",
   "cover": "assets/covers/baqiyat-mother-night.webp",
   "title": "Al-Baqiyat — The Long Night",
   "client": "Al-Baqiyat Al-Salihat",
   "type": "AI cause film",
   "added": "2026-12-13T12:10Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/baqiyat-dar-abi-w-omi.mp4",
   "preview": "assets/previews/baqiyat-dar-abi-w-omi.mp4",
   "cover": "assets/covers/baqiyat-dar-abi-w-omi.webp",
   "title": "Al-Baqiyat — Dar Abi w Omi · دار أبي وأمي",
   "client": "Al-Baqiyat Al-Salihat",
   "type": "AI cause film",
   "pos": "50% 35%",
   "added": "2026-12-13T12:10Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/ecb-treatment-closer.mp4",
   "preview": "assets/previews/ecb-treatment-closer.mp4",
   "cover": "assets/covers/ecb-treatment-closer.webp",
   "title": "Egyptian Cure Bank — Treatment Is Closer · العلاج بقى أقرب",
   "client": "Egyptian Cure Bank",
   "type": "AI cause film",
   "added": "2026-12-13T12:10Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/tfbl-ramadan-ad.mp4",
   "preview": "assets/previews/tfbl-ramadan-ad.mp4",
   "cover": "assets/covers/tfbl-ramadan-ad.webp",
   "title": "Together For Better Life — Ramadan",
   "client": "Together For Better Life",
   "type": "AI cause film",
   "added": "2026-12-13T12:10Z"
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/tfbl-omnia.mp4",
   "preview": "assets/previews/tfbl-omnia.mp4",
   "cover": "assets/covers/tfbl-omnia.webp",
   "title": "Together For Better Life — Omnia’s Story · حكاية أمنية",
   "client": "Together For Better Life",
   "type": "AI cause film",
   "pos": "50% 30%",
   "added": "2026-12-13T12:10Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/tfbl-water-journey.mp4",
   "preview": "assets/previews/tfbl-water-journey.mp4",
   "cover": "assets/covers/tfbl-water-journey.webp",
   "pos": "50% 40%",
   "title": "Together For Better Life — Clean Water at Home",
   "client": "Together For Better Life",
   "type": "AI cause film",
   "added": "2026-12-13T13:28Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/tfbl-rebuilding-homes.mp4",
   "preview": "assets/previews/tfbl-rebuilding-homes.mp4",
   "cover": "assets/covers/tfbl-rebuilding-homes.webp",
   "pos": "50% 45%",
   "title": "Together For Better Life — Rebuilding Homes",
   "client": "Together For Better Life",
   "type": "AI cause film",
   "added": "2026-12-13T13:28Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "embed": "https://www.youtube-nocookie.com/embed/-x4BwF3DLEA?autoplay=1&rel=0",
   "url": "https://www.youtube.com/watch?v=-x4BwF3DLEA",
   "cover": "assets/covers/damascus-ohaybab-qalbi.webp",
   "title": "Ohaybab Qalbi — أحيباب قلبي (feat. Sheikh Hassan Haffar)",
   "client": "Damascus Records",
   "year": 2026,
   "type": "AI music video",
   "added": "2026-12-13T13:28Z"
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/made-in-egypt-gate-platform.mp4",
   "preview": "assets/previews/made-in-egypt-gate-platform.mp4",
   "cover": "assets/covers/made-in-egypt-gate-platform.webp",
   "title": "Made in Egypt Gate — Your Gateway to Egyptian Industry",
   "client": "Made in Egypt Gate",
   "type": "Platform film",
   "added": "2026-12-13T12:10Z"
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/esid-industry.mp4",
   "preview": "assets/previews/esid-industry.mp4",
   "cover": "assets/covers/esid-industry.webp",
   "title": "ESID — Connecting Industry with Opportunity",
   "client": "Egyptian Society for Industrial Development",
   "type": "AI corporate film",
   "added": "2026-12-13T12:10Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/mainfold-location-tracking.mp4",
   "preview": "assets/previews/mainfold-location-tracking.mp4",
   "cover": "assets/covers/mainfold-location-tracking.webp",
   "title": "Mainfold — Financial District 2, New Capital",
   "client": "Earthfolds · Mainfold",
   "type": "Editing & 3D tracking",
   "added": "2026-12-13T12:23Z"
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/samy-salem-sweet-story.mp4",
   "preview": "assets/previews/samy-salem-sweet-story.mp4",
   "cover": "assets/covers/samy-salem-sweet-story.webp",
   "title": "Samy Salem — A Sweet Story from Port Said · حكاية حلوة من بورسعيد",
   "client": "Samy Salem",
   "type": "AI brand film",
   "added": "2026-12-13T11:54Z",
   "ar": 0.563
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/samy-salem-basbosa.mp4",
   "preview": "assets/previews/samy-salem-basbosa.mp4",
   "cover": "assets/covers/samy-salem-basbosa.webp",
   "title": "Samy Salem — The Basbosa Story · أحلى بسبوسة",
   "client": "Samy Salem",
   "type": "AI origin-story film",
   "added": "2026-12-13T11:54Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/samy-salem-cassata.mp4",
   "preview": "assets/previews/samy-salem-cassata.mp4",
   "cover": "assets/covers/samy-salem-cassata.webp",
   "title": "Samy Salem — Cassata · كاساتا",
   "client": "Samy Salem",
   "type": "AI origin-story film",
   "added": "2026-12-13T12:10Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/sag-black-friday.mp4",
   "preview": "assets/previews/sag-black-friday.mp4",
   "cover": "assets/covers/sag-black-friday.webp",
   "title": "SAG × MG — Black Friday Race",
   "client": "SAG · Salama Automotive",
   "type": "AI commercial",
   "added": "2026-12-13T12:10Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/cpc-one-extra.mp4",
   "preview": "assets/previews/cpc-one-extra.mp4",
   "cover": "assets/covers/cpc-one-extra.webp",
   "title": "CPC — One Extra Motor Oil",
   "client": "Cooperation Petroleum",
   "type": "AI commercial",
   "pos": "50% 55%",
   "added": "2026-12-13T12:10Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "file": "assets/videos/target-new-year.mp4",
   "preview": "assets/previews/target-new-year.mp4",
   "cover": "assets/covers/target-new-year.webp",
   "title": "Target — Happy New Year",
   "client": "Target Digital Solutions",
   "type": "AI film",
   "pos": "50% 40%",
   "added": "2026-12-13T12:10Z",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1XsBFF00qW43cvGJ9c4iSGC8aSKrz9QcK",
   "title": "A Dialysis Machine, One Tap Away — جهاز غسيل كلوي",
   "client": "Egyptian Cure Bank",
   "year": 2025,
   "type": "Cause film",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/a-dialysis-machine-one-tap-away.mp4",
   "preview": "assets/previews/1XsBFF00qW43cvGJ9c4iSGC8aSKrz9QcK.mp4"
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1KVTijNcoLZk-cO7To7wFBEBO0TsY_Ga1",
   "title": "Because of the Heart — بسبب القلب",
   "client": "Egyptian Cure Bank",
   "year": 2025,
   "type": "Cause film",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/because-of-the-heart.mp4",
   "preview": "assets/previews/1KVTijNcoLZk-cO7To7wFBEBO0TsY_Ga1.mp4"
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1eWQ3J3GgTNIpNddQJpe0jZOVdCwR4Evc",
   "title": "A Forgotten Voice — صوت منسي",
   "client": "Together For Better Life",
   "year": 2025,
   "type": "Cause film",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/a-forgotten-voice.mp4",
   "preview": "assets/previews/1eWQ3J3GgTNIpNddQJpe0jZOVdCwR4Evc.mp4"
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1CeGV_h85l0IXoLp8xTceLTJNKsc-htH1",
   "title": "One Call, Water for Years — مكالمة واحدة",
   "client": "Together For Better Life",
   "year": 2025,
   "type": "Cause film",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/one-call-water-for-years.mp4",
   "preview": "assets/previews/1CeGV_h85l0IXoLp8xTceLTJNKsc-htH1.mp4",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1O-76wH4RtpddyvkDT7znAEjyI5CtEe6s",
   "title": "Your Smile, Like Before — رجع ابتسامتك",
   "client": "Al-Baqiyat Al-Salihat",
   "year": 2025,
   "type": "Cause film",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/your-smile-like-before.mp4",
   "preview": "assets/previews/1O-76wH4RtpddyvkDT7znAEjyI5CtEe6s.mp4",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1vijJveiEuuQZEHYWI_9KleWa6rOvSKTS",
   "title": "Giving, Made Easy — الخير دلوقتي",
   "client": "Al-Baqiyat Al-Salihat",
   "year": 2024,
   "type": "Cause film",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/giving-made-easy.mp4",
   "preview": "assets/previews/1vijJveiEuuQZEHYWI_9KleWa6rOvSKTS.mp4",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1fCb1sVRhL4-5QZNsIR8wyShPd7QwFbw5",
   "title": "SIPES Retail Activation",
   "client": "SIPES",
   "year": 2025,
   "type": "Activation film",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/sipes-retail-activation.mp4",
   "preview": "assets/previews/1fCb1sVRhL4-5QZNsIR8wyShPd7QwFbw5.mp4",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1zn88HAvw2hEQH68YCnF98Mvmlap8ih5I",
   "title": "SIPES — Ramadan Rewards",
   "client": "SIPES",
   "year": 2025,
   "type": "Commercial",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/sipes-ramadan-rewards.mp4",
   "preview": "assets/previews/1zn88HAvw2hEQH68YCnF98Mvmlap8ih5I.mp4"
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1xMb9SCg2mBJDnWkxOe4dMiDArGQK--O3",
   "title": "SIPES — Winner Announcement",
   "client": "SIPES",
   "year": 2025,
   "type": "Campaign video",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/sipes-winner-announcement.mp4",
   "preview": "assets/previews/1xMb9SCg2mBJDnWkxOe4dMiDArGQK--O3.mp4",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "19fTehb-qFkokftxlwT80ptvRwmrROYRn",
   "title": "SAG — MG Service",
   "client": "SAG · Salama Automotive",
   "year": 2025,
   "type": "Commercial",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/sag-mg-service.mp4",
   "preview": "assets/previews/19fTehb-qFkokftxlwT80ptvRwmrROYRn.mp4",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1fCRWnWVB23s3psWpABQb_lkFPua0uVSp",
   "title": "A Moment Never Forgotten — لحظة متتنسيش",
   "client": "Egyptian Cure Bank",
   "year": 2025,
   "type": "Motion video",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/a-moment-never-forgotten.mp4",
   "preview": "assets/previews/1fCRWnWVB23s3psWpABQb_lkFPua0uVSp.mp4"
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1p4olJXfWmFReXuDPVdpYqZyiorRaNG4J",
   "title": "A Moment That Matters — لحظة بتفرق",
   "client": "Egyptian Cure Bank",
   "year": 2025,
   "type": "Motion video",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/a-moment-that-matters.mp4",
   "preview": "assets/previews/1p4olJXfWmFReXuDPVdpYqZyiorRaNG4J.mp4"
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1Z3JwSPRnBYE7LVMIVyHVpg9FfNWVyggI",
   "title": "Arabiata — Don't Overthink It",
   "client": "Arabiata Kuwait",
   "year": 2025,
   "type": "Food reel",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/arabiata-don-t-overthink-it.mp4",
   "preview": "assets/previews/1Z3JwSPRnBYE7LVMIVyHVpg9FfNWVyggI.mp4",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1ae9YrGhi_FG9CyTgw5bEWzqxWnkB9EiS",
   "title": "Qaid — The 1,900 EGP Graphics Card",
   "client": "Qaid",
   "year": 2025,
   "type": "Commercial",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/qaid-the-1-900-egp-graphics-card.mp4",
   "preview": "assets/previews/1ae9YrGhi_FG9CyTgw5bEWzqxWnkB9EiS.mp4",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1XDhq4xKwCdUfQSCMR_ty5lwf3DtcieNN",
   "title": "Abo El Seed — Smoked to Gold",
   "client": "Abo El Seed",
   "year": 2025,
   "type": "Reel",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/abo-el-seed-smoked-to-gold.mp4",
   "preview": "assets/previews/1XDhq4xKwCdUfQSCMR_ty5lwf3DtcieNN.mp4",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1TuuGW6t1E25suthDlVqfuV5VH9bwYmEg",
   "title": "Aldora — Furnish the Whole Chalet",
   "client": "Aldora",
   "year": 2025,
   "type": "Motion video",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/aldora-furnish-the-whole-chalet.mp4",
   "preview": "assets/previews/1TuuGW6t1E25suthDlVqfuV5VH9bwYmEg.mp4"
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1ydoatblcigs6GxQ4ce65TEpGo_zzsA01",
   "title": "Palestine Cola — Watching from Afar",
   "client": "Palestine Cola",
   "year": 2025,
   "type": "Product reel",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/palestine-cola-watching-from-afar.mp4",
   "preview": "assets/previews/1ydoatblcigs6GxQ4ce65TEpGo_zzsA01.mp4",
   "ar": 0.562
  },
  {
   "section": "films",
   "kind": "video",
   "drive": "1fVn13tamynP0aJTHTk3I07_72pTV5faX",
   "title": "POA Showreel",
   "client": "POA — Piece of Art",
   "year": 2024,
   "type": "Showreel",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/poa-showreel.mp4",
   "preview": "assets/previews/1fVn13tamynP0aJTHTk3I07_72pTV5faX.mp4",
   "ar": 0.562
  },
  {
   "section": "animation",
   "kind": "video",
   "drive": "1IirLahZ3pLg44drZM4zzmi34vRxncRYV",
   "title": "Mary Anning — ماري أنينج",
   "client": "ITI",
   "year": 2025,
   "type": "2D animation",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/mary-anning.mp4",
   "preview": "assets/previews/1IirLahZ3pLg44drZM4zzmi34vRxncRYV.mp4"
  },
  {
   "section": "animation",
   "kind": "video",
   "file": "assets/videos/zabehaty-eid-al-adha.mp4",
   "preview": "assets/previews/zabehaty-eid-al-adha.mp4",
   "cover": "assets/covers/zabehaty-eid-al-adha.webp",
   "pos": "50% 40%",
   "title": "Zabehaty — Eid Al-Adha · عيد الأضحى",
   "client": "Zabehaty · Oasis Livestock",
   "type": "2D motion film",
   "added": "2026-12-13T11:38Z",
   "ar": 0.562
  },
  {
   "section": "animation",
   "kind": "video",
   "file": "assets/videos/zabehaty-bokhaled-promo.mp4",
   "preview": "assets/previews/zabehaty-bokhaled.mp4",
   "cover": "assets/covers/zabehaty-bokhaled.webp",
   "pos": "50% 32%",
   "title": "Bo Khaled & Falfoul — بو خالد وفلفول",
   "client": "Zabehaty · Oasis Livestock",
   "year": 2026,
   "type": "Ramadan 2D series",
   "episodes": [
    {
     "label": "Promo",
     "file": "assets/videos/zabehaty-bokhaled-promo.mp4",
     "ar": 0.562
    },
    {
     "label": "Episode 2",
     "file": "assets/videos/zabehaty-bokhaled-ep2.mp4",
     "ar": 0.562
    },
    {
     "label": "Episode 3",
     "file": "assets/videos/zabehaty-bokhaled-ep3.mp4",
     "ar": 0.562
    },
    {
     "label": "Episode 4",
     "file": "assets/videos/zabehaty-bokhaled-ep4.mp4",
     "ar": 0.562
    },
    {
     "label": "Episode 7",
     "file": "assets/videos/zabehaty-bokhaled-ep7.mp4",
     "ar": 0.562
    }
   ],
   "added": "2026-12-13T11:38Z",
   "added_cuts": 5,
   "ar": 0.562
  },
  {
   "section": "animation",
   "kind": "video",
   "file": "assets/videos/maqam-branding.mp4",
   "preview": "assets/previews/maqam-branding.mp4",
   "cover": "assets/covers/maqam-branding.webp",
   "title": "Maqam Al Oud — Award-winning Branding",
   "client": "Maqam Al Oud · Target",
   "year": 2026,
   "type": "Branding & packaging",
   "added": "2026-12-08T12:32Z",
   "ar": 0.562
  },
  {
   "section": "animation",
   "kind": "video",
   "file": "assets/videos/markaship-branding.mp4",
   "preview": "assets/previews/markaship-branding.mp4",
   "cover": "assets/covers/markaship-branding.webp",
   "title": "Markaship — Branding Motion",
   "client": "Markaship · Target",
   "year": 2026,
   "type": "Branding motion",
   "added": "2026-12-08T12:32Z",
   "ar": 0.562
  },
  {
   "section": "animation",
   "kind": "video",
   "file": "assets/videos/rewired-branding-motion.mp4",
   "preview": "assets/previews/rewired-branding-motion.mp4",
   "cover": "assets/covers/rewired-branding-motion.webp",
   "title": "Rewired to Grow — Branding Motion",
   "client": "Rewired to Grow",
   "type": "Branding motion",
   "added": "2026-12-13T11:38Z",
   "ar": 0.562
  },
  {
   "section": "animation",
   "kind": "video",
   "file": "assets/videos/cbk-missing-piece.mp4",
   "preview": "assets/previews/cbk-missing-piece.mp4",
   "cover": "assets/covers/cbk-missing-piece.webp",
   "title": "The Missing Piece — القطعة الناقصة",
   "client": "بنك شفاء الأطفال · Cure Bank For Kids",
   "year": 2026,
   "type": "2D animated film",
   "added": "2026-12-08T13:19Z",
   "ar": 0.562
  },
  {
   "section": "animation",
   "kind": "video",
   "file": "assets/videos/cbk-7esba.mp4",
   "preview": "assets/previews/cbk-7esba.mp4",
   "cover": "assets/covers/cbk-7esba.webp",
   "title": "Another Calculation — حسبة تانية",
   "client": "بنك شفاء الأطفال · Cure Bank For Kids",
   "year": 2026,
   "type": "Motion explainer · mascot",
   "added": "2026-12-08T13:19Z",
   "ar": 0.562
  },
  {
   "section": "animation",
   "kind": "video",
   "file": "assets/videos/wededris-powder-pukka-w.mp4",
   "preview": "assets/previews/wededris-powder-pukka.mp4",
   "cover": "assets/covers/wededris-powder-pukka.webp",
   "title": "Wed Edris — Powder & Pukka",
   "client": "Wed Edris Perfume",
   "type": "Collage animation · perfume",
   "added": "2026-12-08T16:13Z",
   "ar": 0.562
  },
  {
   "section": "animation",
   "kind": "video",
   "file": "assets/videos/ksa-prisons-safety.mp4",
   "preview": "assets/previews/ksa-prisons-safety.mp4",
   "cover": "assets/covers/ksa-prisons-safety.webp",
   "title": "General Directorate of Prisons — Safety",
   "client": "General Directorate of Prisons · KSA",
   "type": "Motion infographic · 1:51",
   "added": "2026-12-08T16:13Z"
  },
  {
   "section": "animation",
   "kind": "link",
   "title": "Mary Anning — Case Study",
   "client": "ITI",
   "year": 2023,
   "type": "Case study · Behance",
   "url": "https://www.behance.net/gallery/187473771/Mary-Anning-_-",
   "cover": "assets/covers/behance-mary-anning.webp",
   "pos": "50% 40%",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "animation",
   "kind": "video",
   "file": "assets/videos/target-showreel.mp4",
   "preview": "assets/previews/target-showreel.mp4",
   "cover": "assets/covers/target-showreel.webp",
   "title": "Target — Agency Showreel",
   "client": "Target Digital Solutions",
   "type": "Motion showreel",
   "added": "2026-12-13T13:23Z"
  },
  {
   "section": "animation",
   "kind": "video",
   "file": "assets/videos/sipes-gold-silver.mp4",
   "preview": "assets/previews/sipes-gold-silver.mp4",
   "cover": "assets/covers/sipes-gold-silver.webp",
   "title": "SIPES — Win Gold or Silver · هتكسب سبايك دهب أو فضة",
   "client": "SIPES",
   "year": 2026,
   "type": "Campaign motion · 0:29",
   "added": "2026-12-21T11:37Z",
   "ar": 0.562
  },
  {
   "section": "animation",
   "kind": "video",
   "file": "assets/videos/sipes-points.mp4",
   "preview": "assets/previews/sipes-points.mp4",
   "cover": "assets/covers/sipes-points.webp",
   "title": "SIPES Points — Charge More, Win More · نقاط سايبس",
   "client": "SIPES",
   "year": 2026,
   "type": "App campaign motion · 0:48",
   "added": "2026-12-21T11:37Z",
   "ar": 0.562
  },
  {
   "section": "animation",
   "kind": "video",
   "drive": "1SQ9c2B5tjOnGKje0qcIvGgSCuRWt3MRJ",
   "title": "Markaship — Step by Step",
   "client": "Markaship",
   "year": 2025,
   "type": "Explainer",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/markaship-step-by-step.mp4",
   "preview": "assets/previews/1SQ9c2B5tjOnGKje0qcIvGgSCuRWt3MRJ.mp4",
   "ar": 0.562
  },
  {
   "section": "logo",
   "kind": "video",
   "file": "assets/videos/meras-logo.mp4",
   "cover": "assets/covers/meras-logo.webp",
   "title": "Meras Developments",
   "client": "Meras Developments",
   "year": 2026,
   "type": "Logo motion",
   "added": "2026-12-08T12:32Z"
  },
  {
   "section": "logo",
   "kind": "video",
   "file": "assets/videos/rewired-logo.mp4",
   "cover": "assets/covers/rewired-logo.webp",
   "title": "Rewired to Grow",
   "client": "Rewired to Grow",
   "year": 2026,
   "type": "Logo motion",
   "added": "2026-12-08T12:33Z",
   "ar": 0.75
  },
  {
   "section": "logo",
   "kind": "video",
   "file": "assets/videos/fcc-logo.mp4",
   "cover": "assets/covers/fcc-logo.webp",
   "title": "Future Commercial Center",
   "client": "Future Commercial Center",
   "year": 2026,
   "type": "Logo motion",
   "added": "2026-12-08T12:35Z",
   "ar": 0.562
  },
  {
   "section": "logo",
   "kind": "video",
   "file": "assets/videos/areej-logo.mp4",
   "cover": "assets/covers/areej-logo.webp",
   "title": "Areej Furniture",
   "client": "Areej Furniture",
   "year": 2026,
   "type": "Logo motion",
   "added": "2026-12-08T12:36Z"
  },
  {
   "section": "logo",
   "kind": "video",
   "file": "assets/videos/egy-silver-logo.mp4",
   "cover": "assets/covers/egy-silver-logo.webp",
   "title": "EGY Silver",
   "client": "EGY Silver",
   "year": 2026,
   "type": "Logo motion",
   "added": "2026-12-08T12:22Z",
   "ar": 0.562
  },
  {
   "section": "logo",
   "kind": "video",
   "drive": "1sGm_lU6lPYBSBCqdsAsPs6cdnFFUz3rA",
   "file": "assets/videos/ecb-logo.mp4",
   "preview": "assets/previews/1sGm_lU6lPYBSBCqdsAsPs6cdnFFUz3rA.mp4",
   "cover": "assets/covers/1sGm_lU6lPYBSBCqdsAsPs6cdnFFUz3rA.webp",
   "title": "Egyptian Cure Bank",
   "client": "Egyptian Cure Bank",
   "year": 2025,
   "type": "Logo motion",
   "added": "2026-12-08T11:35Z",
   "ar": 1.0
  },
  {
   "section": "logo",
   "kind": "video",
   "drive": "1H2_ddKtfYgKybPwK9ucKE-p3o7u2G-AV",
   "file": "assets/videos/sipes-logo-outro-w.mp4",
   "preview": "assets/previews/1H2_ddKtfYgKybPwK9ucKE-p3o7u2G-AV.mp4",
   "cover": "assets/covers/1H2_ddKtfYgKybPwK9ucKE-p3o7u2G-AV.webp",
   "title": "SIPES",
   "client": "SIPES",
   "year": 2025,
   "type": "Outro",
   "added": "2026-12-08T11:35Z",
   "ar": 0.562
  },
  {
   "section": "logo",
   "kind": "video",
   "drive": "1A6fiU18l4qib-7FjlfG4lJm4proVFQHb",
   "file": "assets/videos/markaship-logo-outro.mp4",
   "preview": "assets/previews/1A6fiU18l4qib-7FjlfG4lJm4proVFQHb.mp4",
   "cover": "assets/covers/1A6fiU18l4qib-7FjlfG4lJm4proVFQHb.webp",
   "title": "Markaship",
   "client": "Markaship",
   "year": 2025,
   "type": "Outro",
   "added": "2026-12-08T11:35Z",
   "ar": 0.562
  },
  {
   "section": "logo",
   "kind": "video",
   "drive": "1ReEN953cqn1KV_aMpa0HZR-rCNUbUT5n",
   "file": "assets/videos/cairo-gourmet-logo.mp4",
   "preview": "assets/previews/1ReEN953cqn1KV_aMpa0HZR-rCNUbUT5n.mp4",
   "cover": "assets/covers/1ReEN953cqn1KV_aMpa0HZR-rCNUbUT5n.webp",
   "title": "Cairo Gourmet",
   "client": "Cairo Gourmet",
   "year": 2025,
   "type": "Logo motion",
   "added": "2026-12-08T11:35Z",
   "ar": 1.0
  },
  {
   "section": "logo",
   "kind": "video",
   "drive": "1--fzkrRg6fxyx0WToi_qwXZIF6oiF5PH",
   "file": "assets/videos/fitova-logo.mp4",
   "preview": "assets/previews/1--fzkrRg6fxyx0WToi_qwXZIF6oiF5PH.mp4",
   "cover": "assets/covers/1--fzkrRg6fxyx0WToi_qwXZIF6oiF5PH.webp",
   "title": "Fitova",
   "client": "Fitova",
   "year": 2025,
   "type": "Logo motion",
   "added": "2026-12-08T11:35Z",
   "ar": 1.0
  },
  {
   "section": "logo",
   "kind": "video",
   "drive": "1fzxIkj2pfbazGXIcgnu5Ax0b_5qzi7_Z",
   "file": "assets/videos/aubusson-logo-outro.mp4",
   "preview": "assets/previews/1fzxIkj2pfbazGXIcgnu5Ax0b_5qzi7_Z.mp4",
   "cover": "assets/covers/1fzxIkj2pfbazGXIcgnu5Ax0b_5qzi7_Z.webp",
   "title": "Aubusson Design",
   "client": "Aubusson Design",
   "year": 2025,
   "type": "Outro",
   "added": "2026-12-08T11:35Z",
   "ar": 0.562
  },
  {
   "section": "logo",
   "kind": "video",
   "drive": "1p7pngi_QO7v1BDumUhuRPyZZrg2Fe91r",
   "file": "assets/videos/happy-home-logo-w.mp4",
   "preview": "assets/previews/1p7pngi_QO7v1BDumUhuRPyZZrg2Fe91r.mp4",
   "cover": "assets/covers/1p7pngi_QO7v1BDumUhuRPyZZrg2Fe91r.webp",
   "title": "Happy Home Academy",
   "client": "Happy Home Academy",
   "year": 2025,
   "type": "Logo motion",
   "added": "2026-12-08T11:35Z",
   "ar": 0.562
  },
  {
   "section": "logo",
   "kind": "video",
   "drive": "1WxKL15uMLU9W_74IuyEddz-i2I5IzLpD",
   "file": "assets/videos/target-zone-logo.mp4",
   "preview": "assets/previews/1WxKL15uMLU9W_74IuyEddz-i2I5IzLpD.mp4",
   "cover": "assets/covers/1WxKL15uMLU9W_74IuyEddz-i2I5IzLpD.webp",
   "title": "Target Zone",
   "client": "Target Zone",
   "year": 2024,
   "type": "Logo motion",
   "added": "2026-12-08T11:35Z",
   "ar": 0.562
  },
  {
   "section": "logo",
   "kind": "video",
   "file": "assets/videos/sevecen-logo.mp4",
   "cover": "assets/covers/sevecen-logo.webp",
   "title": "Sevecen Toys",
   "client": "Sevecen Toys",
   "type": "Logo motion",
   "added": "2026-12-13T11:17Z",
   "ar": 1.0
  },
  {
   "section": "logo",
   "kind": "video",
   "file": "assets/videos/ashtar-logo.mp4",
   "cover": "assets/covers/ashtar-logo.webp",
   "title": "Ashtar Resto Cafe",
   "client": "Ashtar Resto Cafe",
   "type": "Logo motion",
   "added": "2026-12-13T11:17Z",
   "ar": 0.562
  },
  {
   "section": "logo",
   "kind": "video",
   "file": "assets/videos/eighty-four-logo.mp4",
   "cover": "assets/covers/eighty-four-logo.webp",
   "title": "Eighty Four Kitchen",
   "client": "Eighty Four Kitchen",
   "type": "Logo motion",
   "added": "2026-12-13T11:17Z"
  },
  {
   "section": "brand",
   "kind": "image",
   "cover": "assets/covers/samy-salem-mawlid.webp",
   "title": "Samy Salem — The Original Mawlid Sweets · أصل حلاوة المولد",
   "client": "Samy Salem",
   "year": 2026,
   "type": "Mawlid campaign · packaging, stickers, social & AI photoshoot",
   "gallery": [
    {
     "group": "Key visual & social",
     "src": "assets/work/samy-salem-mawlid/01.webp"
    },
    {
     "group": "Key visual & social",
     "src": "assets/work/samy-salem-mawlid/02.webp"
    },
    {
     "group": "Key visual & social",
     "src": "assets/work/samy-salem-mawlid/03.webp"
    },
    {
     "group": "Key visual & social",
     "src": "assets/work/samy-salem-mawlid/04.webp"
    },
    {
     "group": "Key visual & social",
     "src": "assets/work/samy-salem-mawlid/05.webp"
    },
    {
     "group": "Packaging",
     "src": "assets/work/samy-salem-mawlid/06.webp"
    },
    {
     "group": "Packaging",
     "src": "assets/work/samy-salem-mawlid/07.webp"
    },
    {
     "group": "Packaging",
     "src": "assets/work/samy-salem-mawlid/08.webp"
    },
    {
     "group": "Packaging",
     "src": "assets/work/samy-salem-mawlid/09.webp"
    },
    {
     "group": "Packaging",
     "src": "assets/work/samy-salem-mawlid/10.webp"
    },
    {
     "group": "Packaging",
     "src": "assets/work/samy-salem-mawlid/11.webp"
    },
    {
     "group": "Packaging",
     "src": "assets/work/samy-salem-mawlid/12.webp"
    },
    {
     "group": "Packaging",
     "src": "assets/work/samy-salem-mawlid/13.webp"
    },
    {
     "group": "Packaging",
     "src": "assets/work/samy-salem-mawlid/14.webp"
    },
    {
     "group": "Packaging",
     "src": "assets/work/samy-salem-mawlid/15.webp"
    },
    {
     "group": "Packaging",
     "src": "assets/work/samy-salem-mawlid/16.webp"
    },
    {
     "group": "Packaging",
     "src": "assets/work/samy-salem-mawlid/17.webp"
    },
    {
     "group": "Stickers",
     "src": "assets/work/samy-salem-mawlid/18.webp"
    },
    {
     "group": "Stickers",
     "src": "assets/work/samy-salem-mawlid/19.webp"
    },
    {
     "group": "Stickers",
     "src": "assets/work/samy-salem-mawlid/20.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/21.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/22.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/23.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/24.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/25.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/26.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/27.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/28.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/29.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/30.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/31.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/32.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/33.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/34.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/35.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/36.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/37.webp"
    },
    {
     "group": "AI photoshoot",
     "src": "assets/work/samy-salem-mawlid/38.webp"
    }
   ],
   "added": "2026-12-13T11:54Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1dz8fG3Vqp8yFsmx8-b2UTPENq0_sIo_K",
   "title": "Bella",
   "client": "Bella",
   "year": 2023,
   "type": "Branding",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1WZwt0djofVVYV0AfFVS9AcycrVbwXoOA",
   "title": "7areef",
   "client": "7areef",
   "year": 2024,
   "type": "Logo & branding",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "image",
   "cover": "assets/covers/samy-salem-new-year.webp",
   "title": "Samy Salem — New Year Packaging · كل سنة أحلى بيكم",
   "client": "Samy Salem",
   "year": 2026,
   "type": "Packaging, typography & key visual",
   "gallery": [
    {
     "group": "Key visual & typography",
     "src": "assets/work/samy-salem-new-year/01.webp"
    },
    {
     "group": "Key visual & typography",
     "src": "assets/work/samy-salem-new-year/02.webp"
    },
    {
     "group": "Mockups",
     "src": "assets/work/samy-salem-new-year/03.webp"
    },
    {
     "group": "Mockups",
     "src": "assets/work/samy-salem-new-year/04.webp"
    },
    {
     "group": "Mockups",
     "src": "assets/work/samy-salem-new-year/05.webp"
    },
    {
     "group": "Mockups",
     "src": "assets/work/samy-salem-new-year/06.webp"
    },
    {
     "group": "Mockups",
     "src": "assets/work/samy-salem-new-year/07.webp"
    },
    {
     "group": "Mockups",
     "src": "assets/work/samy-salem-new-year/08.webp"
    },
    {
     "group": "Print files",
     "src": "assets/work/samy-salem-new-year/09.webp"
    },
    {
     "group": "Print files",
     "src": "assets/work/samy-salem-new-year/10.webp"
    },
    {
     "group": "Print files",
     "src": "assets/work/samy-salem-new-year/11.webp"
    },
    {
     "group": "Print files",
     "src": "assets/work/samy-salem-new-year/12.webp"
    },
    {
     "group": "Print files",
     "src": "assets/work/samy-salem-new-year/13.webp"
    },
    {
     "group": "Print files",
     "src": "assets/work/samy-salem-new-year/14.webp"
    }
   ],
   "added": "2026-12-13T13:18Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1slgHTTnHLgk2k7gJkvNnO9EibgF7Thgo",
   "title": "Base",
   "client": "Base",
   "year": 2024,
   "type": "Logo & branding",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1E2uZhBmcRsqZe197t3Uub3qqz-hOW_KA",
   "title": "Wed Edris — Aura Packaging",
   "client": "Wed Edris Perfume",
   "year": 2024,
   "type": "Packaging",
   "cover": "assets/covers/pack-aura.webp",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1x6_-BQP8N-_fqL4MEgvzZr51qhWTvyM6",
   "title": "Elaf Developments",
   "client": "Elaf Developments",
   "year": 2024,
   "type": "Company profile",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1FkLYcWzOP6BdGEktFmwaxIFDhzqtZr3F",
   "title": "Wed Edris — Coral Packaging",
   "client": "Wed Edris Perfume",
   "year": 2024,
   "type": "Packaging",
   "cover": "assets/covers/pack-coral.webp",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1Pc4KxwkuQ3UT_XUrYMHwZehefP1rcdfx",
   "title": "Baroon",
   "client": "Baroon",
   "year": 2024,
   "type": "Packaging",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1H5Zu_bVQRbNWGochXSmC2Er8reHtH2F1",
   "title": "Baroon — Menu",
   "client": "Baroon",
   "year": 2024,
   "type": "Menu",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "image",
   "img": "assets/work/samy-salem-rollup/rollup.webp",
   "cover": "assets/covers/samy-salem-rollup.webp",
   "title": "Samy Salem — Event Roll-up · رول أب",
   "client": "Samy Salem",
   "type": "Print · roll-up banner",
   "added": "2026-12-13T12:27Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1L7aK_UR-ufYuHaj4BObmfPmh6fXkq-64",
   "title": "Sukoon Al Mabani — Sokoon 118",
   "client": "Sukoon Al Mabani",
   "year": 2025,
   "type": "Real-estate campaign",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "17oemhSMNbioLwDQwpC1bFlT0oJsnBBDi",
   "title": "Sukoon Al Mabani — Sokoon Al-Hamra 119",
   "client": "Sukoon Al Mabani",
   "year": 2025,
   "type": "Brochure",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "13JAursQ13IA2Eg7NT3OqZtswbdfKhQUL",
   "title": "Lem Contracting",
   "client": "Lem Contracting",
   "year": 2025,
   "type": "Company profile",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1JpVjit50X6K_r0wRA_rFc_9WuT4EMfT-",
   "title": "El Yusser",
   "client": "El Yusser",
   "year": 2024,
   "type": "Company profile",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1yTvdHI-AP6pd-46m_jsGJLef_ktf05hc",
   "title": "Aldora",
   "client": "Aldora",
   "year": 2024,
   "type": "Brochure",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1IYCUfsQd93wrZnnhhBezki4vrS-WSFhj",
   "title": "Saudi Sports Academies Forum",
   "client": "Saudi Sports Academies Forum",
   "year": 2025,
   "type": "Event identity",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1J02DhVTi5Pi7L7zP6RxME7E4f8Tv6hAW",
   "title": "4Sure Events",
   "client": "4Sure",
   "year": 2023,
   "type": "Presentation",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1o8pselLWMKlBuR6F1THOhgBfuaEPHMc5",
   "title": "AW Cooling",
   "client": "AW Cooling",
   "year": 2023,
   "type": "Presentation",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "pdf",
   "drive": "1rPlBuG3ytoYvdzY8YymtiTD7yN0jjucS",
   "title": "Aldora — 30% Off Roll-ups",
   "client": "Aldora",
   "year": 2024,
   "type": "Print · roll-up banners",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "link",
   "title": "GODWIT — ITI Graduation",
   "client": "ITI",
   "year": 2022,
   "type": "2D design · Behance",
   "url": "https://www.behance.net/gallery/142124365/ITI-Graduation-Project-(2D-Design-Track)-GODWIT",
   "cover": "assets/covers/behance-godwit.webp",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "link",
   "title": "Otaku Magazine",
   "client": "Personal",
   "year": 2022,
   "type": "Editorial · Behance",
   "url": "https://www.behance.net/gallery/142634833/Otaku-magazine-pamphlet-and-calendar",
   "cover": "assets/covers/behance-otaku.webp",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "link",
   "title": "Grand Egyptian Museum",
   "client": "Self-initiated",
   "year": 2022,
   "type": "Rebranding · Behance",
   "url": "https://www.behance.net/gallery/134937433/Grand-egyptien-museum-rebranding",
   "cover": "assets/covers/behance-gem.webp",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "brand",
   "kind": "link",
   "title": "Nova Medical",
   "client": "Nova Medical",
   "year": 2023,
   "type": "Web design · Behance",
   "url": "https://www.behance.net/gallery/183856723/Nova-Medical-Web-Design-Development",
   "cover": "assets/covers/behance-nova.webp",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/baqiyat-ooh-onsite.mp4",
   "preview": "assets/previews/baqiyat-ooh.mp4",
   "cover": "assets/covers/baqiyat-ooh.webp",
   "title": "We Are the Support — إحنا السند",
   "client": "Al-Baqiyat Al-Salihat",
   "year": 2026,
   "type": "Ramadan OOH campaign · motion",
   "episodes": [
    {
     "label": "On the street",
     "file": "assets/videos/baqiyat-ooh-onsite.mp4"
    },
    {
     "label": "Bridge screen",
     "file": "assets/videos/baqiyat-ooh-bridge.mp4"
    },
    {
     "label": "Vertical screen",
     "file": "assets/videos/baqiyat-ooh-vertical.mp4",
     "ar": 0.562
    }
   ],
   "epsWord": "screens",
   "added": "2026-12-13T11:38Z",
   "added_cuts": 3
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/wededris-aura.mp4",
   "preview": "assets/previews/wededris-aura.mp4",
   "cover": "assets/covers/wededris-aura.webp",
   "title": "Wed Edris — Aura",
   "client": "Wed Edris Perfume",
   "type": "Social motion ad",
   "added": "2026-12-08T16:13Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/sag-royal-club.mp4",
   "preview": "assets/previews/sag-royal-club.mp4",
   "cover": "assets/covers/sag-royal-club.webp",
   "title": "SAG — Royal Club",
   "client": "SAG · Salama Automotive",
   "type": "Social motion ad",
   "added": "2026-12-08T16:13Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/go-green-ev.mp4",
   "preview": "assets/previews/go-green-ev.mp4",
   "cover": "assets/covers/go-green-ev.webp",
   "title": "Go Green — Go Electric",
   "client": "Go Green",
   "type": "Social motion ad",
   "added": "2026-12-08T16:13Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/aldora-salon.mp4",
   "preview": "assets/previews/aldora-salon.mp4",
   "cover": "assets/covers/aldora-salon.webp",
   "title": "Aldora — The Salon",
   "client": "Aldora",
   "type": "Social motion ad",
   "added": "2026-12-08T16:13Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "drive": "1_xOtSHuC9xVavjYccRzKiJuoSVVmSxCt",
   "title": "Akady — Sunrela Sun Routine",
   "client": "Akady",
   "year": 2025,
   "type": "Social motion ad",
   "added": "2026-12-08T11:35Z",
   "file": "assets/videos/akady-sunrela-sun-routine.mp4",
   "preview": "assets/previews/1_xOtSHuC9xVavjYccRzKiJuoSVVmSxCt.mp4",
   "ar": 1.0
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/arabiata-om-ali.mp4",
   "preview": "assets/previews/arabiata-om-ali.mp4",
   "cover": "assets/covers/arabiata-om-ali.webp",
   "title": "Arabiata — Om Ali",
   "client": "Arabiata Kuwait",
   "type": "Social motion ad",
   "added": "2026-12-08T16:13Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/arabiata-reel-rice-pot.mp4",
   "preview": "assets/previews/arabiata-reel-rice-pot.mp4",
   "cover": "assets/covers/arabiata-reel-rice-pot.webp",
   "title": "Arabiata — From the Pot",
   "client": "Arabiata Kuwait",
   "type": "Social motion ad",
   "added": "2026-12-13T11:38Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/arabiata-reel-healthy-life.mp4",
   "preview": "assets/previews/arabiata-reel-healthy-life.mp4",
   "cover": "assets/covers/arabiata-reel-healthy-life.webp",
   "title": "Arabiata — Choose a Healthy Life · اختار حياة هيلثي",
   "client": "Arabiata Kuwait",
   "type": "Social motion ad",
   "added": "2026-12-13T11:38Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/arabiata-reel-game-night.mp4",
   "preview": "assets/previews/arabiata-reel-game-night.mp4",
   "cover": "assets/covers/arabiata-reel-game-night.webp",
   "title": "Arabiata — Game Night",
   "client": "Arabiata Kuwait",
   "type": "Social motion ad",
   "added": "2026-12-13T11:38Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/tbreak-offers.mp4",
   "preview": "assets/previews/tbreak-offers.mp4",
   "cover": "assets/covers/tbreak-offers.webp",
   "title": "T Break — Two Deals",
   "client": "T Break",
   "type": "Social motion ad",
   "added": "2026-12-13T11:38Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/tbreak-surprise-wheel.mp4",
   "preview": "assets/previews/tbreak-surprise-wheel.mp4",
   "cover": "assets/covers/tbreak-surprise-wheel.webp",
   "title": "T Break — Surprise Offers Wheel",
   "client": "T Break",
   "type": "Social motion ad",
   "added": "2026-12-13T11:38Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/sipes-painters.mp4",
   "preview": "assets/previews/sipes-painters.mp4",
   "cover": "assets/covers/sipes-painters.webp",
   "title": "SIPES — Painters Map",
   "client": "SIPES",
   "type": "Social motion",
   "added": "2026-12-08T16:13Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "drive": "1Rp0pK61UTCTznzXGOCZi51938vU7nlzE",
   "preview": false,
   "title": "SIPES — S70 Launch",
   "client": "SIPES",
   "year": 2026,
   "type": "Product launch ad · 0:30",
   "added": "2026-12-12T23:04Z",
   "file": "assets/videos/sipes-s70-launch.mp4",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "drive": "19D30mkKlYUUgMtdhFfWLvXjJGe9p-3Hz",
   "preview": false,
   "title": "SIPES — Back to School",
   "client": "SIPES",
   "year": 2026,
   "type": "Campaign video · 0:51",
   "added": "2026-12-12T23:04Z",
   "file": "assets/videos/sipes-back-to-school.mp4",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "drive": "1qSizKUpEwXIb5aUvRixfCc22j3cDCJq6",
   "preview": false,
   "title": "SIPES — Retro",
   "client": "SIPES",
   "year": 2026,
   "type": "Social ad · 0:41",
   "added": "2026-12-12T23:04Z",
   "file": "assets/videos/sipes-retro.mp4",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/wededris-gift.mp4",
   "preview": "assets/previews/wededris-gift.mp4",
   "cover": "assets/covers/wededris-gift.webp",
   "title": "Wed Edris — Gift Box",
   "client": "Wed Edris Perfume",
   "type": "Social motion ad",
   "added": "2026-12-08T16:13Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/sag-maintenance-km.mp4",
   "preview": "assets/previews/sag-maintenance-km.mp4",
   "cover": "assets/covers/sag-maintenance-km.webp",
   "title": "SAG — Every 10,000 km",
   "client": "SAG · Salama Automotive",
   "type": "Social motion ad",
   "added": "2026-12-08T16:13Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/aldora-recliner.mp4",
   "preview": "assets/previews/aldora-recliner.mp4",
   "cover": "assets/covers/aldora-recliner.webp",
   "title": "Aldora — Lazy Boy",
   "client": "Aldora",
   "type": "Social motion ad",
   "added": "2026-12-08T16:13Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/wededris-national-day.mp4",
   "preview": "assets/previews/wededris-national-day.mp4",
   "cover": "assets/covers/wededris-national-day.webp",
   "title": "Wed Edris — Saudi National Day",
   "client": "Wed Edris Perfume",
   "type": "Social motion ad",
   "added": "2026-12-08T16:13Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/sag-service-center.mp4",
   "preview": "assets/previews/sag-service-center.mp4",
   "cover": "assets/covers/sag-service-center.webp",
   "title": "SAG — Biggest Service Center",
   "client": "SAG · Salama Automotive",
   "type": "Social motion ad",
   "added": "2026-12-08T16:13Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "video",
   "file": "assets/videos/wededris-blend.mp4",
   "preview": "assets/previews/wededris-blend.mp4",
   "cover": "assets/covers/wededris-blend.webp",
   "title": "Wed Edris — Enchanting Blend",
   "client": "Wed Edris Perfume",
   "type": "Social motion ad",
   "added": "2026-12-08T16:13Z",
   "ar": 0.562
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1GsqFwSFuKMyF96fKOLFx0w6hPz7cajTu",
   "title": "Samy Salem — New Year Sweets",
   "client": "Samy Salem",
   "year": 2025,
   "type": "Key visual",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/samy-salem-new-year-sweets.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1TReQfEyMxRvFY69V9XsosxFZOxHlskxY",
   "title": "Aldora — White Friday Dreams",
   "client": "Aldora",
   "year": 2024,
   "type": "Social",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/aldora-white-friday-dreams.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1OyMDAv8BL3wDqjr4EvqZ5CCJo5nYtiv5",
   "title": "SAG — Play Time, Service Time",
   "client": "SAG · Salama Automotive",
   "year": 2024,
   "type": "Social",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/sag-play-time-service-time.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1Uu10uWF7vVvcLXslv3Ynwts7Hu4L89V3",
   "title": "SAG — Open 12 Hours a Day",
   "client": "SAG · Salama Automotive",
   "year": 2024,
   "type": "Social",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/sag-open-12-hours-a-day.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1q1_FNeNcz__Cq_Em8En4dTdzz97m0UES",
   "title": "SAG — Drive Safe Checklist",
   "client": "SAG · Salama Automotive",
   "year": 2024,
   "type": "Social",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/sag-drive-safe-checklist.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1-SYI5O4KHRaK7FFxAPcaeReOb0tpwSho",
   "title": "Target — 6 October",
   "client": "Target Digital Solutions",
   "year": 2024,
   "type": "Occasion",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/target-6-october.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1gJ0pV8J_EAS_D_ZDa1XndMjlz5xU_yen",
   "title": "Brown Sofa Chair",
   "client": "Furniture",
   "year": 2024,
   "type": "Product",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/brown-sofa-chair.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1qhDz3pO6dTo8kpD2txBO_gUYWK8OGF_8",
   "title": "Arabiata — The Taste of Eid",
   "client": "Arabiata Kuwait",
   "year": 2024,
   "type": "Occasion",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/arabiata-the-taste-of-eid.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1ZgbLa2WAUw1lC09MLqkH33FKradlzfpj",
   "title": "Arabiata — Eid With Friends",
   "client": "Arabiata Kuwait",
   "year": 2024,
   "type": "Occasion",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/arabiata-eid-with-friends.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1lhak9GE_J9SdzmJA05xTGhyNPISYWMm8",
   "title": "Aldora — Last Year's Prices",
   "client": "Aldora",
   "year": 2024,
   "type": "Key visual",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/aldora-last-year-s-prices.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1aC1QBRpXi8N_kdrOHLg31M62WVUs7sMv",
   "title": "Aldora — What Voids Your Warranty?",
   "client": "Aldora",
   "year": 2024,
   "type": "Key visual",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/aldora-what-voids-your-warranty.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1A4c0YRzfXXTY9aEkmZIwNwgPT7smuFu3",
   "title": "Aldora — Eid Al-Adha",
   "client": "Aldora",
   "year": 2024,
   "type": "Key visual",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/aldora-eid-al-adha.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1aueZSZBHvlhDYG0NvQLfaJ6HMLvQHDSB",
   "title": "Aldora — Hijri New Year 1446",
   "client": "Aldora",
   "year": 2024,
   "type": "Key visual",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/aldora-hijri-new-year-1446.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1KiijRtMy3arXhHaKB6MXriWqSHhiu0o7",
   "title": "SAG — Sham El Nessim",
   "client": "SAG · Salama Automotive",
   "year": 2024,
   "type": "Occasion",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/sag-sham-el-nessim.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1Y5kiDU7Vkg8uMMmaUOSFsSQm1_5zcu8k",
   "title": "Shawarma Loves Company — 10% Off",
   "client": "Shawarma Loves Company",
   "year": 2024,
   "type": "Campaign",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/shawarma-loves-company-10-off.webp"
  },
  {
   "section": "social",
   "kind": "image",
   "drive": "1FX5SVsCDW_GO9yizqxcUKimfa3JApQbz",
   "title": "Daikin — Ramadan at Home",
   "client": "Daikin",
   "year": 2024,
   "type": "Occasion",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/daikin-ramadan-at-home.webp"
  },
  {
   "section": "social",
   "kind": "link",
   "title": "Wed Edris",
   "client": "Wed Edris Perfume",
   "year": 2024,
   "type": "Social visuals · Behance",
   "url": "https://www.behance.net/gallery/189075909/Wed-Edris-Social-Media-Visuals",
   "cover": "assets/covers/behance-wededris.webp",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "social",
   "kind": "link",
   "title": "IRTH Competition",
   "client": "IRTH",
   "year": 2024,
   "type": "Social visuals · Behance",
   "url": "https://www.behance.net/gallery/190215621/IRTH-Competition-Social-Media-Visuals",
   "cover": "assets/covers/behance-irth.webp",
   "added": "2026-12-08T11:35Z"
  },
  {
   "section": "illustration",
   "kind": "image",
   "drive": "1cr54jjraWo4y1Qz2Kh-lagWYjrMWuftP",
   "title": "The Owl Keeper — Character Design",
   "client": "ITI",
   "year": 2023,
   "type": "Characters",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/the-owl-keeper-character-design.webp"
  },
  {
   "section": "illustration",
   "kind": "image",
   "drive": "1cNFSJfcu9Yoa0a5Lqi3ZHgx7qSJFuWwh",
   "title": "The Owl Keeper — Alternate Design",
   "client": "ITI",
   "year": 2023,
   "type": "Characters",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/the-owl-keeper-alternate-design.webp"
  },
  {
   "section": "illustration",
   "kind": "image",
   "drive": "1F9z55Q5QfSjOeuKj9bp7-2Hjnie9ulls",
   "title": "Storm Over the Cliffs — Style Frame",
   "client": "ITI",
   "year": 2023,
   "type": "Style frame",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/storm-over-the-cliffs-style-frame.webp"
  },
  {
   "section": "illustration",
   "kind": "image",
   "drive": "14oXEcnKg83aPn_ftJLtfpZX_b8f-oq-b",
   "title": "Storm Over the Cliffs — Line Sketch",
   "client": "ITI",
   "year": 2023,
   "type": "Style frame",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/storm-over-the-cliffs-line-sketch.webp"
  },
  {
   "section": "illustration",
   "kind": "image",
   "drive": "1HoriosUg-cx1NrWqMQeaCm5oMXHbgaZF",
   "title": "Where the Sword Rests",
   "client": "ITI",
   "year": 2023,
   "type": "Environment · colour & value study",
   "views": [
    {
     "drive": "1HoriosUg-cx1NrWqMQeaCm5oMXHbgaZF",
     "label": "Colour",
     "img": "assets/images/where-the-sword-rests-1.webp"
    },
    {
     "drive": "1vdHaM0ZA0egV9qDnaUjsvm8Xon6-TPP3",
     "label": "Greyscale",
     "img": "assets/images/where-the-sword-rests-2.webp"
    }
   ],
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/where-the-sword-rests.webp"
  },
  {
   "section": "illustration",
   "kind": "image",
   "drive": "18HtJqJHVsoGkzbOyt32dui0e4iN1gP1g",
   "title": "Where the Sword Rests — Thumbnails",
   "client": "ITI",
   "year": 2023,
   "type": "Environment",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/where-the-sword-rests-thumbnails.webp"
  },
  {
   "section": "illustration",
   "kind": "image",
   "drive": "1G2rLwaXuKuFUI_Iva8iggvOFQgM92EOJ",
   "title": "Mary Anning — Storyboard",
   "client": "ITI",
   "year": 2023,
   "type": "Storyboard",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/mary-anning-storyboard.webp"
  },
  {
   "section": "illustration",
   "kind": "image",
   "drive": "1FEWQEGo5WWIlzbXRufjXpXA2qwDTuOLC",
   "title": "The Slowest Blade in the Jungle",
   "client": "Personal",
   "year": 2023,
   "type": "Illustration · colour & value study",
   "views": [
    {
     "drive": "1FEWQEGo5WWIlzbXRufjXpXA2qwDTuOLC",
     "label": "Colour",
     "img": "assets/images/the-slowest-blade-in-the-jungle-1.webp"
    },
    {
     "drive": "19qrke3djYr0IsU9IpoECjknmMMWZ5suD",
     "label": "Greyscale",
     "img": "assets/images/the-slowest-blade-in-the-jungle-2.webp"
    }
   ],
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/the-slowest-blade-in-the-jungle.webp"
  },
  {
   "section": "illustration",
   "kind": "image",
   "drive": "11FQxmaUXD26hZ0jzxqsy3JV2geu-ucnW",
   "title": "The Ful Cart — عربية الفول",
   "client": "Personal",
   "year": 2023,
   "type": "Illustration",
   "added": "2026-12-08T11:35Z",
   "img": "assets/images/the-ful-cart.webp"
  }
 ],
 "clients": [
  {
   "name": "Egyptian Cure Bank",
   "ind": [
    "Healthcare & charity"
   ],
   "logo": "assets/logos/ecb.webp",
   "scale": 1.3,
   "ar": 1.532
  },
  {
   "name": "Al-Baqiyat Al-Salihat",
   "ind": [
    "Healthcare & charity"
   ],
   "logo": "assets/logos/baqiyat.webp",
   "scale": 1.2,
   "ar": 1.739
  },
  {
   "name": "Cure Bank For Kids",
   "ind": [
    "Healthcare & charity"
   ],
   "logo": "assets/logos/cbk.webp",
   "scale": 1.15,
   "ar": 1.497
  },
  {
   "name": "SIPES · SI-TECH",
   "ind": [
    "Retail & FMCG"
   ],
   "logo": "assets/logos/sipes.webp",
   "scale": 1.1,
   "ar": 1.662
  },
  {
   "name": "Cooperation Petroleum",
   "ind": [
    "Energy & logistics"
   ],
   "logo": "assets/logos/cpc.webp",
   "ar": 1.816
  },
  {
   "name": "Maersk",
   "ind": [
    "Energy & logistics"
   ],
   "logo": "assets/logos/maersk.webp",
   "ar": 3.972
  },
  {
   "name": "Target Digital Solutions",
   "logo": "assets/logos/target.webp",
   "ar": 2.186
  },
  {
   "name": "Toyota",
   "ind": [
    "Automotive & EV"
   ],
   "logo": "assets/logos/toyota.webp",
   "ar": 1.368
  },
  {
   "name": "AMTC",
   "ind": [
    "Automotive & EV"
   ],
   "logo": "assets/logos/amtc.webp",
   "ar": 2.887
  },
  {
   "name": "Together For Better Life",
   "ind": [
    "Healthcare & charity"
   ],
   "logo": "assets/logos/tfbl.webp",
   "ar": 1.335
  },
  {
   "name": "Alienz — EV Hub",
   "ind": [
    "Automotive & EV"
   ],
   "logo": "assets/logos/alienz.webp",
   "ar": 1.107
  },
  {
   "name": "General Directorate of Prisons — KSA",
   "ind": [
    "Government"
   ],
   "logo": "assets/logos/saudi-prisons.webp",
   "ar": 0.965,
   "scale": 1.3
  },
  {
   "name": "Ministry of Municipalities and Housing — KSA",
   "ind": [
    "Government"
   ],
   "logo": "assets/logos/momah.webp",
   "ar": 1.485,
   "scale": 1.35
  },
  {
   "name": "Qassim Region Municipality",
   "ind": [
    "Government"
   ],
   "logo": "assets/logos/qassim-amana.webp",
   "ar": 1.21,
   "scale": 1.1
  },
  {
   "name": "Royal Commission for Riyadh City",
   "ind": [
    "Government"
   ],
   "logo": "assets/logos/rcrc.webp",
   "ar": 1.214,
   "scale": 1.15
  },
  {
   "name": "Saudi Sport Show",
   "ind": [
    "Events"
   ],
   "logo": "assets/logos/saudi-sport-show.webp",
   "ar": 1.798
  },
  {
   "name": "TPS Zambia",
   "ind": [
    "Energy & logistics"
   ],
   "logo": "assets/logos/tps-zambia.webp",
   "ar": 1.321
  },
  {
   "name": "Maqam Al Oud",
   "ind": [
    "Beauty & fashion"
   ],
   "logo": "assets/logos/maqam.webp",
   "ar": 0.455
  },
  {
   "name": "Go Green — Go Electric",
   "ind": [
    "Automotive & EV"
   ],
   "logo": "assets/logos/go-green.webp",
   "ar": 1.362
  },
  {
   "name": "Forsa Hayah Foundation",
   "ind": [
    "Healthcare & charity"
   ],
   "logo": "assets/logos/forsa-hayah.webp",
   "ar": 0.819
  },
  {
   "name": "Tiryadh Charitable Association",
   "ind": [
    "Healthcare & charity"
   ],
   "logo": "assets/logos/tiryadh.webp",
   "ar": 3.123,
   "scale": 1.3
  },
  {
   "name": "IRTH Award",
   "ind": [
    "Events"
   ],
   "logo": "assets/logos/irth.webp",
   "ar": 0.82
  },
  {
   "name": "Damascus Records",
   "logo": "assets/logos/damascus-records.webp",
   "ar": 1.0,
   "scale": 1.3
  },
  {
   "name": "Whizz Film",
   "logo": "assets/logos/whizz-film.webp",
   "ar": 2.645
  },
  {
   "name": "Egyptian Society for Industrial Development",
   "ind": [
    "Government"
   ],
   "logo": "assets/logos/esid.webp",
   "ar": 0.809
  },
  {
   "name": "Made in Egypt Gate",
   "ind": [
    "Government"
   ],
   "logo": "assets/logos/made-in-egypt-gate.webp",
   "ar": 1.0
  },
  {
   "name": "Markaship",
   "ind": [
    "Energy & logistics",
    "Retail & FMCG"
   ],
   "logo": "assets/logos/markaship.webp",
   "ar": 2.5
  },
  {
   "name": "ISL Catering",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/isl.webp",
   "ar": 1.016
  },
  {
   "name": "SAG — Salama Automotive Group",
   "ind": [
    "Automotive & EV"
   ],
   "logo": "assets/logos/sag.webp",
   "ar": 0.645
  },
  {
   "name": "EGY Silver",
   "ind": [
    "Beauty & fashion"
   ],
   "logo": "assets/logos/egy-silver.webp",
   "ar": 1.938
  },
  {
   "name": "Meras Developments",
   "ind": [
    "Real estate"
   ],
   "logo": "assets/logos/meras.webp",
   "ar": 2.295
  },
  {
   "name": "Elaf Developments",
   "ind": [
    "Real estate"
   ],
   "logo": "assets/logos/elaf.webp",
   "ar": 1.11
  },
  {
   "name": "Abstract",
   "ind": [
    "Real estate"
   ],
   "logo": "assets/logos/abstract.webp",
   "ar": 1.633
  },
  {
   "name": "Arabiata Kuwait",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/arabiata.webp",
   "ar": 2.839
  },
  {
   "name": "Zabehaty · Oasis Livestock",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/zabehaty.webp",
   "ar": 0.998,
   "scale": 1.3
  },
  {
   "name": "Bardalis Resto Cafe",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/bardalis.webp",
   "ar": 0.981
  },
  {
   "name": "Just Koshari",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/just-koshari.webp",
   "ar": 1.0,
   "scale": 1.3
  },
  {
   "name": "Açaí Vibes",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/acai-vibes.webp",
   "ar": 1.439
  },
  {
   "name": "Samy Salem",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/samy-salem.webp",
   "ar": 4.0
  },
  {
   "name": "Akady",
   "ind": [
    "Beauty & fashion"
   ],
   "logo": "assets/logos/akady.webp",
   "ar": 0.78
  },
  {
   "name": "T Break",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/t-break.webp",
   "scale": 1.3,
   "ar": 0.736
  },
  {
   "name": "Future Commercial Center",
   "ind": [
    "Real estate"
   ],
   "logo": "assets/logos/fcc.webp",
   "ar": 4.828
  },
  {
   "name": "RPC Contracting",
   "ind": [
    "Real estate"
   ],
   "logo": "assets/logos/rpc.webp",
   "ar": 2.814
  },
  {
   "name": "Three Corners Contracting",
   "ind": [
    "Real estate"
   ],
   "logo": "assets/logos/three-corners.webp",
   "ar": 1.773
  },
  {
   "name": "KICE Construction Equipment",
   "ind": [
    "Real estate"
   ],
   "logo": "assets/logos/kice.webp",
   "ar": 0.975
  },
  {
   "name": "Sukoon Al Mabani Real Estate",
   "ind": [
    "Real estate"
   ],
   "logo": "assets/logos/sukoon.webp",
   "ar": 1.049
  },
  {
   "name": "Lem Contracting",
   "ind": [
    "Real estate"
   ],
   "logo": "assets/logos/lem.webp",
   "ar": 1.058
  },
  {
   "name": "Prime L&D",
   "ind": [
    "Education"
   ],
   "logo": "assets/logos/prime-ld.webp",
   "ar": 3.657
  },
  {
   "name": "Target Zone",
   "logo": "assets/logos/target-zone.webp",
   "ar": 1.801
  },
  {
   "name": "Happy Home Academy",
   "ind": [
    "Education"
   ],
   "logo": "assets/logos/happy-home.webp",
   "ar": 0.859
  },
  {
   "name": "Cairo Gourmet",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/cairo-gourmet.webp",
   "ar": 1.25
  },
  {
   "name": "Mood — Where Rome Meets the Nile",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/mood.webp",
   "ar": 2.642
  },
  {
   "name": "Eighty Four Kitchen",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/eighty-four.webp",
   "ar": 2.213
  },
  {
   "name": "Ashtar Resto Cafe",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/ashtar.webp",
   "ar": 1.538
  },
  {
   "name": "Rewired to Grow",
   "ind": [
    "Education"
   ],
   "logo": "assets/logos/rewired.webp",
   "ar": 3.111
  },
  {
   "name": "Areej Furniture",
   "ind": [
    "Retail & FMCG"
   ],
   "logo": "assets/logos/areej.webp",
   "ar": 2.059
  },
  {
   "name": "Daikin",
   "ind": [
    "Retail & FMCG"
   ],
   "logo": "assets/logos/daikin.webp",
   "ar": 3.602
  },
  {
   "name": "Shiny Smile Dental Clinic",
   "ind": [
    "Healthcare & charity"
   ],
   "logo": "assets/logos/shiny-smile.webp",
   "ar": 1.019
  },
  {
   "name": "Padel Zero",
   "ind": [
    "Sports"
   ],
   "logo": "assets/logos/padel-zero.webp",
   "ar": 1.834
  },
  {
   "name": "Up Towels",
   "ind": [
    "Retail & FMCG"
   ],
   "logo": "assets/logos/up-towels.webp",
   "ar": 1.252
  },
  {
   "name": "Sevecen Toys",
   "ind": [
    "Retail & FMCG"
   ],
   "logo": "assets/logos/sevecen.webp",
   "ar": 1.067
  },
  {
   "name": "OneCon",
   "logo": "assets/logos/onecon.webp",
   "ar": 0.892
  },
  {
   "name": "PAT",
   "ind": [
    "Beauty & fashion"
   ],
   "logo": "assets/logos/pat.webp",
   "ar": 0.88
  },
  {
   "name": "Shrubs — Creative Woodenwork",
   "ind": [
    "Retail & FMCG"
   ],
   "logo": "assets/logos/shrubs.webp",
   "ar": 0.825
  },
  {
   "name": "Aubusson Design",
   "ind": [
    "Real estate"
   ],
   "logo": "assets/logos/aubusson.webp",
   "ar": 1.505
  },
  {
   "name": "Fitova",
   "ind": [
    "Beauty & fashion"
   ],
   "logo": "assets/logos/fitova.webp",
   "ar": 2.187
  },
  {
   "name": "Palestine Drinks",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/palestine-cola.webp",
   "ar": 2.623
  },
  {
   "name": "SAGmatics",
   "ind": [
    "Automotive & EV"
   ],
   "logo": "assets/logos/sagmatecs.webp",
   "ar": 4.211
  },
  {
   "name": "Mohamed Abdel Maaboud",
   "ind": [
    "Education"
   ],
   "logo": "assets/logos/abdel-maaboud.webp",
   "scale": 1.15,
   "ar": 1.499
  },
  {
   "name": "Scale",
   "logo": "assets/logos/scale.webp",
   "ar": 2.179
  },
  {
   "name": "Base",
   "logo": "assets/logos/base.webp",
   "ar": 3.353
  },
  {
   "name": "Baroon",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/baroon.webp",
   "ar": 2.882
  },
  {
   "name": "24 Clinic",
   "ind": [
    "Healthcare & charity"
   ],
   "logo": "assets/logos/24-clinic.webp",
   "ar": 4.48
  },
  {
   "name": "4Sure Events",
   "ind": [
    "Events"
   ],
   "logo": "assets/logos/4sure.webp",
   "ar": 2.039
  },
  {
   "name": "Aldora",
   "ind": [
    "Retail & FMCG"
   ],
   "logo": "assets/logos/aldora.webp",
   "ar": 4.638
  },
  {
   "name": "Qaid",
   "ind": [
    "Retail & FMCG"
   ],
   "logo": "assets/logos/qaid.webp",
   "ar": 2.188
  },
  {
   "name": "Abo El Seed",
   "ind": [
    "Food & hospitality"
   ],
   "logo": "assets/logos/abo-el-seed.webp",
   "ar": 0.859
  },
  {
   "name": "Valore",
   "ind": [
    "Beauty & fashion"
   ],
   "logo": "assets/logos/valore.webp",
   "ar": 1.0
  },
  {
   "name": "Bella",
   "ind": [
    "Beauty & fashion"
   ],
   "logo": "assets/logos/bella.webp",
   "ar": 2.617
  },
  {
   "name": "7areef",
   "logo": "assets/logos/7areef.webp",
   "ar": 2.514
  },
  {
   "name": "Aura",
   "ind": [
    "Beauty & fashion"
   ],
   "logo": "assets/logos/aura.webp",
   "scale": 0.85,
   "ar": 2.557
  },
  {
   "name": "Coral",
   "ind": [
    "Beauty & fashion"
   ],
   "logo": "assets/logos/coral.webp",
   "scale": 0.85,
   "ar": 2.902
  },
  {
   "name": "Wed Edris Perfume",
   "ind": [
    "Beauty & fashion"
   ],
   "logo": "assets/logos/wed-edris.webp",
   "ar": 1.011
  },
  {
   "name": "POA — Piece of Art",
   "logo": "assets/logos/poa.webp",
   "ar": 0.874
  },
  {
   "name": "Nexus Alliance Solutions",
   "logo": "assets/logos/nexus.webp",
   "ar": 3.153,
   "scale": 1.15
  }
 ]
};
