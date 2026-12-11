// INABA LOG — factual game reference data; see SOURCES.md.
const quests=[
 [
  1,
  "Who's the Riddle Master!?",
  "2011-04-18",
  "School 3F · Funky Student",
  "Quiz: Group A; Top 6 Flag Colors",
  "3 Chest Keys",
  [],
  [],
  "",
  ""
 ],
 [
  2,
  "The Girl on the Rooftop",
  "2011-04-25",
  "Class 2-2 · boy",
  "Ask rooftop girl about hobbies on 3 separate days",
  "Goho-M",
  [],
  [],
  "",
  ""
 ],
 [
  3,
  "Acquire Mori Ranmaru Shochu",
  "2011-05-01",
  "Floodplain · man",
  "Inspect table at former liquor store in TV World",
  "¥4,000",
  [],
  [],
  "",
  ""
 ],
 [
  4,
  "Acquire an Angel Statue",
  "2011-05-02",
  "Class 2-2 · timid girl",
  "Angel Statue: Avenger Knight, Castle 5–7F",
  "3 Chest Keys",
  [],
  [],
  "",
  ""
 ],
 [
  5,
  "Acquire a Demon Statue",
  "2011-05-02",
  "School 2F · shady boy",
  "Demon Statue: Magical Magus, Castle 5–7F",
  "3 Dokudami Tea",
  [],
  [],
  "2011-08-31",
  "After accepting, obtain a Demon Statue from Magical Magus in Yukiko's Castle 5–7F and return it to the shady boy in School 2F for 3 Dokudami Tea. Expiry evidence conflicts: hXcHector says complete before August 31, while the Megami Tensei Wiki request page lists the request as available only through July 26. If already accepted, August 31 is the later source's last-safe completion date; if not accepted, check the in-game request board rather than assuming it can still be started."
 ],
 [
  6,
  "Acquire a Ritz Wire",
  "2011-05-02",
  "Practice building 1F · boy",
  "Ritz Wire: Heat Balance, Castle 5–7F",
  "Olympic Tape",
  [],
  [],
  "",
  ""
 ],
 [
  7,
  "I Wish for Love",
  "2011-05-06",
  "Shrine → school 1F",
  "Read letter; speak to girl on three days; say you read it",
  "Hermit rank up",
  [],
  [],
  "",
  "Fox"
 ],
 [
  8,
  "I Wish I Didn't Crave Snacks",
  "2011-05-06",
  "Shrine → south shopping street",
  "Get Meat Gum from Chie; give to woman; report to Fox",
  "Hermit rank up",
  [
   7
  ],
  [],
  "",
  "Fox"
 ],
 [
  9,
  "We Wish Our Dog Would Return",
  "2011-05-06",
  "Shrine → riverbank",
  "Approach lost dog on separate days, then give Steak Skewer",
  "Hermit rank up",
  [
   8
  ],
  [],
  "",
  "Fox"
 ],
 [
  10,
  "I Wish I Had Friends",
  "2011-05-06",
  "Shrine → floodplain",
  "Give boy shopping-program sticker; ask Nanako for another",
  "Hermit rank up",
  [
   9
  ],
  [],
  "",
  "Fox"
 ],
 [
  11,
  "I Wish My Life Had Meaning Again",
  "2011-05-06",
  "Shrine → north shopping street",
  "Build man's model at home across 3 evenings",
  "Hermit rank up",
  [
   10
  ],
  [],
  "",
  "Fox"
 ],
 [
  12,
  "I Wish I Was Better at Speaking",
  "2011-05-06",
  "Shrine → school roof",
  "Three conversations; Understanding, Expression and Courage rank 3 needed",
  "Hermit rank up",
  [
   11
  ],
  [],
  "",
  "Fox"
 ],
 [
  13,
  "I Wish I Didn't Fear Cats",
  "2011-05-06",
  "Shrine → floodplain",
  "Introduce man to house cat; bring Red Goldfish",
  "Hermit rank up",
  [
   12
  ],
  [],
  "",
  "Fox"
 ],
 [
  14,
  "I Wish My Wallet Would Return",
  "2011-05-06",
  "Shrine → floodplain",
  "Search bushes near river stairs and near shrine; return wallet",
  "Hermit rank up",
  [
   13
  ],
  [],
  "",
  "Fox"
 ],
 [
  15,
  "The Shichiri Beach Guardian",
  "2011-05-06",
  "Shrine → riverbank old man",
  "Catch river Guardian; obtain sea rod; catch Sea Guardian",
  "Hermit rank up",
  [
   14
  ],
  [
   "Beach"
  ],
  "",
  "Fox"
 ],
 [
  16,
  "Desk Refurbishing",
  "2011-05-18",
  "Practice building 2F · student",
  "Fitting Board: Laughing Table, Castle 5–7F",
  "5 Royal Jelly",
  [],
  [],
  "",
  ""
 ],
 [
  17,
  "Extracurricular Activities",
  "2011-05-18",
  "School 2F · Ms. Sofue",
  "Suspicious Pole: Trance Twins, Castle 3–5F",
  "2 Pulsating Stone",
  [],
  [],
  "",
  ""
 ],
 [
  18,
  "Book Exchange",
  "2011-05-23",
  "South shopping street · reader",
  "Give Peach Seed (dungeon chest)",
  "The Gentle Way",
  [],
  [],
  "",
  ""
 ],
 [
  19,
  "Tissue Distribution Agent",
  "2011-06-11",
  "Okina · cinema worker",
  "Distribute tissues around plaza",
  "¥5,000",
  [],
  [
   "Okina"
  ],
  "",
  ""
 ],
 [
  20,
  "Please Feed the Cat",
  "2011-06-03",
  "South shopping street · reader",
  "Feed floodplain cat a fish; return to reader",
  "The Punk's Way",
  [
   18
  ],
  [],
  "",
  ""
 ],
 [
  21,
  "Feed the Cat",
  "2011-06-03",
  "Floodplain · cat",
  "Feed cat fish until satisfied",
  "Antibiotic Gel",
  [
   20
  ],
  [],
  "",
  ""
 ],
 [
  22,
  "Cat Needs Food Badly",
  "2011-06-03",
  "Floodplain · cat",
  "Feed cat repeatedly; larger fish may help",
  "Soma",
  [
   21
  ],
  [],
  "",
  ""
 ],
 [
  23,
  "Acquire an Old Key",
  "2011-06-05",
  "Floodplain · old woman",
  "Old Key: Bribed Fuzz, Bathhouse 1–2F",
  "Knowledge + Courage",
  [],
  [],
  "",
  ""
 ],
 [
  24,
  "Acquire Coal",
  "2011-06-05",
  "North shopping street · old man",
  "Coal: Selfish Basalt, Bathhouse 5–6F",
  "¥15,000",
  [],
  [],
  "",
  ""
 ],
 [
  25,
  "100% Inaba-Grown Cabbage",
  "2011-06-05",
  "Junes · housewife",
  "Grow and deliver 3 Hiranya Cabbages",
  "Sharp Shovel",
  [],
  [
   "Garden"
  ],
  "",
  "Date conflict: Neoseeker, the Golden calendar, GameFAQs Activities (Vita), hXcHector and other walkthroughs list June 5; RPG Site lists June 7 and says Gardening must have been started. June 5 is the current candidate based on the larger source set; check the quest giver and preserve June 7 as the alternative."
 ],
 [
  26,
  "Acquire a Crooked Cross",
  "2011-06-07",
  "Class 2-2 · timid girl",
  "Crooked Cross: Tranquil Idol, Bathhouse 7–8F",
  "3 Ointment",
  [
   4
  ],
  [],
  "",
  ""
 ],
 [
  27,
  "Acquire a Charmed Veil",
  "2011-07-12",
  "Class 2-2 · timid girl",
  "Charmed Veil: Liberating Idol, Marukyu Striptease 5–10F",
  "5 Chest Keys",
  [
   26
  ],
  [],
  "",
  "Complete Quest 26 first. After accepting, obtain the Charmed Veil from Liberating Idols in Marukyu Striptease and return it to the timid student in Classroom 2-2. No August deadline is listed in the consulted Golden quest sources."
 ],
 [
  28,
  "Desk Refurbishing Part 2",
  "2011-06-08",
  "Practice building 2F · student",
  "Reflecting Board: Crying Table, Bathhouse 9–10F",
  "2 Snuff Soul",
  [
   16
  ],
  [],
  "",
  ""
 ],
 [
  29,
  "Acquire a Horn",
  "2011-06-09",
  "South shopping street · housewife",
  "Grand Horn: Grave Beetle, Steamy Bathhouse 9–10F; return to the Housewife in Shopping District South",
  "¥18,000",
  [],
  [],
  "",
  "No prerequisite or deadline is listed in the consulted Golden quest sources. After accepting, defeat Grave Beetles in Steamy Bathhouse 9–10F for a Grand Horn and return it to the Housewife in Shopping District South for ¥18,000. Keep the request marked Accepted/Collected until the hand-in is complete."
 ],
 [
  30,
  "Please Find My Younger Twin",
  "2011-06-09",
  "South shopping street · older twin",
  "Speak to the younger twin at the Samegawa Flood Plain gazebo, then return to the older twin in Shopping District South",
  "5 Goho-M",
  [],
  [],
  "2011-11-16",
  "Quest 35 depends on this request. RPG Site lists a cutoff before November 17 while the Golden quest page says available through November 23; November 16 is a conservative planning target, not a settled universal expiry. Complete the riverbank conversation and report back to the original giver."
 ],
 [
  31,
  "The Cleaning Club's Passion",
  "2011-06-11",
  "School 3F · graduating student",
  "Buy Iai Katana from Daidara; trade it to the Practice Building 2F artisan apprentice for Cleaning Mop; buy Cleaning Uniform at Croco Fur in Okina; show both to the Classroom Building 3F student",
  "Bamboo Broom",
  [],
  [
   "Okina"
  ],
  "",
  "Requires scooter access to Okina and acceptance of the Hospital Janitor job before the Cleaning Uniform can be purchased. The Iai Katana is unlocked by selling six Golden Cloth dropped by Phantom Mage in Yukiko's Castle 5–7F; the apprentice trades it for a Cleaning Mop. Return to the original student with both items. Sources disagree in some older guides about when the costume becomes purchasable; use the in-game shop requirement."
 ],
 [
  32,
  "Acquire Inaba Trout",
  "2011-06-14",
  "Daidara",
  "Catch an Inaba Trout at the river or obtain one from Tanaka's Amazing Commodities (listed offers: June 5 or September 11); deliver it to Daidara",
  "Inaba Trout weapon",
  [],
  [],
  "",
  "No prerequisite or deadline is listed. The dated TV Shopping sources list Inaba Trout on June 5 and September 11; August has no listed Tanaka offer for it, so fishing is the current in-month acquisition route unless the fish is already in inventory. Completing this request is required for Q38 (Harvest Two Types of Corn)."
 ],
 [
  33,
  "Acquire a Silver Lump",
  "2011-06-30",
  "Practice building 1F · boy",
  "Silver Dice, dungeon 3; try 8F first; retain 1 Silver Lump. Golden enemy references list 5–8F and 10F; older quest guides list 6–8F or other bands.",
  "2 Uplifting Radio",
  [
   6
  ],
  [],
  "",
  "Requires Quest 6. Defeat Silver Dice in Marukyu Striptease and retain one Silver Lump for the Practice Building 1F student. Golden enemy references list 5–8F and 10F. Older quest guides list 6–8F, 7–10F or 8–10F; try the shared 8F first. No direct Switch verification."
 ],
 [
  34,
  "Acquire Hard Boots",
  "2011-07-03",
  "South shopping street · reader",
  "Sell 5 Thick Hides from Dancing Hand, Steamy Bathhouse 5–8F to unlock Hard Boots at Daidara; buy and return them to the Avid Reader",
  "Guide to Pests + ¥5,000",
  [
   20
  ],
  [],
  "",
  "Requires Quest 20. Version-specific equipment references distinguish five Thick Hides in Golden from ten in original Persona 4; some Golden quest guides still give ten. After unlocking and purchasing Hard Boots from Daidara, hand them to the Avid Reader outside Yomenaido. The reward is Guide to Pests and ¥5,000."
 ],
 [
  35,
  "Carbon Copy",
  "2011-07-13",
  "Riverbank · younger twin",
  "Flower Brooch: Soul Dancer, dungeon 3, 1–3F",
  "3 Value Medicine",
  [
   30
  ],
  [],
  "2011-11-16",
  "Requires Quest 30. Obtain the Flower Brooch from Soul Dancer in Marukyu Striptease 1–3F and return it to the younger twin at Samegawa Riverbank. RPG Site lists a cutoff before November 17 while the Golden quest page lists availability through November 23; November 16 is the conservative target, not a confirmed universal expiry."
 ],
 [
  36,
  "Carbon Copy Part 2",
  "2011-08-22",
  "Riverbank · younger twin",
  "Leaf Pochette: Blind Cupid, dungeon 4, 3–4F",
  "3 Macca Leaf",
  [
   35
  ],
  [],
  "2011-11-16",
  "Requires Quest 35. Obtain a Leaf Pochette from Blind Cupid in Void Quest and return it to the younger twin at Samegawa Riverbank. Floor range remains disputed: GameFAQs/SteamSolo list 2F–4F, while hXcHector lists 3F–4F; the canonical 3F–4F value is not promoted to a settled fact. November 16 is the conservative target; sources differ on the cutoff."
 ],
 [
  37,
  "Pining For Stylish Formalwear",
  "2011-07-16",
  "Okina · woman",
  "Gentleman's Tux: rare Golden chest in Yukiko's Castle; show it to the woman outside Croco Fur in Okina",
  "3 Royal Jelly",
  [],
  [
   "Okina"
  ],
  "",
  "No quest prerequisite or deadline is listed. Obtain the Gentleman's Tux from a rare Golden chest in Yukiko's Castle, then return to the woman with heavy makeup outside Croco Fur. Some secondary guides also mention a Daidara purchase route; the chest route is the better-supported route retained here."
 ],
 [
  38,
  "Harvest Two Types of Corn",
  "2011-07-25",
  "Daidara",
  "Grow Barrier Corn Seedling at Dojima Residence; harvest 1 Tetracorn and 1 Makaracorn; deliver both to Daidara",
  "Grilled Corn",
  [
   32
  ],
  [
   "Garden"
  ],
  "",
  "Requires Quest 32 (Acquire Inaba Trout). Buy Barrier Corn Seedlings from the Junes housewife, plant them in the garden and harvest both Tetracorn and Makaracorn; the seedling takes about eight days, or seven with Home Gardening read. Return both items to Daidara. No August deadline is listed."
 ],
 [
  39,
  "Acquire an Eternal Lamp",
  "2011-08-22",
  "Floodplain · old man",
  "Eternal Lamp: Amenti Raven, dungeon 4, 3–4F",
  "¥30,000",
  [],
  [],
  "",
  "After accepting from the Old Man at Samegawa Flood Plain, obtain an Eternal Lamp from Amenti Raven on Void Quest floors 3F–4F. Retain it until returning it to the same giver for ¥30,000. No quest prerequisite or deadline is listed in the consulted Golden sources."
 ],
 [
  40,
  "Acquire Some Fashionable Dishes",
  "2011-08-09",
  "South shopping street · reader",
  "Sky Balance, dungeon 3, 9–10F; retain 3 Fashionable Dishes",
  "Picross Rules! + ¥10,000",
  [
   34
  ],
  [],
  "",
  "Requires Quest 34. Accept from the Avid Reader outside Yomenaido in Shopping District South; collect and retain 3 Fashionable Dishes from Sky Balance in Marukyu Striptease 9F–10F, then return all 3 to the same giver for Picross Rules! and ¥10,000. No deadline is listed in the consulted Golden sources; do not sell the dishes before hand-in."
 ],
 [
  41,
  "What Was That in the Movie?",
  "2011-09-02",
  "Okina · film fan",
  "Ask Ms. Sofue on Classroom Building 2F, then return to the Film Buff Girl",
  "Mystical Scarab",
  [],
  [
   "Okina"
  ],
  "",
  "Unlock Okina City through scooter progression. Accept from the Film Buff Girl outside 30 Frame, ask Ms. Sofue, then return to the giver for the Mystical Scarab. No deadline is listed."
 ],
 [
  42,
  "Riddle Senpai Returns!",
  "2011-09-02",
  "School 3F · Funky Student",
  "Answers: Group A; Human Motion; Group B; Indefinite Articles",
  "Snuff Soul",
  [
   1
  ],
  [],
  "",
  "Requires Quest 1. Speak to the Funky Student on Classroom Building 3F and give the four answers in order for a Snuff Soul. No deadline is listed."
 ],
 [
  43,
  "Experiments in Telepathy",
  "2011-09-05",
  "South shopping street · older twin",
  "Relay the message to the Younger Twin at Samegawa Riverbank, then return to the Older Twin",
  "5 Dokudami Tea",
  [
   30
  ],
  [],
  "2011-11-16",
  "Conservative target: complete by November 16. RPG Site and GameRiv say before November 17; the Golden quest page lists availability through November 23. Return to the Older Twin for 5 Dokudami Tea."
 ],
 [
  44,
  "Extracurricular Activities Part 2",
  "2011-09-20",
  "School 2F · Ms. Sofue",
  "Culurium from Steel Machine in Void Quest (8–9F; some sources list 9–10F)",
  "2 Mystical Scarab",
  [
   17
  ],
  [],
  "",
  "Requires Quest 17. Accept from Ms. Sofue on Classroom Building 2F; return Culurium for 2 Mystical Scarab. The item is a rare drop, not Steel Machine's ordinary Tungsten; floor-band references differ."
 ],
 [
  45,
  "A Test of Literary Memory",
  "2011-09-26",
  "South shopping street · reader",
  "Answers: Judo medalists' names; How one should live as a punk; 2 pages per pest; Me",
  "Who Am I?",
  [
   40
  ],
  [],
  "",
  "Requires Quest 40. Complete all four answers in order to receive Who Am I? RPG Site and the Books catalogue date the quest to September 26; the Golden Calendar/selected route lists September 27. No deadline is listed."
 ],
 [
  46,
  "Desk Refurbishing Part 3",
  "2011-09-28",
  "Practice building 2F · student",
  "Retain 3 Proof of Passion from Furious Gigas in Secret Laboratory (3–4F; floor detail varies by source)",
  "Bead",
  [
   28
  ],
  [],
  "",
  "Requires Quest 28. Return all 3 Proof of Passion to the Homely Student in Practice Building 2F for a Bead; these are materials, so do not sell them before hand-in. The canonical quest owner uses September 28; the Megami Tensei Wiki lists September 29. No deadline is listed."
 ],
 [
  47,
  "Find Me Something to Wear",
  "2011-10-12",
  "Okina · housewife",
  "Sell 8 Power Rocks from Power Castle, dungeon 5; show Invincible Mini",
  "Disco Fan",
  [],
  [
   "Okina"
  ],
  "",
  "After accepting, sell 8 Power Rocks to Daidara to unlock and buy Invincible Mini, then show it to the housewife in Okina. RPG Site places Power Castle drops on Secret Laboratory floors 4–7; SteamSolo lists B3–7. Quest 51 needs Fine Coal from the same enemy, and RPG Site warns that accepting Quest 51 blocks Quest 47 Power Rock drops. Complete and hand in Quest 47 before accepting Quest 51. Reward-name conflict: RPG Site says Disco Fan; SteamSolo says Juli Fan. Keep the canonical reward label provisional."
 ],
 [
  48,
  "Acquire a Crystal Ball",
  "2011-10-08",
  "School 3F · Ms. Nakayama",
  "Crystal Ball: Constancy Relic, dungeon 5, 1–2F",
  "¥35,000",
  [],
  [],
  "",
  "After accepting, obtain a Crystal Ball from Constancy Relic in Secret Laboratory 1–2F and return it to Ms. Nakayama in Classroom Building 3F for ¥35,000. No prerequisite or deadline is stated in the consulted quest guide."
 ],
 [
  49,
  "Acquire a Training Shell",
  "2011-10-08",
  "School 3F · principal",
  "Training Shell: Wicked Turret, dungeon 5, 7–8F",
  "Diligence + Understanding",
  [],
  [],
  "",
  "After accepting, obtain a Training Shell from Wicked Turret in Secret Laboratory 7–8F and return it to the principal in Classroom Building 3F. Reward raises Diligence and Understanding. No prerequisite or deadline is stated in the consulted quest guide."
 ],
 [
  50,
  "Acquire a High-Speed Gear",
  "2011-10-08",
  "School 1F · girl",
  "High-Speed Gear: Mach Wheel, dungeon 5, 5–6F",
  "3 Physical Mirrors",
  [],
  [],
  "",
  "After accepting, obtain a High-Speed Gear from Mach Wheel in Secret Laboratory 5–6F and return it to the female student in Classroom Building 1F for 3 Physical Mirrors. No prerequisite or deadline is stated in the consulted quest guide."
 ],
 [
  51,
  "Acquire Fine Coal",
  "2011-10-09",
  "North shopping street · old man",
  "Fine Coal: Power Castle, dungeon 5, 3–7F",
  "¥40,000",
  [
   24
  ],
  [],
  "",
  "Requires Quest 24. Obtain Fine Coal from Power Castle in Secret Laboratory; RPG Site lists floors 4–8 while other quest references list 3–7. Return it to the old man in North Shopping District for ¥40,000. Quest 47 also needs a drop from Power Castle; RPG Site says the two requested drops cannot be farmed while Quest 51 is accepted; Quest 51 acceptance blocks Quest 47 Power Rocks. Finish Quest 47's Power Rocks collection and hand-in before accepting Quest 51."
 ],
 [
  52,
  "A Twin's Independence",
  "2011-10-09",
  "Riverbank · younger twin",
  "Branch Headband: Elegant Mother, dungeon 5, 7–8F",
  "Bead Chain",
  [
   36
  ],
  [],
  "2011-11-16",
  "After accepting, obtain a Branch Headband from Elegant Mother in Secret Laboratory B8 and return it to the younger twin at Samegawa Riverbank. Date/prerequisite conflict: RPG Site lists October 9 and Quest 28; Zoel lists October 12; the Golden quest page lists October 13 and Quest 36. RPG Site calls the reward Chain Bead; other records use Bead Chain. RPG Site lists a cutoff before November 17. Conservative target: complete by November 16; this is a last-safe target, not a universal Switch-confirmed expiry. Preserve the source note that complete both branches before attempting Quest 53 if the in-game board requires it."
 ],
 [
  53,
  "Experiments in Telepathy Part 2",
  "2011-10-31",
  "South shopping street · older twin",
  "Talk to both twins to relay messages",
  "3 Super Sonic",
  [
   52
  ],
  [],
  "",
  "After accepting, relay the message between the older twin in Shopping District South and the younger twin at Samegawa Riverbank, following the source-listed return sequence, then report back for 3 Super Sonic. RPG Site lists Quest 52 as the prerequisite; the Golden quest page adds Quest 43. Keep Quest 52 as the tracker prerequisite but check the in-game request board if unavailable. RPG Site gives no separate cutoff; the Golden quest page says available through November 23. The November 16 target belongs to Quest 52's conservative cutoff, not a confirmed Quest 53 deadline."
 ],
 [
  54,
  "Find My Pet",
  "2011-11-01",
  "Okina · worried woman",
  "Buy 3 Steak Skewers; feed the Okina dog on successive days, then wait for it to return before final report",
  "Haikara Shirt",
  [],
  [
   "Okina"
  ],
  "",
  "Zoel, the Golden calendar and RPG Site list November 1; Neoseeker lists November 3, while GameFAQs Activities marks November 6? as uncertain. November 1 remains the strongest earliest-date cross-check."
 ],
 [
  55,
  "Revenge of Riddle Senpai!",
  "2011-11-12",
  "School 3F · Funky Student",
  "Quiz options 2, 3, 3, 2",
  "Chewing Soul",
  [
   47
  ],
  [],
  "",
  "Prerequisite disagreement: Final Weapon, AstraVoy and Megami Tensei Wiki support Quest 42; RPG Site, GameRiv, SteamSolo and Vita-labelled guides support Quest 47. Quest 42 is the current working value, not a settled fact. The tracker retains Quest 47 as a provisional working prerequisite only for legacy provenance; neither value is enforced as a universal gate. Check the in-game request board."
 ],
 [
  56,
  "The Girl on the Rooftop Part 2",
  "2011-11-22",
  "Class 2-2 · boy",
  "Animal Guide: Prime Magus, dungeon 6, 1–2F",
  "Mokoi Doll",
  [
   2
  ],
  [],
  "",
  "Prerequisite disagreement: Zoel, GameFAQs Activities, GameRiv and the Golden quest reference list Quest 2; RPG Site lists Quest 1. The tracker uses Quest 2 as the stronger cross-check."
 ],
 [
  57,
  "Desk Refurbishing Part 4",
  "2011-11-22",
  "Practice building 2F · student",
  "Classy Lumber: Angry Table, dungeon 6, 5–6F",
  "3 Assault Signal", 
  [
   46
  ],
  [],
  "",
  "The tracker retains Assault Signal x3. The latest registered English Steam Community quest table supports this label; RPG Site, GameRiv, hXcHector and TenSquare3 use Fire Signal x3. Preserve the source wording difference and do not assume the names are equivalent. No direct North American Switch capture."
 ],
 [
  58,
  "Acquire an Old Ore",
  "2011-11-22",
  "Practice building 1F · boy",
  "Old Ore: Revelation Pesce, dungeon 6, 6–7F",
  "Spirit Radio",
  [
   33
  ],
  [],
  "",
  "Prerequisite disagreement: RPG Site, GameFAQs Activities, GameRiv and the Golden quest reference list Quest 33; Zoel lists Quest 19. The tracker uses Quest 33 as the stronger cross-check."
 ],
 [
  59,
  "Acquire a Modest Lamp",
  "2011-11-22",
  "Floodplain · old man",
  "Modest Lamp: Phantom Lord, dungeon 6, 3–6F",
  "¥45,000",
  [
   39
  ],
  [],
  "",
  ""
 ],
 [
  60,
  "Acquire Samegawa's Guardian",
  "2012-01-10",
  "Daidara",
  "Deliver river Guardian",
  "Guardian weapon",
  [],
  [
   "Winter"
  ],
  "",
  ""
 ],
 [
  61,
  "Find My Pet Part 2",
  "2012-01-10",
  "Okina · worried woman",
  "Feed riverbank cat 5 different fish across 5 days",
  "Haikara Shirt",
  [
   54
  ],
  [
   "Winter",
   "Okina"
  ],
  "",
  ""
 ],
 [
  62,
  "Extracurricular Activities Part 3",
  "2012-01-10",
  "School 2F · Ms. Sofue",
  "Solemn Machine, dungeon 7, 6F; retain 1 Orichalcum",
  "Silver Tray",
  [
   44
  ],
  [
   "Winter"
  ],
  "",
  "Keep material"
 ],
 [
  63,
  "Acquire Golden Chains",
  "2012-01-10",
  "School 3F · Ms. Nakayama",
  "Minotaur II, dungeon 7, 6F; retain 3 Golden Chains",
  "¥65,000",
  [
   48
  ],
  [
   "Winter"
  ],
  "",
  "Keep material"
 ],
 [
  64,
  "The Riddle Senpai's Encore!",
  "2012-01-10",
  "School 3F · Funky Student",
  "Quiz: Uruguay",
  "3 Soul Food",
  [
   55
  ],
  [
   "Winter"
  ],
  "",
  ""
 ],
 [
  65,
  "Kashiwagi's Special Lesson",
  "2012-01-16",
  "School 1F · teacher",
  "Quiz: Deoxyribonucleic acid; Rabbit",
  "Coronet Armor + Gekkou Uniform",
  [],
  [
   "Winter"
  ],
  "",
  ""
 ],
 [
  66,
  "Show Me Some Cute Slippers",
  "2012-01-17",
  "School 1F · teacher",
  "8 Bloody Hides → Vidar's Boots → apprentice trade for Animal Slippers",
  "Fighter Armor",
  [
   65
  ],
  [
   "Winter"
  ],
  "",
  ""
 ],
 [
  67,
  "Dazzle Me With Animal Paw Gloves",
  "2012-01-18",
  "School 1F · teacher",
  "Trade Guardian for Mondo Stone; exchange with 8 Magatsu Xandrite at pub",
  "Magical Armor + Animal Paw",
  [
   66
  ],
  [
   "Winter"
  ],
  "",
  ""
 ],
 [
  68,
  "Kashiwagi's Special Lesson Part 2",
  "2012-01-19",
  "School 1F · teacher",
  "Quiz: Raster; Latin; Rome",
  "School Swimsuit",
  [
   67
  ],
  [
   "Winter"
  ],
  "",
  ""
 ],
 [
  69,
  "A Student Should Study",
  "2012-01-23",
  "School 3F · principal",
  "Quiz: Wind; Upper, middle and lower; 7; Mameluke",
  "Victory Fan",
  [],
  [
   "Winter"
  ],
  "",
  ""
 ]
 ];

const questDeadlineGuidance={
  5:{kind:"disputed",date:"2011-07-26",acceptanceDate:"2011-07-26",completionDate:"2011-08-31",note:"The Golden quest page reports the request as available through July 26, while hXcHector says to complete it before August 31. These may describe the acceptance window and post-acceptance completion separately. Check the in-game board and active request; this is not a confirmed universal expiry."},
  30:{kind:"recommended",date:"2011-11-16",note:"Conservative completion target supported by guides that say to finish before November 17. Another Golden quest page lists availability through November 23. Treat November 16 as a planning target, not a confirmed hard expiry."},
  35:{kind:"recommended",date:"2011-11-16",note:"Conservative completion target for the twin-request chain; sources differ on the request's availability end. This is not a confirmed hard expiry."},
  36:{kind:"recommended",date:"2011-11-16",note:"Conservative completion target for the twin-request chain; sources differ on the request's availability end. This is not a confirmed hard expiry."},
  43:{kind:"recommended",date:"2011-11-16",note:"Conservative completion target supported by guides that say to finish before November 17. The Golden quest page lists a later availability end. This is not a confirmed hard expiry."},
  52:{kind:"recommended",date:"2011-11-16",note:"Conservative completion target supported by RPG Site's before-November-17 warning. The quest's date, prerequisite and reward wording remain disputed. This is not a confirmed hard expiry."}
};
const questPracticalGuidance={
  20:{steps:["Complete Q18 and accept from the Avid Reader outside Yomenaido in Shopping District South.","Catch a fish at Samegawa River or use a registered Tanaka offer; feed the cat, then report to the reader in Shopping District South.","Keep this first feeding separate from later Q21 and Q22 stages."],caveat:"A fixed total is not established for this stage. Do not assume a fish is already in inventory.",sourceLabel:"RPG Site / GameRiv quest guides",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  21:{steps:["Complete Q20, then check the cat at Samegawa Flood Plain for the next request stage.","Continue feeding with fish obtained by fishing or from Tanaka's Amazing Commodities; return when the request condition is met."],caveat:"Antibiotic Gel is the supported English item name; Heal Jelly is consistent with the Japanese item name rendered literally. Some quest guides still use Heal Jelly; no separate Golden item established. Feeding count remains disputed.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  22:{steps:["Complete Q21, then continue the cat-feeding request at Samegawa Flood Plain.","Use fish from Samegawa River or a registered TV Shopping offer; return after the required progress."],caveat:"Counts conflict: sources describe seven feeds, nineteen fish, or an initial trigger fish plus nineteen more; some sources say a Guardian counts as five. Consumption/reuse is unproven.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  23:{steps:["Accept from the old woman at Samegawa Flood Plain.","Defeat Bribed Fuzz in Steamy Bathhouse floors 1–2 until one Old Key is obtained.","Return the Old Key to the original giver."],caveat:"Floor band is guide-reported; no drop rate or guaranteed drop condition is established.",sourceLabel:"RPG Site / GameRiv quest guides",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  24:{steps:["Accept from the old man in Shopping District North.","Defeat Selfish Basalt in Steamy Bathhouse around floors 5–6 and retain one Coal.","Return Coal to the giver. Q24 is a prerequisite for the later Q51 route."],caveat:"Floor descriptions differ slightly. Finish Q47's Power Rock collection and hand-in before accepting Q51.",sourceLabel:"RPG Site / GameRiv quest guides",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  25:{steps:["Confirm Gardening is available and check the Junes housewife; June 5 is the working opportunity, while RPG Site lists June 7 and says Gardening must have started.","Obtain Hiranya Cabbage seedling(s), plant at Dojima Residence and harvest three Hiranya Cabbages.","Deliver all three crops to the Junes housewife for Sharp Shovel."],caveat:"Earliest availability is disputed (June 5 vs June 7). Exact seedling count/yield is not established. Gardening is a player-confirmed access gate.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  26:{steps:["Complete Q4 before accepting from the timid student in Classroom 2-2.","Defeat Tranquil Idol in Steamy Bathhouse floors 7–8 to obtain one Crooked Cross.","Return it for three Ointment."],caveat:"Q4 is a quest prerequisite, separate from the dungeon drop route.",sourceLabel:"RPG Site / GameRiv quest guides",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  27:{steps:["Complete Q26 first; check the timid student in Classroom 2-2 from the July 12 working date.","Defeat Liberating Idol in Marukyu Striptease floors 5–10 for one Charmed Veil.","Return the Charmed Veil for five Chest Keys."],caveat:"July 12 is guide-reported; no hard expiry is established.",sourceLabel:"RPG Site / GameRiv quest guides",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  28:{steps:["Complete Q16 before accepting from the student in Practice Building 2F.","Defeat Crying Table in Steamy Bathhouse floors 9–10 for one Reflecting Board.","Return only the Reflecting Board to the giver; two Snuff Soul are the working reward, not required items."],caveat:"The Reflecting Board is the only requested item. Guides differ on the reward quantity; two Snuff Soul is the working value.",sourceLabel:"RPG Site / GameRiv quest guides",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  29:{steps:["Accept from the housewife in Shopping District South.","Defeat Grave Beetle in Steamy Bathhouse floors 9–10 until one Grand Horn is obtained.","Return it for ¥18,000."],caveat:"No prerequisite or deadline is established in consulted Golden guides; absence is not proof none exists.",sourceLabel:"RPG Site / GameRiv quest guides",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  30:{steps:["Accept from the older twin in Shopping District South.","Speak with the younger twin at the Samegawa Flood Plain gazebo.","Return to the original giver; Q35 later depends on Q30."],caveat:"Interaction chain, not an item hand-in. November 16 is a conservative completion target for this request and the related chain, not a verified hard expiry.",sourceLabel:"RPG Site / GameRiv quest guides",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  31:{steps:["Accept from the graduating student in School 3F.","Defeat Phantom Mage in Yukiko's Castle floors 5–7 and collect six Golden Cloth; sell them to Daidara to unlock Iai Katana, buy it, then trade it to the Practice Building 2F apprentice for Cleaning Mop.","Separately unlock scooter access to Okina and accept the Hospital Janitor job before purchasing Cleaning Uniform at Croco Fur.","Return both items for Bamboo Broom."],caveat:"The two item paths are separate. The job/Okina gates apply to the uniform purchase; shop dialogue is not proof of purchasable stock. Platform-labelled guides disagree on stock timing.",sourceLabel:"RPG Site / GameRiv quest guides",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  32:{steps:["Check Daidara from the June 14 working date; first-availability sources differ between June 14 and June 19.","Obtain one Inaba Trout by fishing at Samegawa River or from a separately dated Tanaka offer (June 5 or September 11 in indexed offers).","Deliver the trout to Daidara. Complete Q32 before attempting Q38."],caveat:"TV Shopping stock dates are not quest acceptance dates. The June 14 vs June 19 conflict remains; Stock quantity/repeatability is not established.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  33:{steps:["Complete Q6 first; check the Practice Building 1F student on the June 30 working date.","Defeat Silver Dice in Marukyu Striptease and retain one Silver Lump.","Return the reserved Lump; only sell additional Lumps if separately pursuing Daidara's equipment unlock."],caveat:"Try 8F first: it overlaps the guide ranges. Golden enemy references list 5–8F and 10F; older bands differ. Reserve the quest Lump; four extra unlock equipment.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  34:{steps:["Complete Q20 first; accept from the Avid Reader outside Yomenaido in Shopping District South from the July 3 working date.","Defeat Dancing Hand in Steamy Bathhouse and collect Thick Hides; sell the working quantity to Daidara to unlock Hard Boots.","Buy Hard Boots and hand them to the Avid Reader for Guide to Pests and ¥5,000."],caveat:"Golden-specific equipment references support five; the original Persona 4 requirement is ten. One Golden guide still lists ten. Check Daidara after five; not directly Switch-tested. Keep material unlock, equipment purchase and hand-in separate.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  35:{steps:["Complete Q30 first; check the younger twin at Samegawa Riverbank from July 13.","Defeat Soul Dancer in Marukyu Striptease floors 1–3 for one Flower Brooch.","Return the Flower Brooch to the younger twin."],caveat:"Reward conflict: RPG Site and Megami Tensei Wiki list Value Medicine ×3; GameRiv lists Emergency Kit ×3. November 16 is conservative; another page lists availability through November 23. Neither is a confirmed universal expiry.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  38:{steps:["Complete Q32 and confirm Gardening access before the crop route.","Buy Barrier Corn Seedling(s) from the Junes housewife and plant at Dojima Residence.","Harvest one Tetracorn and one Makaracorn, then deliver both to Daidara."],caveat:"Seedling count/yield is unresolved. Guides estimate about eight days, or seven with Home Gardening read; planning guidance only, not a guaranteed Switch timer. Leave enough time after the July 25 working date. AstraVoy also lists July 25 (platform unspecified; checked 2026-12-09); the archived July 24 alternative remains unresolved.",sourceLabel:"RPG Site / GameRiv quest guides",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  2:{caveat:"GameRiv reports that the rooftop girl is absent on rainy days. Preserve this as a guide-reported availability condition, not a direct North American Switch confirmation.",sourceLabel:"GameRiv quest guide",sourceUrl:"https://gameriv.com/persona-4-golden-all-side-quests/"},
  7:{steps:["Accept the request at the shrine and take the ema.","Speak with the student in the Classroom Building 1F lobby.","Return on a later day to Classroom Building 2F and report that the letter was read.","Return to the Fox at the shrine to report the completed request."],caveat:"The Fox report uses a time slot. This is a guide-reported route, not direct North American Switch capture.",sourceLabel:"GameRiv quest guide",sourceUrl:"https://gameriv.com/persona-4-golden-all-side-quests/"},
  8:{steps:["Accept the next request from the Fox.","Obtain Meat Gum from Chie.","Deliver the Meat Gum to the woman in the South Shopping District.","Report the result to the Fox."],caveat:"The Fox report uses a time slot.",sourceLabel:"GameRiv quest guide",sourceUrl:"https://gameriv.com/persona-4-golden-all-side-quests/"},
  9:{steps:["Approach the lost dog at Samegawa Riverbank.","Return on a later day and look for the dog in Shopping District North; use the gentle interaction described by the guide.","Continue the later interactions and provide a Beef Skewer when requested.","Report the completed request to the Fox."],caveat:"The guide reports a rainy-day restriction. Preserve it as a source-reported condition, not Switch-confirmed behaviour.",sourceLabel:"GameRiv quest guide",sourceUrl:"https://gameriv.com/persona-4-golden-all-side-quests/"},
  10:{steps:["Speak with the boy at Samegawa Riverbank and choose the response that declines payment.","Obtain the Prize Sticker and Tankiriman Sticker from their respective sources; ask Nanako for the second sticker as indicated by the current quest record.","Deliver both stickers and report to the Fox."],caveat:"The Fox report uses a time slot.",sourceLabel:"GameRiv quest guide",sourceUrl:"https://gameriv.com/persona-4-golden-all-side-quests/"},
  11:{steps:["Speak with the man in Shopping District North.","Complete the model at home across the required three evenings.","Return to the man, then report the completed request to the Fox."],caveat:"The multi-evening work and Fox report are separate stages; reporting uses a time slot.",sourceLabel:"GameRiv quest guide",sourceUrl:"https://gameriv.com/persona-4-golden-all-side-quests/"},
  12:{steps:["Speak with the rooftop girl at school.","Use the two teaching responses listed by the guide.","Return on the next day for the follow-up response.","Report the completed request to the Fox."],caveat:"The guide describes a multi-day sequence. Exact response wording is not reproduced here because the audit records the route but not a fully corroborated prompt transcript.",sourceLabel:"GameRiv quest guide",sourceUrl:"https://gameriv.com/persona-4-golden-all-side-quests/"},
  13:{steps:["Speak with the man about cats in the Floodplain.","Bring the cat from Dojima Residence to the man.","Return on a later day, then provide a Red Goldfish when requested.","Complete the later conversation and report to the Fox."],caveat:"The cat introduction, later return and fish hand-in are separate stages.",sourceLabel:"GameRiv quest guide",sourceUrl:"https://gameriv.com/persona-4-golden-all-side-quests/"},
  14:{steps:["Search beside the riverbank stairs for the Round Wallet and return it to the woman.","Search by the shrine entrance lamp post for the Square Wallet.","Return the second wallet, then report to the Fox."],caveat:"The two wallet searches are separate hand-ins; the Fox report uses a time slot.",sourceLabel:"GameRiv quest guide",sourceUrl:"https://gameriv.com/persona-4-golden-all-side-quests/"},
  15:{steps:["Catch a River Guardian at Samegawa using an Inaba Jewel Beetle caught at night as bait.","Trade the River Guardian with the old man at the riverbank to obtain the Sea Rod.","Use a Genji Beetle caught at night as bait at Shichiri Beach to catch the Sea Guardian.","Complete the hand-in and report to the Fox."],caveat:"Requires Shichiri Beach access. The multi-stage fishing and exchange route is guide-reported; it is not a single fish delivery.",sourceLabel:"GameRiv quest guide",sourceUrl:"https://gameriv.com/persona-4-golden-all-side-quests/"},
  21:{caveat:"Antibiotic Gel is the supported English item name; Heal Jelly is consistent with the Japanese item name rendered literally. Some quest guides still use Heal Jelly; no separate Golden item established. Feeding count remains disputed.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  22:{caveat:"Feeding-count reports conflict. RPG Site says seven feeds; GameRiv describes nineteen fish; the Golden quest page says a Guardian counts as five; AstraVoy describes 20 different days or four Guardian feeds. The 20-fish interpretation is a source-specific working explanation, not a confirmed universal count.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  25:{caveat:"Earliest-date conflict: most reviewed references list June 5, while RPG Site lists June 7 and says Gardening must already have started. June 5 remains the working candidate; check the giver and preserve the alternative. AstraVoy also lists June 5 with Gardening required (platform unspecified; checked 2026-12-09).",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  32:{caveat:"First-availability reports differ between June 14 and June 19. AstraVoy also lists June 14 (platform unspecified; checked 2026-12-09). Fishing and Tanaka's Amazing Commodities are separate acquisition routes; the dated offers currently indexed are June 5 and September 11.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  33:{caveat:"Golden enemy references list 5–8F and 10F; older quest guides differ (6–8F, 8–10F, 7–10F). 8F is the common candidate, not a guaranteed encounter.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  34:{caveat:"Version distinction: Golden equipment references list five, original Persona 4 lists ten. One Golden quest guide gives ten; check stock after five. Floor descriptions remain source-specific.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  35:{caveat:"Reward conflict remains: RPG Site and Megami Tensei Wiki list Value Medicine x3, while GameRiv lists Emergency Kit x3. Megami Tensei Wiki reports availability through November 23 (with a visible date typo); this does not erase the separate conservative November 16 completion target.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  37:{steps:["Obtain a Gentleman's Tux from a rare Golden chest in Yukiko's Castle; the newer route evidence lists chest floors 3F–4F and 7F.","Show the Tux to the woman outside Croco Fur in Okina.","Keep the item route separate from any alternate Daidara-purchase claim."],caveat:"The chest route is better supported in the reviewed evidence. A secondary purchase route remains source-specific.",sourceLabel:"AstraVoy quest reference",sourceUrl:"https://astravoy.net/persona-4-golden/quests"},
  40:{steps:["Complete Quest 34 first.","Accept from the Avid Reader outside Yomenaido in Shopping District South.","Collect and retain three Fashionable Dishes from Sky Balance in Marukyu Striptease 9F–10F.","Return all three dishes to the Avid Reader for Picross Rules! and ¥10,000."],caveat:"RPG Site and stronger Golden references support Fashionable Dishes. GameRiv and QuestCompendium contain alternate item/reward claims; preserve them as outliers.",sourceLabel:"RPG Site quest guide",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  41:{caveat:"Date/prerequisite conflict remains: most inspected Golden guides list September 2; AstraVoy and Final Weapon list August 9 plus Quest 34. September 2 remains the stronger working date; the Quest 34 prerequisite may be copied from Q40. Mystical Scarab is supported by Final Weapon, AstraVoy and Megami Tensei Wiki, despite some guides omitting a reward. Do not silently move the canonical date.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  44:{caveat:"Culurium floor reports vary: Void Quest 8–9F, 9–10F or 10F. Keep the floor band unresolved and source-specific.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  45:{caveat:"First-availability reports differ: RPG Site and book-catalogue references support September 26, while the Golden Calendar / selected route lists September 27. Keep the date provisional.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  46:{steps:["Collect three Proof of Passion from the Secret Laboratory route.","Retain all three until the request hand-in; they are required materials and can be sold accidentally.","Return the three materials to the listed giver."],caveat:"RPG Site identifies Secret Laboratory B4; other references give nearby or broader floor bands. Preserve the floor conflict and the warning not to sell the three required items.",sourceLabel:"RPG Site quest guide",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  47:{steps:["Complete Quest 37, then leave and re-enter Okina; Megami Tensei Wiki reports this as the Q47 activation trigger.","Collect eight Power Rocks from Power Castle in Secret Laboratory.","Sell all eight to Daidara to unlock Invincible Mini, then buy the item.","Show Invincible Mini to the housewife in Okina and complete the hand-in.","Finish the Power Rock collection, purchase and hand-in before accepting Quest 51."],caveat:"Critical drop-lock warning: accepting Quest 51 changes the relevant Power Castle drop and blocks the Power Rock route until Quest 51 is handed in. October 12 is the stronger Q47 date; October 13 remains a source-specific claim. Floor bands differ. Invincible Mini is the requested item, not the reward; RPG Site says Disco Fan while other sources mention Juli Fan as a reward/name.",sourceLabel:"RPG Site quest guide",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  51:{steps:["Complete and hand in Quest 47 before accepting this request.","After accepting, obtain Fine Coal from Power Castle in Secret Laboratory.","Return Fine Coal to the old man in North Shopping District for ¥40,000."],caveat:"The Q47/Q51 drop lock is explicitly reported by RPG Site. Fine Coal floor bands differ (4–8F versus 3–7F). Megami Tensei Wiki lists Q24 as prerequisite; Final Weapon/AstraVoy say Complete Quest 11, which likely uses original Persona 4 numbering for Acquire Coal. Keep Q24 as the stronger Golden working value and preserve the numbering outlier.",sourceLabel:"RPG Site quest guide",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  52:{caveat:"Quest 36 is the stronger working prerequisite, but RPG Site lists Quest 28. Date reports differ (October 9, 12 or 13); reward wording differs between Chain Bead and Bead Chain. The November 16 target is conservative, not a hard expiry.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  53:{steps:["After accepting, relay the message between the older twin in Shopping District South and the younger twin at Samegawa Riverbank.","Follow the source-listed return sequence, then report back to the original giver."],caveat:"First-availability reports differ between October 31 and November 1; Neoseeker mentions November 7 as later route evidence. RPG Site requires Q52; the Golden quest page adds Q43. No separate expiry is established by the inspected English quest guides. Do not inherit Q52's November 16 target.",sourceLabel:"RPG Site quest guide",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  54:{steps:["Accept from the worried woman outside the Okina police station.","Find the dog outside Souzai Daigaku in Okina.","Buy three Steak Skewers from Souzai Daigaku and feed the dog on three separate days.","The Megami Tensei Wiki reports a Rank 5 Understanding gate for the wait interaction; check that condition if the next stage does not appear.","Return to the original woman for the hand-in."],caveat:"The three-visit route is supported by the inspected references. RPG Site describes feeding on successive days; GameRiv specifies three consecutive days. Preserve the stat-gate provenance and do not treat the guide as direct Switch capture.",sourceLabel:"Megami Tensei Wiki quest reference",sourceUrl:"https://www.megatenwiki.com/wiki/Quests_in_Persona_4"},
  55:{caveat:"Prerequisite conflict remains: Quest 42 is supported by Final Weapon, AstraVoy and Megami Tensei Wiki; Quest 47 appears in RPG Site, GameRiv, SteamSolo and Vita-labelled guides. Quest 42 is the current working value, not a settled fact.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  56:{caveat:"Prerequisite reports differ: RPG Site says Q1, while GameRiv and other registered Golden references support Q2. Q2 is the stronger working value. Neoseeker mentions December 8 availability, but does not establish that as the first acceptance date; other guides cluster Q56–59 on November 22.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  57:{caveat:"Reward label conflict remains: Assault Signal x3 is supported by Final Weapon, AstraVoy and Neoseeker; Fire Signal x3 appears in RPG Site, GameRiv and hXcHector. Do not treat the names as interchangeable.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  58:{caveat:"Golden guides support Q33 as the prerequisite; Vita-labelled references list Q19. Floor bands also differ. Q33 is the stronger working prerequisite, not direct Switch confirmation.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  59:{caveat:"Phantom Lord floor reports differ: RPG Site lists Heaven 3–6F, while GameRiv lists 5–6F. Preserve the overlap and the source-specific bands.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  60:{steps:["Use an Inaba Jewel Beetle as bait at Samegawa River to catch the Guardian.","Show the fish to Daidara for the request hand-in.","Keep the bait, fishing location and hand-in stages distinct."],caveat:"Weather/time reports differ: RPG Site gives rainy/December/snow/January-night conditions; GameRiv says rainy day; GameFAQs Vita, Neoseeker and Gameplay.tips explicitly mention rain. Final Weapon, AstraVoy and Megami Tensei Wiki are silent, which does not negate the rain reports. Date claims also conflict: Neoseeker FAQ says December 12, while RPG Site and Final Weapon list January 10. Keep the canonical date and all source-specific claims separate.",sourceLabel:"RPG Site quest guide",sourceUrl:"https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards"},
  61:{steps:["After the preceding pet request, collect five different fish.","Feed the cat on five separate days, one fish per day as described by the two full-list guides.","Complete the final report only after the five-day sequence."],caveat:"The five-day/five-different-fish route is corroborated by AstraVoy and Final Weapon; this remains guide evidence, not direct Switch capture.",sourceLabel:"Final Weapon quest guide",sourceUrl:"https://finalweapon.net/2023/01/18/persona-4-golden-quests-guide/"},
  62:{steps:["Complete Quest 44 first.","Obtain the Solemn Machine from the source-listed Heaven route.","Return the required item to the quest giver."],caveat:"Final Weapon lists floor 6F; AstraVoy lists 5–6F. Neoseeker FAQ says Q62–64 are available December 12, while RPG Site and Final Weapon list January 10. Keep the date and floor claims source-specific.",sourceLabel:"Final Weapon quest guide",sourceUrl:"https://finalweapon.net/2023/01/18/persona-4-golden-quests-guide/"},
  63:{steps:["Complete Quest 48 first.","Collect three Golden Chains from the source-listed dungeon route.","Retain all three until the hand-in."],caveat:"Final Weapon specifies floor 6F; AstraVoy gives 3–6F. Neoseeker FAQ says Q62–64 are available December 12, while RPG Site and Final Weapon list January 10. Preserve the conflict.",sourceLabel:"Final Weapon quest guide",sourceUrl:"https://finalweapon.net/2023/01/18/persona-4-golden-quests-guide/"},
  64:{steps:["Complete Quest 55 first.","Collect the required Uruguay / Soul Food x3 item set listed by the quest record.","Retain the items until the hand-in."],caveat:"Neoseeker FAQ says Q62–64 are available December 12, while RPG Site and Final Weapon list January 10. Keep the source-specific date claims separate; do not move the canonical start date from this FAQ wording alone.",sourceLabel:"Final Weapon quest guide",sourceUrl:"https://finalweapon.net/2023/01/18/persona-4-golden-quests-guide/"},
  65:{caveat:"The late quiz is listed for January 16 and the quest reward is Coronet Armor in the existing Final Weapon route. Keep the exact answer wording tied to the in-game prompt; do not substitute a nearby quiz answer.",sourceLabel:"Final Weapon quest guide",sourceUrl:"https://finalweapon.net/2023/01/18/persona-4-golden-quests-guide/"},
  66:{steps:["Collect eight Bloody Hides and sell them to Daidara to unlock Vidar's Boots.","Buy Vidar's Boots from Daidara.","Trade the boots with the Practice Building apprentice for Animal Slippers.","Show the Animal Slippers to Kashiwagi for the quest hand-in."],caveat:"Keep the material unlock, shop purchase, apprentice exchange and final hand-in separate. Animal Slippers are the requested item, not the quest reward; Final Weapon lists Fighter Armor as the quest reward.",sourceLabel:"Final Weapon quest guide",sourceUrl:"https://finalweapon.net/2023/01/18/persona-4-golden-quests-guide/"},
  67:{steps:["Obtain eight Magatsu Xandrites and a Samegawa Guardian.","Trade the Guardian at Shiroku Pub for a Mondo Stone.","Use the Mondo Stone with the Magatsu Xandrites in the documented exchange route to obtain Animal Paw.","Hand the Animal Paw to Kashiwagi; Magical Armor is the quest reward."],caveat:"Animal Paw is an intermediate exchange item, not a second quest reward. Final Weapon and GameRiv list Magical Armor as the quest reward; keep the hand-in item and reward fields separate.",sourceLabel:"Final Weapon quest guide",sourceUrl:"https://finalweapon.net/2023/01/18/persona-4-golden-quests-guide/"},
  68:{caveat:"The quiz is listed after Q67. First-availability reports differ: RPG Site and Final Weapon list January 18; GameRiv lists January 19. Keep the canonical date provisional.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"},
  69:{caveat:"The quiz is listed for January 23 and Final Weapon lists Victory Fan as the reward. Quiz wording differs across Golden guides: some give the full phrase 'Upper, middle and lower', while others shorten the second answer to 'Upper'. Check the exact in-game prompt and preserve the source wording distinction.",sourceLabel:"Quest research audit",sourceUrl:"https://github.com/smudge3000/p0gger0n1/blob/research/full-game-database-foundation/QUEST_RESEARCH_AUDIT.md"}
};


// Quest-linked item dependencies. These are acquisition edges attached to the
// existing quest records, not a second item catalogue. Quantities describe
// separate hand-in and equipment-unlock uses; do not combine them unless noted.
const questItemDependencies={
  3:{items:[{name:"Mori Ranmaru Shochu",quantity:1,role:"quest pickup",route:"Fixed pickup from the center table in the former liquor store area inside the TV World; return to the riverbank giver.",location:"TV World · Shopping District area",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"}]},
  4:{items:[{name:"Angel Statue",quantity:1,role:"enemy drop",route:"Defeat Avenger Knight.",location:"Yukiko's Castle · floors 6–7 (RPG Site around 7F)",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"The core record has a broader 5–7F band; preserve source-specific floor ranges."}]},
  5:{items:[{name:"Demon Statue",quantity:1,role:"enemy drop",route:"Defeat Magical Magus.",location:"Yukiko's Castle · floors 6–7 (RPG Site around 7F)",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"The core record has a broader 5–7F band. Acceptance and completion windows are separately disputed."}]},
  6:{items:[{name:"Ritz Wire",quantity:1,role:"enemy drop",route:"Defeat Heat Balance.",location:"Yukiko's Castle · floors 6–7 (RPG Site around 7F)",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"}]},
  8:{items:[{name:"Meat Gum",quantity:1,role:"character handoff",route:"Receive from Chie, deliver to the woman in the South Shopping District, then report through the shrine request chain.",location:"Character handoff · South Shopping District",source:"GameRiv",platform:"Golden guide; platform unspecified"}]},
  9:{items:[{name:"Beef Skewer",quantity:1,role:"feeding input",route:"Purchase from Souzai Daigaku and provide during the multi-day dog interaction sequence.",location:"Souzai Daigaku · South Shopping District",source:"GameRiv",platform:"Golden guide; platform unspecified",caveat:"The feeding sequence and rainy-day availability note are separate from the item purchase."}]},
  10:{items:[{name:"Prize Sticker",quantity:1,role:"quest hand-in",route:"Tanaka's Amazing Commodities." ,location:"TV Shopping",source:"GameRiv",platform:"Golden guide; platform unspecified"},{name:"Tankiriman Sticker",quantity:1,role:"quest hand-in",route:"Obtain from Nanako.",location:"Home · Nanako",source:"GameRiv",platform:"Golden guide; platform unspecified"}]},
  11:{items:[{name:"Unfinished Model",quantity:1,role:"multi-evening task object",route:"Complete the model at home across the required evenings, then return it to the giver.",location:"Home · evening task",source:"GameRiv",platform:"Golden guide; platform unspecified"}]},
  13:{items:[{name:"Red Goldfish",quantity:1,role:"quest hand-in",route:"Catch through fishing or use the registered Tanaka offer dated June 5.",location:"Samegawa Flood Plain / TV Shopping",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"The Tanaka stock date is not the quest acceptance date."}]},
  14:{items:[{name:"Round Wallet",quantity:1,role:"location pickup",route:"Search the bushes beside the riverbank stairs.",location:"Samegawa Flood Plain",source:"GameRiv",platform:"Golden guide; platform unspecified"},{name:"Square Wallet",quantity:1,role:"location pickup",route:"Search by the lamp post near the Shrine entrance in Shopping District North.",location:"Shopping District North · Shrine entrance",source:"GameRiv",platform:"Golden guide; platform unspecified"}]},
  15:{items:[{name:"River Guardian",quantity:1,role:"rod exchange input",route:"Catch with Inaba Jewel Beetle bait caught at night; show/trade to the old man at the riverbank for the Sea Rod.",location:"Samegawa River",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Requires night-caught bait; rain is reported as a frequency modifier, not a proven hard gate."},{name:"Sea Guardian",quantity:1,role:"quest catch",route:"Catch using Genji Beetle bait caught at night after obtaining the Sea Rod.",location:"Shichiri Beach",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Requires scooter progression and Shichiri Beach access."}]},
  16:{items:[{name:"Fitting Board",quantity:1,role:"enemy drop",route:"Defeat Laughing Table.",location:"Yukiko's Castle · floors 6–7",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Core record includes a broader floor range; retain source provenance."}]},
  17:{items:[{name:"Suspicious Pole",quantity:1,role:"enemy drop",route:"Defeat Trance Twins.",location:"Yukiko's Castle · RPG Site around 4F; GameRiv 3–5F",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Floor range differs by source."}]},
  18:{items:[{name:"Peach Seed",quantity:1,role:"quest hand-in",route:"Loot from dungeon treasure chests; no fixed floor or guaranteed chest is established.",location:"Dungeon treasure chests",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"}]},
  19:{items:[{name:"Tissues",quantity:1,role:"distribution task supplies",route:"Receive from the worker in front of the Theatre, distribute around the plaza, then report back.",location:"Okina City · Theatre plaza",source:"GameRiv",platform:"Golden guide; platform unspecified",caveat:"Okina scooter access is a separate gate."}]},
  20:{items:[{name:"Fish",quantity:1,role:"feeding input",route:"Catch in the river or purchase from Tanaka's Amazing Commodities; feed the cat.",location:"Samegawa River / TV Shopping",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"The guide does not establish a fixed total for this stage."}]},
  21:{items:[{name:"Fish",quantity:1,role:"repeated feeding input",route:"Catch in the river or purchase from Tanaka's Amazing Commodities; continue feeding the cat.",location:"Samegawa River / TV Shopping",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Required feed count and reward label conflict; do not present a single guaranteed total."}]},
  22:{items:[{name:"Fish",quantity:1,role:"repeated feeding input",route:"Catch in the river or purchase from Tanaka's Amazing Commodities; continue feeding the cat.",location:"Samegawa River / TV Shopping",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Feed counts differ substantially by source; Guardian reuse/consumption is not established."}]},

  1:{items:[],kind:"interaction",caveat:"Quiz request; no item acquisition or hand-in is recorded."},
  2:{items:[],kind:"interaction",caveat:"Multi-day dialogue request; no retained item is recorded."},
  7:{items:[],kind:"interaction",caveat:"The ema is a request trigger, not a retained inventory item."},
  12:{items:[],kind:"interaction",caveat:"Multi-day dialogue/stat-gate request; no retained item is recorded."},
  23:{items:[{name:"Old Key",quantity:1,role:"enemy drop",route:"Defeat Bribed Fuzz.",location:"Steamy Bathhouse · floors 1–2",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"}]},
  24:{items:[{name:"Coal",quantity:1,role:"enemy drop",route:"Defeat Selfish Basalt.",location:"Steamy Bathhouse · around floors 5–6",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"RPG Site gives around 6F; GameRiv gives approximately 5–6F."}]},
  25:{items:[{name:"Hiranya Cabbage",quantity:3,role:"quest crop hand-in",route:"Buy seedling(s) from the Junes housewife, plant in the Dojima Residence garden and harvest three Hiranya Cabbages.",location:"Junes / Dojima Residence garden",source:"RPG Site / GameRiv / registered Golden calendar",platform:"Golden guides; platform unspecified",caveat:"Gardening must be available; earliest date conflict is June 5 vs June 7. Exact seedling count/yield is not established."}]},
  26:{items:[{name:"Crooked Cross",quantity:1,role:"enemy drop",route:"Defeat Tranquil Idol.",location:"Steamy Bathhouse · floors 7–8",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"}]},
  27:{items:[{name:"Charmed Veil",quantity:1,role:"enemy drop",route:"Defeat Liberating Idol.",location:"Marukyu Striptease · floors 5–10",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"}]},
  28:{items:[{name:"Reflecting Board",quantity:1,role:"enemy drop",route:"Defeat Crying Table.",location:"Steamy Bathhouse · floors 9–10",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"}]},
  29:{items:[{name:"Grand Horn",quantity:1,role:"enemy drop",route:"Defeat Grave Beetle.",location:"Steamy Bathhouse · floors 9–10",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"}]},
  30:{items:[],kind:"interaction",caveat:"No retained item is required; this is a multi-location conversation sequence."},

  41:{items:[],kind:"interaction",caveat:"Information relay and return conversation; no item acquisition is recorded."},
  42:{items:[],kind:"interaction",caveat:"Quiz request; no item acquisition is recorded."},
  43:{items:[],kind:"interaction",caveat:"Multi-location dialogue sequence; no item acquisition is recorded."},
  45:{items:[],kind:"interaction",caveat:"Quiz request; no item acquisition is recorded."},
  53:{items:[],kind:"interaction",caveat:"Multi-location dialogue sequence; no item acquisition is recorded."},
  55:{items:[],kind:"interaction",caveat:"Quiz request; no item acquisition is recorded."},
  64:{items:[],kind:"interaction",caveat:"Quiz request; the answer is not an item requirement."},
  65:{items:[],kind:"interaction",caveat:"Quiz request; no item acquisition is recorded."},
  68:{items:[],kind:"interaction",caveat:"Quiz request; no item acquisition is recorded."},
  69:{items:[],kind:"interaction",caveat:"Quiz request; no item acquisition is recorded."},
  31:{items:[{name:"Golden Cloth",quantity:6,role:"Daidara equipment unlock",route:"Sell six to Daidara to unlock the Iai Katana; purchase it, trade it to the apprentice for the Cleaning Mop, and separately purchase the Cleaning Uniform after the Hospital Janitor job gate.",location:"Yukiko's Castle · Phantom Mage; Daidara; Okina · Croco Fur",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Hospital Janitor job and Okina access are separate access gates. Keep the equipment unlock chain distinct from the quest hand-in."}]},
  32:{items:[{name:"Inaba Trout",quantity:1,role:"quest hand-in",route:"Catch by fishing or use a listed Tanaka's Amazing Commodities offer dated June 5 or September 11.",location:"Samegawa River / TV Shopping",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Tanaka stock date is separate from the June 14 working quest date; stock quantity/repeatability is not established."}]},
  33:{items:[{name:"Silver Lump",quantity:1,role:"quest hand-in",route:"Defeat Silver Dice and retain one Lump for the request.",location:"Marukyu Striptease · try 8F first; Golden enemy references 5–8F and 10F",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Older floor bands differ; 8F overlaps. Four extra Silver Lumps unlock Type-98 Gunto separately."},{name:"Silver Lump",quantity:4,role:"equipment unlock",route:"Sell four additional Lumps to Daidara to unlock Type-98 Gunto.",location:"Daidara · requires Silver Dice drops",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Do not sell the one Lump reserved for the quest."}]},
  34:{items:[{name:"Thick Hide",quantity:5,role:"equipment unlock",route:"Sell five to Daidara to unlock Hard Boots; purchase the boots and hand them to the Avid Reader.",location:"Steamy Bathhouse · Dancing Hand; Daidara",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Version-specific equipment references support five in Golden and ten in original Persona 4; check Daidara stock after five."}]},
  35:{items:[{name:"Flower Brooch",quantity:1,role:"enemy drop",route:"Defeat Soul Dancer.",location:"Marukyu Striptease · floors 1–3",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Completion target before November 17 is separate from acceptance window; preserve the later availability claim conflict."}]},
  36:{items:[{name:"Leaf Pochette",quantity:1,role:"enemy drop",route:"Defeat Blind Cupid.",location:"Void Quest · floors 3–4 (some sources 2–4)",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Floor band and deadline semantics remain source-specific."}]},
  37:{items:[{name:"Gentleman's Tux",quantity:1,role:"locked chest pickup",route:"Open a rare Golden chest and show the Tux to the Okina giver.",location:"Yukiko's Castle · rare Golden chest",source:"RPG Site / GameRiv / registered guide cross-check",platform:"Golden guides; platform unspecified",caveat:"Chest route is better supported; alternate Daidara purchase claim is weaker."}]},
  38:{items:[{name:"Barrier Corn Seedling",quantity:"not established",role:"gardening input",route:"Buy from the Junes housewife, plant at Dojima Residence, harvest one Tetracorn and one Makaracorn, and deliver both.",location:"Junes / Dojima Residence garden",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Seedling yield and exact number of seedlings are not proven; approximate growth times are not guaranteed."},{name:"Tetracorn",quantity:1,role:"quest crop",route:"Harvest from the garden after planting Barrier Corn Seedling.",location:"Dojima Residence garden",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"},{name:"Makaracorn",quantity:1,role:"quest crop",route:"Harvest from the garden after planting Barrier Corn Seedling.",location:"Dojima Residence garden",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"}]},
  39:{items:[{name:"Eternal Lamp",quantity:1,role:"enemy drop",route:"Defeat Amenti Raven.",location:"Void Quest · floors 3–4 (nearby floor alternatives reported)",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Floor claims differ; do not collapse source-specific bands."}]},
  40:{items:[{name:"Fashionable Dishes",quantity:3,role:"quest hand-in",route:"Defeat Sky Balance and retain three dishes; return all three to the Avid Reader.",location:"Marukyu Striptease · floors 9–10",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Do not sell to Daidara before hand-in; alternate route claims remain disputed."}]},
  44:{items:[{name:"Culurium",quantity:1,role:"enemy drop",route:"Defeat Steel Machine.",location:"Void Quest · floors 9–10 (other nearby floor claims remain)",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Do not confuse with Tungsten used for Daidara's Great Sword."}]},
  46:{items:[{name:"Proof of Passion",quantity:3,role:"quest hand-in",route:"Defeat Furious Gigas and retain three for the student.",location:"Secret Laboratory · B4",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"},{name:"Proof of Passion",quantity:6,role:"equipment unlock",route:"Sell six additional Proofs to Daidara to unlock Divine Blouse.",location:"Daidara · requires Furious Gigas drops",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"The combined total of nine applies only if both separate goals are pursued and each use consumes the material."}]},
  47:{items:[{name:"Power Rock",quantity:8,role:"equipment unlock",route:"Sell eight to Daidara to unlock Invincible Mini; purchase it and hand/show it to the Okina giver.",location:"Secret Laboratory · Power Castle; Daidara",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Complete this chain before accepting Q51 because Q51 changes the Power Castle drop state."}]},
  48:{items:[{name:"Crystal Ball",quantity:1,role:"enemy drop",route:"Defeat Constancy Relic.",location:"Secret Laboratory · B1–2F",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"}]},
  49:{items:[{name:"Training Shell",quantity:1,role:"enemy drop",route:"Defeat Wicked Turret.",location:"Secret Laboratory · B7–8F",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"}]},
  50:{items:[{name:"High-Speed Gear",quantity:1,role:"enemy drop",route:"Defeat Mach Wheel.",location:"Secret Laboratory · B5–6F",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"}]},
  51:{items:[{name:"Fine Coal",quantity:1,role:"enemy drop",route:"Defeat Power Castle and retain the Fine Coal for the giver.",location:"Secret Laboratory · Power Castle",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Q24 prerequisite. Accepting Q51 changes the Power Castle drop state; finish Q47 first."}]},
  52:{items:[{name:"Branch Headband",quantity:1,role:"enemy drop",route:"Defeat Elegant Mother and return the Branch Headband.",location:"Secret Laboratory · B8",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Prerequisite conflict Q36 vs Q28; date/reward wording and conservative completion target remain disputed."}]},
  54:{items:[{name:"Steak Skewer",quantity:3,role:"feeding inputs",route:"Purchase three at Souzai Daigaku and feed the dog across separate days.",location:"Souzai Daigaku · South Shopping District",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Consecutive versus successive day wording and reported Understanding gate remain source-specific."}]},
  56:{items:[{name:"Animal Guide",quantity:1,role:"enemy drop",route:"Defeat Prime Magus and return the Animal Guide to the student.",location:"Heaven · floors 1–2",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Q2 is the stronger Golden prerequisite; Q1 appears in a Vita-labelled source."}]},
  57:{items:[{name:"Classy Lumber",quantity:1,role:"enemy drop",route:"Defeat Angry Table.",location:"Heaven · floors 5–7",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Reward/task wording differs between Fire Signal and Assault Signal."}]},
  58:{items:[{name:"Old Ore",quantity:1,role:"enemy drop",route:"Defeat Revelation Pesce.",location:"Heaven · floors 6–8",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Q33 is the stronger Golden prerequisite; Q19 appears in Vita-labelled sources."}]},
  59:{items:[{name:"Modest Lamp",quantity:1,role:"enemy drop",route:"Defeat Phantom Lord.",location:"Heaven · RPG Site 3–6F; GameRiv 5–6F",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Floor range conflict remains."}]},
  60:{items:[{name:"Samegawa Guardian",quantity:1,role:"quest fish / Daidara presentation",route:"Catch at Samegawa using Inaba Jewel Beetle bait; present to Daidara.",location:"Samegawa River",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Weather/time/date requirements conflict; fish consumption and repeatability are unresolved."}]},
  61:{items:[{name:"Distinct fish",quantity:5,role:"five-day feeding inputs",route:"Feed the riverbank cat five different fish across five separate days.",location:"Samegawa River / Tanaka's Amazing Commodities (where supported)",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Exact fish roster, alternative acquisition routes and repeatability are not fully reconciled."}]},
  62:{items:[{name:"Orichalcum",quantity:1,role:"quest hand-in",route:"Defeat Solemn Machine and retain one Orichalcum for the giver.",location:"Magatsu Mandala · 6F",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"},{name:"Orichalcum",quantity:4,role:"equipment unlock",route:"Sell four additional Orichalcum to Daidara to unlock Triumph.",location:"Daidara · requires Solemn Machine drops",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Combined total five only if both goals are pursued and each use consumes the material."}]},
  63:{items:[{name:"Golden Chains",quantity:3,role:"quest hand-in",route:"Defeat Minotaur II red shadows and retain three Golden Chains.",location:"Magatsu Mandala · 6F red shadows",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"},{name:"Golden Chains",quantity:4,role:"equipment unlock",route:"Sell four additional Golden Chains to Daidara to unlock Black Targe.",location:"Daidara · requires Minotaur II drops",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Combined total seven only if both goals are pursued and each use consumes the material."}]},
  66:{items:[{name:"Bloody Hide",quantity:8,role:"equipment unlock",route:"Sell eight hides to Daidara to unlock Vidar's Boots; buy the boots and trade them to the apprentice for Animal Slippers.",location:"Heaven · Jotun of Blood (RPG Site 8F; GameRiv 8–9F); Daidara; Practice Building 2F",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Floor band conflict remains; Animal Slippers are the quest hand-in, not the purchased boots."}]},
  67:{items:[{name:"Guardian",quantity:1,role:"exchange input",route:"Trade the Guardian to the Lady in White near the Shrine at night for a Mondo Stone.",location:"Samegawa River / Shopping District North Shrine area",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Guardian identity, consumption and repeatability are not fully established."},{name:"Mondo Stone",quantity:1,role:"exchange input",route:"Obtain by trading a Guardian to the Lady in White near the Shrine at night; then take it to Shiroku Pub at night.",location:"Lady in White near Shrine → Shiroku Pub",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"},{name:"Magatsu Xandrite",quantity:8,role:"exchange input",route:"Combine eight with one Mondo Stone at Shiroku Pub at night to obtain Animal Paw.",location:"Shiroku Pub · night exchange",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"},{name:"Animal Paw",quantity:1,role:"exchange output / hand-in",route:"Exchange one Mondo Stone plus eight Magatsu Xandrite at Shiroku Pub at night; show/hand in to the quest giver.",location:"Shiroku Pub → quest giver",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Reward classification conflicts: some sources list Animal Paw as reward while others treat it as hand-in output and list Magical Armor as reward."}]}
};


// Equipment and exchange outputs remain edges on their originating quest IDs.
questItemDependencies[31].items.push(
 {name:"Iai Katana",quantity:1,role:"purchased equipment",route:"Unlock by selling six Golden Cloth to Daidara, then purchase from Daidara.",location:"Daidara · Shopping District South",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"},
 {name:"Cleaning Mop",quantity:1,role:"apprentice trade output",route:"Trade the Iai Katana to the artisan apprentice in Practice Building 2F.",location:"Practice Building 2F · artisan apprentice",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"},
 {name:"Cleaning Uniform",quantity:1,role:"purchased equipment",route:"Purchase at Croco Fur in Okina after accepting the Hospital Janitor job.",location:"Croco Fur · Okina City",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified",caveat:"Requires Okina access and the Hospital Janitor job; these are not quest-ID prerequisites."}
);
questItemDependencies[34].items.push({name:"Hard Boots",quantity:1,role:"purchased quest hand-in",route:"Purchase from Daidara after selling five Thick Hide; deliver to the Avid Reader.",location:"Daidara · Shopping District South",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"});
questItemDependencies[46].items.push({name:"Divine Blouse",quantity:1,role:"purchased equipment",route:"Purchase from Daidara after selling six additional Proof of Passion materials.",location:"Daidara · Shopping District South",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"});
questItemDependencies[47].items.push({name:"Invincible Mini",quantity:1,role:"purchased quest hand-in",route:"Purchase from Daidara after selling eight Power Rock; hand/show to the Okina giver.",location:"Daidara · Shopping District South",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"});
questItemDependencies[62].items.push({name:"Triumph",quantity:1,role:"purchased equipment",route:"Purchase from Daidara after selling four Orichalcum materials.",location:"Daidara · Shopping District South",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"});
questItemDependencies[63].items.push({name:"Black Targe",quantity:1,role:"purchased equipment",route:"Purchase from Daidara after selling four additional Golden Chains.",location:"Daidara · Shopping District South",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"});
questItemDependencies[66].items.push(
 {name:"Vidar's Boots",quantity:1,role:"purchased equipment",route:"Purchase from Daidara after selling eight Bloody Hide.",location:"Daidara · Shopping District South",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"},
 {name:"Animal Slippers",quantity:1,role:"apprentice trade output / quest hand-in",route:"Trade Vidar's Boots to the apprentice in Practice Building 2F; deliver the resulting Animal Slippers to the quest giver.",location:"Practice Building 2F · apprentice",source:"RPG Site / GameRiv",platform:"Golden guides; platform unspecified"}
);

const cal={};function add(m,rows){rows.forEach((r,i)=>cal[`2011-${m}-${String(i+(m==='05'?23:1)).padStart(2,'0')}`]=r)}
add('05',[
['Cloudy','Q18: exchange a Peach Seed; fridge: ham.','Yosuke, Eri, Adachi*; Chie/Yukiko conditional','Nanako'],['Clear','Sweet and Sour Pork: Potato starch (after rescue).','Yukiko, Strength, Sun','Dojima conditional'],['Clear','Night jobs posted; lunch if prepared.','Yukiko, Marie, Ai*','Nanako'],['Cloudy','Class: Attendance logs. Hospital/tutor unlock.','Yosuke, Yukiko, Chie, Strength, Sun, Ai*, Adachi*','Dojima, hospital, tutor'],['Cloudy','Check Adachi; daycare.','Eri, Ai*','Nanako, hospital, Adachi*'],['Clear','King Frost fusion bonus: Growth 1.','Yosuke, Strength, Eri, Marie','Tutor, Dojima conditional'],['Cloudy','Sports invite (rescue required): Sure → Thanks for Witch Detective. TV shopping.','Sports invite, Yosuke, Marie','Dojima conditional'],['Cloudy','Expired milk: Courage +5, uses evening.','Yukiko, Chie, Eri, Adachi*','Nanako, Adachi*'],['Cloudy','Yakiniku: Use soy sauce (after rescue).','Sun; Chie/Yukiko conditional','Tutor, Dojima conditional']]);
add('06',[
['Cloudy','Do not miss optional shopping with Dojima if available.','Yukiko, Marie, Strength, Ai*','Hospital, shopping'],['Rain','Report completed Fox request; study or Aiya.','Fox, Sun','Nanako, hospital, tutor'],['Rain','Q20; bookstore reader.','Fox','Hospital'],['Rain','Rescue deadline.','Fox / dungeon','Home only'],['Clear','Q23–25; TV shopping. Death unlock condition: Devil 4.','Yosuke, Marie, Adachi*, Death*','Nanako'],['Clear','Pub stock update.','No free afternoon','Dojima'],['Cloudy','Follow scheduled event.','No free afternoon','Nanako, tutor'],['Rain','Q26,28. Class: Balance Beam. Optional Bathhouse boss unlocks.','Fox / dungeon','Unavailable'],['Clear','Scooter, bugs, Emperor unlock; Q29–30.','Yukiko, Chie, Kanji, Strength, Sun, Ai*','Hospital, tutor'],['Rain','Pub stock update.','Fox, Adachi*','Nanako, hospital'],['Cloudy','Q19,31; books: Forever Macho, 100 Ghost Stories, Catching Bugs.','Yosuke, Chie, Kanji, Strength, Eri, Marie, Adachi*','Nanako, tutor'],['Cloudy','Yukiko invitation. Potato salad: Smash while still hot. TV shopping.','Yukiko invite, Marie','Dojima'],['Cloudy','Class: Anaerobics. Frozen banana in fridge.','Yosuke, Yukiko, Chie, Eri','Dojima'],['Rain','Q32.','Fox, Sun','Unavailable'],['Clear','Class: Cheerfulness in a group.','No free afternoon','Nanako, hospital, Adachi* (night)'],['Cloudy','Scheduled event.','No free afternoon','Dojima, hospital, tutor'],['Cloudy','Optional Courage 4 response: Eat it.','Unavailable','Unavailable'],['Clear','Scheduled event.','Unavailable','Home only'],['Cloudy','TV shopping; clothing update.','Yosuke, Kanji, Marie, Death*','Unavailable'],['Cloudy','Class: Meiji. Hanged Man unlocks; wasabi in fridge.','Yosuke, Yukiko, Chie, Eri, Hanged Man*','Check family'],['Rain','Follow game instructions.','Fox, Sun','Home only'],['Cloudy','Scheduled event.','Unavailable','Unavailable'],['Cloudy','Follow game instructions.','Unavailable','Home only'],['Clear','Follow investigation instructions.','Conditional school links','Nanako, hospital'],['Thunder','Next dungeon may be accessible.','Dungeon / Fox','Check home'],['Cloudy','TV shopping.','Yosuke, Marie, Death*, Adachi*','Nanako'],['Clear','Class: Individuality.','Yukiko, Eri, Hanged Man*','Dojima'],['Cloudy','Books: Short on Cash, Expert Fishing.','Adachi*, Chie, Strength, Sun, Hanged Man*','Nanako, tutor'],['Cloudy','Hamburger: Cut a hole and look for juice.','Yukiko, Marie, Strength, Ai*, Hanged Man*','Hospital'],['Cloudy','Class: Pis Pis River; Q33 if Q6 complete.','School links','Hospital, tutor']]);

const schoolAnswers=[
 [
  "2011-04-14",
  "Classroom",
  1,
  2,
  "1 BC",
  "Year before AD 1"
 ],
 [
  "2011-04-18",
  "Classroom",
  1,
  3,
  "Beta",
  "Alphabet roots"
 ],
 [
  "2011-04-20",
  "Classroom",
  1,
  2,
  "Three",
  "Help Yosuke"
 ],
 [
  "2011-04-23",
  "Classroom",
  1,
  4,
  "Tulip mania",
  "Economic bubble"
 ],
 [
  "2011-04-25",
  "Classroom",
  1,
  2,
  "Overcompensation",
  "Muscle growth"
 ],
 [
  "2011-04-25",
  "Cooking",
  1,
  2,
  "Score with a knife",
  "Ginger pork"
 ],
 [
  "2011-04-26",
  "Classroom",
  1,
  3,
  "Marriage numbers",
  "Help Chie"
 ],
 [
  "2011-04-30",
  "Classroom",
  1,
  2,
  "Valles Marineris",
  "Solar system canyon"
 ],
 [
  "2011-05-07",
  "Classroom",
  1,
  4,
  "The moon is beautiful, isn't it?",
  "Natsume translation"
 ],
 [
  "2011-05-09",
  "Exam",
  1,
  2,
  "Overcompensation",
  "Muscle growth"
 ],
 [
  "2011-05-09",
  "Exam",
  2,
  3,
  "1 BC",
  "Year before AD 1"
 ],
 [
  "2011-05-10",
  "Exam",
  1,
  3,
  "Marriage numbers",
  "Number classification"
 ],
 [
  "2011-05-10",
  "Exam",
  2,
  1,
  "Soseki Natsume",
  "Moon translation"
 ],
 [
  "2011-05-11",
  "Exam",
  1,
  4,
  "Pythagoras",
  "Laws and freedom quote"
 ],
 [
  "2011-05-11",
  "Exam",
  2,
  4,
  "Olympus Mons",
  "Solar system mountain"
 ],
 [
  "2011-05-12",
  "Cooking",
  1,
  3,
  "Simmer with a drop lid",
  "Meat stew"
 ],
 [
  "2011-05-24",
  "Cooking",
  1,
  1,
  "Potato starch",
  "Sweet and sour pork"
 ],
 [
  "2011-05-26",
  "Classroom",
  1,
  3,
  "Attendance logs",
  "Pyramid workers"
 ],
 [
  "2011-05-31",
  "Cooking",
  1,
  2,
  "Use soy sauce",
  "Yakiniku"
 ],
 [
  "2011-06-08",
  "Classroom",
  1,
  1,
  "Balance beam",
  "Gymnastics term"
 ],
 [
  "2011-06-12",
  "Cooking",
  1,
  3,
  "Mash while hot",
  "Potato salad"
 ],
 [
  "2011-06-13",
  "Classroom",
  1,
  1,
  "Anaerobics",
  "Sprint exercise"
 ],
 [
  "2011-06-15",
  "Classroom",
  1,
  3,
  "Cheerfulness of a group",
  "Morale"
 ],
 [
  "2011-06-20",
  "Classroom",
  1,
  2,
  "Meiji",
  "Japanese bonus pay"
 ],
 [
  "2011-06-27",
  "Classroom",
  1,
  3,
  "Individuality",
  "Identity"
 ],
 [
  "2011-06-29",
  "Cooking",
  1,
  3,
  "Cut a hole and check the juice",
  "Hamburgers"
 ],
 [
  "2011-06-30",
  "Classroom",
  1,
  2,
  "Pis Pis River",
  "River name"
 ],
 [
  "2011-07-04",
  "Classroom",
  1,
  1,
  "Pascal",
  "Thinking reed"
 ],
 [
  "2011-07-06",
  "Cooking",
  1,
  2,
  "Deep fry them",
  "Daigaku-imo"
 ],
 [
  "2011-07-07",
  "Classroom",
  1,
  3,
  "The U.S. Declaration of Independence",
  "Gakumon no Susume"
 ],
 [
  "2011-07-12",
  "Cooking",
  1,
  3,
  "Vanilla extract",
  "Pudding"
 ],
 [
  "2011-07-13",
  "Classroom",
  1,
  3,
  "Sphenopalatine ganglioneuralgia",
  "Brain freeze"
 ],
 [
  "2011-07-14",
  "Classroom",
  1,
  1,
  "Kuukai",
  "Monk's kanji mistake"
 ],
 [
  "2011-07-14",
  "Cooking",
  1,
  3,
  "Potato starch",
  "Fried chicken"
 ],
 [
  "2011-07-15",
  "Classroom",
  1,
  1,
  "The equator",
  "Typhoon boundary"
 ],
 [
  "2011-07-16",
  "Classroom",
  1,
  1,
  "He has no mustache",
  "King of hearts"
 ],
 [
  "2011-07-19",
  "Exam",
  1,
  3,
  "Cheerfulness in a group",
  "Morale"
 ],
 [
  "2011-07-19",
  "Exam",
  2,
  1,
  "Balance beam",
  "Gymnastics"
 ],
 [
  "2011-07-20",
  "Exam",
  1,
  1,
  "First option (top)",
  "Kobo's kanji mistake"
 ],
 [
  "2011-07-20",
  "Exam",
  2,
  2,
  "Meiji",
  "Bonus pay"
 ],
 [
  "2011-07-21",
  "Exam",
  1,
  3,
  "King of Hearts",
  "Missing mustache"
 ],
 [
  "2011-07-21",
  "Exam",
  2,
  1,
  "Pascal",
  "Thinking reed"
 ],
 [
  "2011-07-22",
  "Exam",
  1,
  3,
  "Pis Pis River",
  "River name"
 ],
 [
  "2011-07-22",
  "Exam",
  2,
  3,
  "The U.S. Declaration of Independence",
  "Gakumon no Susume"
 ],
 [
  "2011-08-26",
  "Homework",
  1,
  2,
  "No",
  "Nanako homework: Do you feel happy when you are alone?"
 ],
 [
  "2011-08-28",
  "Homework",
  1,
  1,
  "Male",
  "Platypus venom"
 ],
 [
  "2011-08-29",
  "Homework",
  1,
  2,
  "It stopped raining by then",
  "Art homework weather"
 ],
 [
  "2011-09-01",
  "Classroom",
  1,
  4,
  "All of the above",
  "Venison"
 ],
 [
  "2011-09-04",
  "Cooking",
  1,
  3,
  "Add soy sauce and mirin",
  "Kinpira"
 ],
 [
  "2011-09-05",
  "Classroom",
  1,
  1,
  "Brisk",
  "Autumn kigo"
 ],
 [
  "2011-09-11",
  "Cooking",
  1,
  2,
  "Thinned eggs",
  "Chakin sushi"
 ],
 [
  "2011-09-17",
  "Classroom",
  1,
  1,
  "40 minutes",
  "Shortest war"
 ],
 [
  "2011-09-20",
  "Classroom",
  1,
  3,
  "A nonagenarian",
  "Age 90–99"
 ],
 [
  "2011-09-21",
  "Cooking",
  1,
  2,
  "Add lots of milk",
  "Vichyssoise"
 ],
 [
  "2011-09-26",
  "Cooking",
  1,
  1,
  "Strain it",
  "Marinated spinach"
 ],
 [
  "2011-09-28",
  "Classroom",
  1,
  3,
  "Throat",
  "Adam's apple"
 ],
 [
  "2011-09-29",
  "Cooking",
  1,
  3,
  "Flour, egg, then panko",
  "Tonkatsu"
 ],
 [
  "2011-10-02",
  "Cooking",
  1,
  1,
  "Mirin, sugar and sake",
  "Kakuni"
 ],
 [
  "2011-10-04",
  "Classroom",
  1,
  1,
  "Tug-of-war",
  "Sport with an anchor"
 ],
 [
  "2011-10-05",
  "Classroom",
  1,
  2,
  "The right edge",
  "Japan on a map"
 ],
 [
  "2011-10-08",
  "Classroom",
  1,
  3,
  "Chicken",
  "Bird and cowardice"
 ],
 [
  "2011-10-11",
  "Classroom",
  1,
  2,
  "Glass jars",
  "Napoleon's invention"
 ],
 [
  "2011-10-12",
  "Classroom",
  1,
  1,
  "Turnips",
  "Early jack-o'-lanterns"
 ],
 [
  "2011-10-12",
  "Cooking",
  1,
  3,
  "High heat",
  "Croquettes"
 ],
 [
  "2011-10-13",
  "Classroom",
  1,
  1,
  "Ojisan",
  "Fish name"
 ],
 [
  "2011-10-14",
  "Exam",
  1,
  3,
  "Throat",
  "Adam's apple"
 ],
 [
  "2011-10-14",
  "Exam",
  2,
  2,
  "The right edge",
  "Japan on map"
 ],
 [
  "2011-10-15",
  "Exam",
  1,
  1,
  "40 minutes",
  "Shortest war"
 ],
 [
  "2011-10-15",
  "Exam",
  2,
  4,
  "All of the above",
  "Venison"
 ],
 [
  "2011-10-17",
  "Exam",
  1,
  1,
  "Black and white bears",
  "Panda name"
 ],
 [
  "2011-10-17",
  "Exam",
  2,
  3,
  "Ostrich",
  "Head in sand"
 ],
 [
  "2011-10-18",
  "Exam",
  1,
  3,
  "Math Girl",
  "Edo math textbook"
 ],
 [
  "2011-10-18",
  "Exam",
  2,
  2,
  "Glass jars",
  "Napoleon"
 ],
 [
  "2011-10-19",
  "Exam",
  1,
  3,
  "Fall",
  "Brisk kigo"
 ],
 [
  "2011-10-19",
  "Exam",
  2,
  1,
  "Plant resin",
  "Dragon's blood"
 ],
 [
  "2011-10-25",
  "Cooking",
  1,
  1,
  "Strong heat from far away",
  "Grilled fish"
 ],
 [
  "2011-11-01",
  "Classroom",
  1,
  1,
  "Geometric shapes",
  "Figure skating"
 ],
 [
  "2011-11-01",
  "Cooking",
  1,
  1,
  "Mix and cook simultaneously",
  "California rolls"
 ],
 [
  "2011-11-04",
  "Classroom",
  1,
  1,
  "A cuckoo",
  "Kanko-dori bird"
 ],
 [
  "2011-11-07",
  "Classroom",
  1,
  4,
  "No country",
  "South Pole"
 ],
 [
  "2011-11-11",
  "Classroom",
  1,
  3,
  "Namib",
  "Welwitschia habitat"
 ],
 [
  "2011-11-17",
  "Classroom",
  1,
  3,
  "Bride ale",
  "Origin of bridal"
 ],
 [
  "2011-11-22",
  "Classroom",
  1,
  3,
  "A book of maps",
  "Atlas"
 ],
 [
  "2011-11-24",
  "Classroom",
  1,
  1,
  "Fibonacci sequence",
  "Number sequence"
 ],
 [
  "2011-11-25",
  "Classroom",
  1,
  2,
  "Khufu",
  "Largest Egyptian pyramid"
 ],
 [
  "2011-11-26",
  "Classroom",
  1,
  4,
  "Mochi",
  "Rice cake"
 ],
 [
  "2011-11-28",
  "Exam",
  1,
  2,
  "Italian food",
  "French cuisine origins"
 ],
 [
  "2011-11-28",
  "Exam",
  2,
  1,
  "Geometric shapes",
  "Figure skating"
 ],
 [
  "2011-11-29",
  "Exam",
  1,
  2,
  "Khufu",
  "Pyramid"
 ],
 [
  "2011-11-29",
  "Exam",
  2,
  2,
  "Atlas",
  "Maps"
 ],
 [
  "2011-11-30",
  "Exam",
  1,
  1,
  "Bridal",
  "Bride ale"
 ],
 [
  "2011-11-30",
  "Exam",
  2,
  1,
  "A cuckoo",
  "Kanko-dori"
 ],
 [
  "2011-12-01",
  "Exam",
  1,
  4,
  "No country",
  "South Pole"
 ],
 [
  "2011-12-01",
  "Exam",
  2,
  1,
  "The Fibonacci sequence",
  "Number sequence"
 ],
 [
  "2011-12-02",
  "Exam",
  1,
  3,
  "Namib",
  "Welwitschia"
 ],
 [
  "2011-12-02",
  "Exam",
  2,
  4,
  "Mochi",
  "Rice cake"
 ],
 [
  "2011-12-09",
  "Classroom",
  1,
  1,
  "Transparent",
  "Polar bear fur"
 ],
 [
  "2011-12-10",
  "Classroom",
  1,
  2,
  "The cross-section",
  "Hair texture"
 ],
 [
  "2011-12-17",
  "Classroom",
  1,
  3,
  "Compassion makes you look better",
  "Classmate asks for help"
 ],
 [
  "2011-12-21",
  "Classroom",
  1,
  3,
  "VII",
  "Classmate asks for help"
 ],
 [
  "2012-01-10",
  "Classroom",
  1,
  1,
  "An orange",
  "Kagami mochi topping"
 ],
 [
  "2012-01-11",
  "Cooking",
  1,
  3,
  "Olive oil",
  "Gyoza"
 ],
 [
  "2012-01-14",
  "Classroom",
  1,
  2,
  "Bury the demons",
  "Toso meaning"
 ],
 [
  "2012-01-16",
  "Cooking",
  1,
  1,
  "Mayonnaise",
  "Mentaiko pasta"
 ],
 [
  "2012-01-19",
  "Classroom",
  1,
  3,
  "Cat",
  "Thai and Vietnamese zodiac"
 ],
 [
  "2012-01-23",
  "Cooking",
  1,
  3,
  "Low heat; do not boil",
  "Oden"
 ],
 [
  "2012-01-25",
  "Classroom",
  1,
  1,
  "Red",
  "European spring snow"
 ],
 [
  "2012-01-26",
  "Cooking",
  1,
  2,
  "Add all the cold milk",
  "Cream stew"
 ],
 [
  "2012-01-30",
  "Classroom",
  1,
  3,
  "Petabyte",
  "After terabyte"
 ],
 [
  "2012-02-01",
  "Classroom",
  1,
  2,
  "White",
  "Original pyramid color"
 ],
 [
  "2012-02-01",
  "Cooking",
  1,
  3,
  "Wrap it tightly",
  "Broiled fish"
 ],
 [
  "2012-02-06",
  "Exam",
  1,
  2,
  "Beta",
  "Alphabet"
 ],
 [
  "2012-02-06",
  "Exam",
  2,
  1,
  "Attendance logs",
  "Pyramid workers"
 ],
 [
  "2012-02-07",
  "Exam",
  1,
  4,
  "Toso",
  "New Year's drink"
 ],
 [
  "2012-02-07",
  "Exam",
  2,
  3,
  "Sphenopalatine ganglioneuralgia",
  "Brain freeze"
 ],
 [
  "2012-02-08",
  "Exam",
  1,
  2,
  "Rabbit",
  "Zodiac"
 ],
 [
  "2012-02-08",
  "Exam",
  2,
  1,
  "Turnips",
  "Jack-o'-lanterns"
 ],
 [
  "2012-02-09",
  "Exam",
  1,
  2,
  "White",
  "Pyramid color"
 ],
 [
  "2012-02-09",
  "Exam",
  2,
  2,
  "The Sahara Desert sand",
  "Red snow"
 ]
];
const examEvents=[["2011-05-12",4,"2011-05-19"],["2011-07-23",4,"2011-07-25"],["2011-10-20",4,"2011-10-24"],["2011-12-03",5,"2011-12-08"],["2012-02-10",5,"2012-02-14"]];
const dailyWeather={"2011-04-11":["Cloudy","Rain"],"2011-04-12":["Cloudy","Cloudy"],"2011-04-13":["Cloudy","Rain"],"2011-04-14":["Rain","Rain"],"2011-04-15":["Rain","Rain"],"2011-04-16":["Rain","Rain"],"2011-04-17":["Clear","Clear"],"2011-04-18":["Clear","Clear"],"2011-04-19":["Cloudy","Cloudy"],"2011-04-20":["Cloudy","Cloudy"],"2011-04-21":["Cloudy","Cloudy"],"2011-04-22":["Cloudy","Cloudy"],"2011-04-23":["Cloudy","Cloudy"],"2011-04-24":["Clear","Clear"],"2011-04-25":["Cloudy","Cloudy"],"2011-04-26":["Cloudy","Rain"],"2011-04-27":["Rain","Rain"],"2011-04-28":["Rain","Rain"],"2011-04-29":["Rain","Rain"],"2011-04-30":["Clear","Clear"],"2011-05-01":["Cloudy","Cloudy"],"2011-05-02":["Rain","Cloudy"],"2011-05-03":["Clear","Clear"],"2011-05-04":["Clear","Clear"],"2011-05-05":["Clear","Clear"],"2011-05-06":["Cloudy","Cloudy"],"2011-05-07":["Thunder","Clear"],"2011-05-08":["Cloudy","Cloudy"],"2011-05-09":["Not indexed (exam)","Not indexed (exam)"],"2011-05-10":["Not indexed (exam)","Not indexed (exam)"],"2011-05-11":["Not indexed (exam)","Not indexed (exam)"],"2011-05-12":["Cloudy","Cloudy"],"2011-05-13":["Cloudy","Cloudy"],"2011-05-14":["Rain","Rain"],"2011-05-15":["Cloudy","Rain"],"2011-05-16":["Cloudy","Cloudy"],"2011-05-17":["Cloudy","Rain"],"2011-05-18":["Clear","Clear"],"2011-05-19":["Clear","Clear"],"2011-05-20":["Clear","Clear"],"2011-05-21":["Cloudy","Cloudy"],"2011-05-22":["Cloudy","Cloudy"],"2011-05-23":["Cloudy","Cloudy"],"2011-05-24":["Clear","Clear"],"2011-05-25":["Clear","Clear"],"2011-05-26":["Cloudy","Cloudy"],"2011-05-27":["Cloudy","Cloudy"],"2011-05-28":["Clear","Clear"],"2011-05-29":["Cloudy","Cloudy"],"2011-05-30":["Cloudy","Cloudy"],"2011-05-31":["Cloudy","Cloudy"],"2011-06-01":["Cloudy","Cloudy"],"2011-06-02":["Rain","Rain"],"2011-06-03":["Rain","Rain"],"2011-06-04":["Rain","Rain"],"2011-06-05":["Clear","Clear"],"2011-06-06":["Clear","Clear"],"2011-06-07":["Cloudy","Cloudy"],"2011-06-08":["Rain","Cloudy"],"2011-06-09":["Clear","Cloudy"],"2011-06-10":["Rain","Cloudy"],"2011-06-11":["Cloudy","Cloudy"],"2011-06-12":["Cloudy","Cloudy"],"2011-06-13":["Cloudy","Cloudy"],"2011-06-14":["Rain","Rain"],"2011-06-15":["Clear","Clear"],"2011-06-16":["Cloudy","Cloudy"],"2011-06-17":["Cloudy","Cloudy"],"2011-06-18":["Clear","Clear"],"2011-06-19":["Cloudy","Cloudy"],"2011-06-20":["Cloudy","Cloudy"],"2011-06-21":["Rain","Rain"],"2011-06-22":["Cloudy","Rain"],"2011-06-23":["Cloudy","Rain"],"2011-06-24":["Clear","Clear"],"2011-06-25":["Thunder","Thunder"],"2011-06-26":["Cloudy","Cloudy"],"2011-06-27":["Clear","Clear"],"2011-06-28":["Cloudy","Cloudy"],"2011-06-29":["Cloudy","Cloudy"],"2011-06-30":["Cloudy","Cloudy"],"2011-07-01":["Rain","Rain"],"2011-07-02":["Cloudy","Cloudy"],"2011-07-03":["Cloudy","Cloudy"],"2011-07-04":["Clear","Clear"],"2011-07-05":["Cloudy","Cloudy"],"2011-07-06":["Cloudy","Cloudy"],"2011-07-07":["Cloudy","Cloudy"],"2011-07-08":["Rain","Rain"],"2011-07-09":["Rain","Rain"],"2011-07-10":["Clear","Clear"],"2011-07-11":["Cloudy","Cloudy"],"2011-07-12":["Thunder","Cloudy"],"2011-07-13":["Cloudy","Cloudy"],"2011-07-14":["Clear","Clear"],"2011-07-15":["Clear","Clear"],"2011-07-16":["Rain","Cloudy"],"2011-07-17":["Cloudy","Cloudy"],"2011-07-18":["Clear","Clear"],"2011-07-19":["Not indexed (exam)","Not indexed (exam)"],"2011-07-20":["Not indexed (exam)","Not indexed (exam)"],"2011-07-21":["Not indexed (exam)","Not indexed (exam)"],"2011-07-22":["Not indexed (exam)","Not indexed (exam)"],"2011-07-23":["Cloudy","Cloudy"],"2011-07-24":["Cloudy","Cloudy"],"2011-07-25":["Cloudy","Cloudy"],"2011-07-26":["Rain","Rain"],"2011-07-27":["Cloudy","Cloudy"],"2011-07-28":["Cloudy","Cloudy"],"2011-07-29":["Cloudy","Cloudy"],"2011-07-30":["Clear","Clear"],"2011-07-31":["Clear","Clear"],"2011-08-01":["Cloudy","Cloudy"],"2011-08-02":["Clear","Clear"],"2011-08-03":["Clear","Clear"],"2011-08-04":["Clear","Clear"],"2011-08-05":["Clear","Clear"],"2011-08-06":["Thunder","Thunder"],"2011-08-07":["Clear","Clear"],"2011-08-08":["Clear","Clear"],"2011-08-09":["Clear","Clear"],"2011-08-10":["Clear","Clear"],"2011-08-11":["Rain","Rain"],"2011-08-12":["Rain","Rain"],"2011-08-13":["Cloudy","Cloudy"],"2011-08-14":["Rain","Rain"],"2011-08-15":["Cloudy","Cloudy"],"2011-08-16":["Cloudy","Cloudy"],"2011-08-17":["Cloudy","Cloudy"],"2011-08-18":["Cloudy","Cloudy"],"2011-08-19":["Clear","Clear"],"2011-08-20":["Clear","Clear"],"2011-08-21":["Clear","Clear"],"2011-08-22":["Clear","Clear"],"2011-08-23":["Clear","Clear"],"2011-08-24":["Clear","Clear"],"2011-08-25":["Rain","Cloudy"],"2011-08-26":["Clear","Clear"],"2011-08-27":["Rain","Cloudy"],"2011-08-28":["Cloudy","Cloudy"],"2011-08-29":["Rain","Cloudy"],"2011-08-30":["Clear","Clear"],"2011-08-31":["Clear","Clear"],"2011-09-01":["Clear","Clear"],"2011-09-02":["Thunder","Cloudy"],"2011-09-03":["Clear","Clear"],"2011-09-04":["Clear","Clear"],"2011-09-05":["Rain","Cloudy"],"2011-09-06":["Clear","Clear"],"2011-09-07":["Clear","Clear"],"2011-09-08":["Cloudy","Cloudy"],"2011-09-09":["Cloudy","Cloudy"],"2011-09-10":["Cloudy","Cloudy"],"2011-09-11":["Cloudy","Cloudy"],"2011-09-12":["Cloudy","Cloudy"],"2011-09-13":["Clear","Clear"],"2011-09-14":["Rain","Rain"],"2011-09-15":["Rain","Rain"],"2011-09-16":["Clear","Clear"],"2011-09-17":["Clear","Clear"],"2011-09-18":["Clear","Clear"],"2011-09-19":["Cloudy","Cloudy"],"2011-09-20":["Clear","Clear"],"2011-09-21":["Cloudy","Cloudy"],"2011-09-22":["Cloudy","Cloudy"],"2011-09-23":["Cloudy","Cloudy"],"2011-09-24":["Cloudy","Cloudy"],"2011-09-25":["Cloudy","Cloudy"],"2011-09-26":["Thunder","Thunder"],"2011-09-27":["Clear","Clear"],"2011-09-28":["Cloudy","Cloudy"],"2011-09-29":["Cloudy","Cloudy"],"2011-09-30":["Cloudy","Cloudy"],"2011-10-01":["Rain","Rain"],"2011-10-02":["Cloudy","Cloudy"],"2011-10-03":["Clear","Cloudy"],"2011-10-04":["Cloudy","Cloudy"],"2011-10-05":["Rain","Rain"],"2011-10-06":["Cloudy","Cloudy"],"2011-10-07":["Cloudy","Cloudy"],"2011-10-08":["Cloudy","Clear"],"2011-10-09":["Cloudy","Cloudy"],"2011-10-10":["Clear","Clear"],"2011-10-11":["Cloudy","Clear"],"2011-10-12":["Rain","Cloudy"],"2011-10-13":["Cloudy","Cloudy"],"2011-10-14":["Not indexed (exam)","Not indexed (exam)"],"2011-10-15":["Not indexed (exam)","Not indexed (exam)"],"2011-10-16":["Clear","Clear"],"2011-10-17":["Not indexed (exam)","Not indexed (exam)"],"2011-10-18":["Not indexed (exam)","Not indexed (exam)"],"2011-10-19":["Not indexed (exam)","Not indexed (exam)"],"2011-10-20":["Cloudy","Cloudy"],"2011-10-21":["Clear","Clear"],"2011-10-22":["Rain","Clear"],"2011-10-23":["Clear","Clear"],"2011-10-24":["Cloudy","Clear"],"2011-10-25":["Thunder","Clear"],"2011-10-26":["Clear","Clear"],"2011-10-27":["Cloudy","Cloudy"],"2011-10-28":["Cloudy","Cloudy"],"2011-10-29":["Clear","Clear"],"2011-10-30":["Clear","Clear"],"2011-10-31":["Clear","Clear"],"2011-11-01":["Cloudy","Cloudy"],"2011-11-02":["Cloudy","Cloudy"],"2011-11-03":["Rain","Cloudy"],"2011-11-04":["Rain","Rain"],"2011-11-05":["Rain","Rain"],"2011-11-06":["Cloudy","Cloudy"],"2011-11-07":["Clear","Clear"],"2011-11-08":["Clear","Clear"],"2011-11-09":["Clear","Clear"],"2011-11-10":["Cloudy","Cloudy"],"2011-11-11":["Thunder","Rain"],"2011-11-12":["Clear","Clear"],"2011-11-13":["Clear","Clear"],"2011-11-14":["Clear","Clear"],"2011-11-15":["Clear","Clear"],"2011-11-16":["Cloudy","Cloudy"],"2011-11-17":["Cloudy","Cloudy"],"2011-11-18":["Rain","Rain"],"2011-11-19":["Rain","Rain"],"2011-11-20":["Rain","Rain"],"2011-11-21":["Cloudy","Cloudy"],"2011-11-22":["Cloudy","Cloudy"],"2011-11-23":["Cloudy","Cloudy"],"2011-11-24":["Cloudy","Cloudy"],"2011-11-25":["Cloudy","Cloudy"],"2011-11-26":["Cloudy","Cloudy"],"2011-11-27":["Cloudy","Cloudy"],"2011-11-28":["Not indexed (exam)","Not indexed (exam)"],"2011-11-29":["Not indexed (exam)","Not indexed (exam)"],"2011-11-30":["Not indexed (exam)","Not indexed (exam)"],"2011-12-01":["Not indexed (exam)","Not indexed (exam)"],"2011-12-02":["Not indexed (exam)","Not indexed (exam)"],"2011-12-03":["Cloudy","Cloudy"],"2011-12-04":["Cloudy","Cloudy"],"2011-12-05":["Cloudy","Cloudy"],"2011-12-06":["Cloudy","Cloudy"],"2011-12-07":["Cloudy","Cloudy"],"2011-12-08":["Cloudy","Cloudy"],"2011-12-09":["Cloudy","Cloudy"],"2011-12-10":["Cloudy","Cloudy"],"2011-12-11":["Cloudy","Cloudy"],"2011-12-12":["Cloudy","Cloudy"],"2011-12-13":["Cloudy","Cloudy"],"2011-12-14":["Cloudy","Cloudy"],"2011-12-15":["Cloudy","Cloudy"],"2011-12-16":["Cloudy","Cloudy"],"2011-12-17":["Cloudy","Cloudy"],"2011-12-18":["Cloudy","Cloudy"],"2011-12-19":["Cloudy","Cloudy"],"2011-12-20":["Cloudy","Cloudy"],"2011-12-21":["Cloudy","Cloudy"],"2011-12-22":["Cloudy","Cloudy"],"2011-12-23":["Cloudy","Cloudy"],"2011-12-24":["Cloudy","Cloudy"],"2011-12-25":["Cloudy","Rain"],"2011-12-26":["Cloudy","Cloudy"],"2011-12-27":["Cloudy","Cloudy"],"2011-12-28":["Cloudy","Cloudy"],"2011-12-29":["Cloudy","Cloudy"],"2011-12-30":["Cloudy","Cloudy"],"2011-12-31":["Cloudy","Cloudy"],"2012-01-01":["Snow","Snow"],"2012-01-02":["Snow","Snow"],"2012-01-03":["Snow","Snow"],"2012-01-04":["Snow","Snow"],"2012-01-05":["Snow","Snow"],"2012-01-06":["Snow","Snow"],"2012-01-07":["Snow","Snow"],"2012-01-08":["Snow","Snow"],"2012-01-09":["Snow","Snow"],"2012-01-10":["Snow","Snow"],"2012-01-11":["Cloudy","Cloudy"],"2012-01-12":["Cloudy","Cloudy"],"2012-01-13":["Snow","Snow"],"2012-01-14":["Cloudy","Cloudy"],"2012-01-15":["Cloudy","Cloudy"],"2012-01-16":["Snow","Snow"],"2012-01-17":["Snow","Snow"],"2012-01-18":["Snow","Snow"],"2012-01-19":["Cloudy","Cloudy"],"2012-01-20":["Snow","Snow"],"2012-01-21":["Cloudy","Cloudy"],"2012-01-22":["Snow","Snow"],"2012-01-23":["Cloudy","Cloudy"],"2012-01-24":["Cloudy","Cloudy"],"2012-01-25":["Cloudy","Cloudy"],"2012-01-26":["Snow","Snow"],"2012-01-27":["Snow","Snow"],"2012-01-28":["Cloudy","Cloudy"],"2012-01-29":["Cloudy","Cloudy"],"2012-01-30":["Cloudy","Cloudy"],"2012-01-31":["Snow","Snow"],"2012-02-01":["Snow","Snow"],"2012-02-02":["Cloudy","Cloudy"],"2012-02-03":["Snow","Snow"],"2012-02-04":["Cloudy","Cloudy"],"2012-02-05":["Snow","Snow"],"2012-02-06":["Cloudy","Cloudy"],"2012-02-07":["Cloudy","Cloudy"],"2012-02-08":["Cloudy","Cloudy"],"2012-02-09":["Cloudy","Cloudy"],"2012-02-10":["Snow","Snow"],"2012-02-11":["Snow","Snow"],"2012-02-12":["Snow","Snow"],"2012-02-13":["Snow","Snow"],"2012-02-14":["Clear","Clear"]};
