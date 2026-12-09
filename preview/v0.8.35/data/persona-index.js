// Persona 4 Golden base-level 1–40 profiles. Data values normalized from the sources listed in SOURCES.md.
const personaIndexData = [
  {
    "id": "izanagi",
    "name": "Izanagi",
    "level": 1,
    "arcana": "Fool",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      3,
      2,
      2,
      3,
      2
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "resist",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Zio",
        "learnedAt": "Innate",
        "skillId": "zio"
      },
      {
        "skill": "Cleave",
        "learnedAt": "Innate",
        "skillId": "cleave"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": "Innate",
        "skillId": "rakukaja"
      },
      {
        "skill": "Rakunda",
        "learnedAt": 3,
        "skillId": "rakunda"
      },
      {
        "skill": "Tarukaja",
        "learnedAt": 5,
        "skillId": "tarukaja"
      }
    ],
    "inheritanceType": "Electric",
    "location": "Initial, Fusion",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "not_applicable",
        "lastChecked": "2026-11-29",
        "note": "Starting Persona; no Shuffle Time dungeon pool expected."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "not_applicable",
        "lastChecked": "2026-11-29",
        "note": "Starting Persona."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Wind"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Izanagi",
    "aliases": [],
    "baseStats": {
      "Strength": 3,
      "Magic": 2,
      "Endurance": 2,
      "Agility": 3,
      "Luck": 2
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "resist",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "null"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "elec",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "zio",
        "skill": "Zio"
      },
      {
        "skillId": "cleave",
        "skill": "Cleave"
      },
      {
        "skillId": "rakukaja",
        "skill": "Rakukaja"
      }
    ],
    "skillProgression": [
      {
        "skillId": "zio",
        "skill": "Zio",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "cleave",
        "skill": "Cleave",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakukaja",
        "skill": "Rakukaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakunda",
        "skill": "Rakunda",
        "level": 3,
        "learnedAt": 3,
        "starting": false
      },
      {
        "skillId": "tarukaja",
        "skill": "Tarukaja",
        "level": 5,
        "learnedAt": 5,
        "starting": false
      }
    ],
    "naturalSkillCount": 5,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 1,
    "fusionRecipeCount": 1,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 1,
    "minProtagonistLevel": 1,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "not_applicable_starting_persona",
    "acquisitionMethods": [
      "starting_persona",
      "normal_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/izanagi/",
    "profileUrl": "https://persona.mtwildwood.net/personas/izanagi/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Initial",
        "Normal fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 1,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "starting_persona",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": "Not applicable: starting Persona. No dungeon pool is expected; normal fusion is also available as an additional method."
  },
  {
    "id": "yomotsu-shikome",
    "name": "Yomotsu-Shikome",
    "level": 7,
    "arcana": "Fool",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      2,
      7,
      7,
      8,
      4
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Poisma",
        "learnedAt": "Innate",
        "skillId": "poisma"
      },
      {
        "skill": "Skewer",
        "learnedAt": "Innate",
        "skillId": "skewer"
      },
      {
        "skill": "Evil Touch",
        "learnedAt": "Innate",
        "skillId": "evil-touch"
      },
      {
        "skill": "Sukunda",
        "learnedAt": 9,
        "skillId": "sukunda"
      },
      {
        "skill": "Mudo",
        "learnedAt": 10,
        "skillId": "mudo"
      },
      {
        "skill": "Ghastly Wail",
        "learnedAt": 11,
        "skillId": "ghastly-wail"
      }
    ],
    "inheritanceType": "Ailment",
    "location": "Yukiko's Castle; Steamy Bathhouse",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance",
          "persona-fusion-simulator-p4g"
        ],
        "status": "provisional_single_source",
        "lastChecked": "2026-11-29",
        "note": "The P4G Fusion Simulator independently corroborates the Ailment inheritance-type label. Exact eligible-category membership remains provisional because the simulator does not expose a category matrix and the main P4G chart omits the Ailment row."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark"
      ],
      "sourceStatus": "provisional_single_source",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Yomotsu-Shikome",
    "aliases": [
      "Yomotsu Shikome"
    ],
    "baseStats": {
      "Strength": 2,
      "Magic": 7,
      "Endurance": 7,
      "Agility": 8,
      "Luck": 4
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ailment",
    "inheritanceEligibleCategories": [
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "provisional_single_source",
    "inheritanceNote": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; the eligible-category set is provisional from the dedicated ibunroku P4G chart. The independent P4G Fusion Simulator also labels this inheritance type Ailment, but does not publish the category matrix, so it does not resolve the remaining category uncertainty.",
    "inheritanceAlternatives": [
      {
        "sourceId": "ibunroku-p4g-inheritance",
        "eligibleCategories": [
          "Ailment",
          "Recovery",
          "Support",
          "Passive"
        ],
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "startingSkills": [
      {
        "skillId": "poisma",
        "skill": "Poisma"
      },
      {
        "skillId": "skewer",
        "skill": "Skewer"
      },
      {
        "skillId": "evil-touch",
        "skill": "Evil Touch"
      }
    ],
    "skillProgression": [
      {
        "skillId": "poisma",
        "skill": "Poisma",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "skewer",
        "skill": "Skewer",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "evil-touch",
        "skill": "Evil Touch",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "sukunda",
        "skill": "Sukunda",
        "level": 9,
        "learnedAt": 9,
        "starting": false
      },
      {
        "skillId": "mudo",
        "skill": "Mudo",
        "level": 10,
        "learnedAt": 10,
        "starting": false
      },
      {
        "skillId": "ghastly-wail",
        "skill": "Ghastly Wail",
        "level": 11,
        "learnedAt": 11,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 3,
    "fusionRecipeCount": 3,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 7,
    "minProtagonistLevel": 7,
    "shuffleTimeDungeons": [
      "Yukiko's Castle",
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/yomotsu-shikome/",
    "profileUrl": "https://persona.mtwildwood.net/personas/yomotsu-shikome/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "canonicalName",
        "status": "name_variant",
        "note": "Canonical index spelling is Yomotsu-Shikome; alternate source spelling(s) retained as aliases."
      },
      {
        "field": "inheritanceEligibleCategories",
        "status": "provisional_single_source",
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle",
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 7,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "obariyon",
    "name": "Obariyon",
    "level": 13,
    "arcana": "Fool",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      11,
      6,
      11,
      9,
      9
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Sonic Punch",
        "learnedAt": "Innate",
        "skillId": "sonic-punch"
      },
      {
        "skill": "Tarukaja",
        "learnedAt": "Innate",
        "skillId": "tarukaja"
      },
      {
        "skill": "Dekaja",
        "learnedAt": "Innate",
        "skillId": "dekaja"
      },
      {
        "skill": "Muzzle Shot",
        "learnedAt": 14,
        "skillId": "muzzle-shot"
      },
      {
        "skill": "Silence Boost",
        "learnedAt": 15,
        "skillId": "silence-boost"
      },
      {
        "skill": "Resist Physical",
        "learnedAt": 17,
        "skillId": "resist-physical"
      },
      {
        "skill": "Single Shot",
        "learnedAt": 18,
        "skillId": "single-shot"
      }
    ],
    "inheritanceType": "Physical",
    "location": "Steamy Bathhouse",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Almighty",
        "Light",
        "Dark",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Obariyon",
    "aliases": [],
    "baseStats": {
      "Strength": 11,
      "Magic": 6,
      "Endurance": 11,
      "Agility": 9,
      "Luck": 9
    },
    "affinities": {
      "Physical": "resist",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "phys",
    "inheritanceEligibleCategories": [
      "Physical",
      "Almighty",
      "Light",
      "Dark",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "sonic-punch",
        "skill": "Sonic Punch"
      },
      {
        "skillId": "tarukaja",
        "skill": "Tarukaja"
      },
      {
        "skillId": "dekaja",
        "skill": "Dekaja"
      }
    ],
    "skillProgression": [
      {
        "skillId": "sonic-punch",
        "skill": "Sonic Punch",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "tarukaja",
        "skill": "Tarukaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dekaja",
        "skill": "Dekaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "muzzle-shot",
        "skill": "Muzzle Shot",
        "level": 14,
        "learnedAt": 14,
        "starting": false
      },
      {
        "skillId": "silence-boost",
        "skill": "Silence Boost",
        "level": 15,
        "learnedAt": 15,
        "starting": false
      },
      {
        "skillId": "resist-physical",
        "skill": "Resist Physical",
        "level": 17,
        "learnedAt": 17,
        "starting": false
      },
      {
        "skillId": "single-shot",
        "skill": "Single Shot",
        "level": 18,
        "learnedAt": 18,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 6,
    "fusionRecipeCount": 6,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 13,
    "minProtagonistLevel": 13,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/obariyon/",
    "profileUrl": "https://persona.mtwildwood.net/personas/obariyon/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 13,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "legion",
    "name": "Legion",
    "level": 21,
    "arcana": "Fool",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      14,
      14,
      18,
      13,
      11
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "resist"
    },
    "learnset": [
      {
        "skill": "Tentarafoo",
        "learnedAt": "Innate",
        "skillId": "tentarafoo"
      },
      {
        "skill": "Mudo",
        "learnedAt": "Innate",
        "skillId": "mudo"
      },
      {
        "skill": "Evil Smile",
        "learnedAt": "Innate",
        "skillId": "evil-smile"
      },
      {
        "skill": "Rampage",
        "learnedAt": 23,
        "skillId": "rampage"
      },
      {
        "skill": "Confuse Boost",
        "learnedAt": 24,
        "skillId": "confuse-boost"
      },
      {
        "skill": "Foul Breath",
        "learnedAt": 25,
        "skillId": "foul-breath"
      },
      {
        "skill": "Survive Light",
        "learnedAt": 26,
        "skillId": "survive-light"
      }
    ],
    "inheritanceType": "Ailment",
    "location": "Steamy Bathhouse; Marukyu Striptease",
    "editorialNote": "Consider this profile for its ailment / control role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance",
          "persona-fusion-simulator-p4g"
        ],
        "status": "provisional_single_source",
        "lastChecked": "2026-11-29",
        "note": "The P4G Fusion Simulator independently corroborates the Ailment inheritance-type label. Exact eligible-category membership remains provisional because the simulator does not expose a category matrix and the main P4G chart omits the Ailment row."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark"
      ],
      "sourceStatus": "provisional_single_source",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Legion",
    "aliases": [],
    "baseStats": {
      "Strength": 14,
      "Magic": 14,
      "Endurance": 18,
      "Agility": 13,
      "Luck": 11
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "resist"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ailment",
    "inheritanceEligibleCategories": [
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "provisional_single_source",
    "inheritanceNote": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; the eligible-category set is provisional from the dedicated ibunroku P4G chart. The independent P4G Fusion Simulator also labels this inheritance type Ailment, but does not publish the category matrix, so it does not resolve the remaining category uncertainty.",
    "inheritanceAlternatives": [
      {
        "sourceId": "ibunroku-p4g-inheritance",
        "eligibleCategories": [
          "Ailment",
          "Recovery",
          "Support",
          "Passive"
        ],
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "startingSkills": [
      {
        "skillId": "tentarafoo",
        "skill": "Tentarafoo"
      },
      {
        "skillId": "mudo",
        "skill": "Mudo"
      },
      {
        "skillId": "evil-smile",
        "skill": "Evil Smile"
      }
    ],
    "skillProgression": [
      {
        "skillId": "tentarafoo",
        "skill": "Tentarafoo",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mudo",
        "skill": "Mudo",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "evil-smile",
        "skill": "Evil Smile",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rampage",
        "skill": "Rampage",
        "level": 23,
        "learnedAt": 23,
        "starting": false
      },
      {
        "skillId": "confuse-boost",
        "skill": "Confuse Boost",
        "level": 24,
        "learnedAt": 24,
        "starting": false
      },
      {
        "skillId": "foul-breath",
        "skill": "Foul Breath",
        "level": 25,
        "learnedAt": 25,
        "starting": false
      },
      {
        "skillId": "survive-light",
        "skill": "Survive Light",
        "level": 26,
        "learnedAt": 26,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 10,
    "fusionRecipeCount": 10,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 21,
    "minProtagonistLevel": 21,
    "shuffleTimeDungeons": [
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Ailment / control",
    "editorial": {
      "role": "Ailment / control",
      "recommendation": "Consider this profile for its ailment / control role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/legion/",
    "profileUrl": "https://persona.mtwildwood.net/personas/legion/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart",
      "megatenwiki-p4g-persona-list",
      "gameriv-p4g-persona-list"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "inheritanceEligibleCategories",
        "status": "provisional_single_source",
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      },
      {
        "field": "shuffleTimeLocations",
        "status": "source_disagreement",
        "note": "Megami Tensei Wiki's P4G aggregate and individual gameplay page list Steamy Bathhouse and Marukyu Striptease; GameFAQs and GameRiv list Marukyu Striptease only. Keep the additional Steamy Bathhouse claim as an unresolved location disagreement.",
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "gameriv-p4g-persona-list"
        ]
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 21,
      "status": "source_disagreement",
      "notes": "Megami Tensei Wiki's P4G aggregate and individual gameplay page list Steamy Bathhouse and Marukyu Striptease; GameFAQs and GameRiv list Marukyu Striptease only. Keep the additional Steamy Bathhouse claim as an unresolved location disagreement."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "ose",
    "name": "Ose",
    "level": 31,
    "arcana": "Fool",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      28,
      12,
      20,
      25,
      15
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "null",
      "Light": "weak",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Power Slash",
        "learnedAt": "Innate",
        "skillId": "power-slash"
      },
      {
        "skill": "Atom Smasher",
        "learnedAt": "Innate",
        "skillId": "atom-smasher"
      },
      {
        "skill": "Power Charge",
        "learnedAt": "Innate",
        "skillId": "power-charge"
      },
      {
        "skill": "Poison Mist",
        "learnedAt": 33,
        "skillId": "poison-mist"
      },
      {
        "skill": "Poison Boost",
        "learnedAt": 34,
        "skillId": "poison-boost"
      },
      {
        "skill": "Auto-Sukukaja",
        "learnedAt": 35,
        "skillId": "auto-sukukaja"
      },
      {
        "skill": "Survive Light",
        "learnedAt": 36,
        "skillId": "survive-light"
      }
    ],
    "inheritanceType": "Physical",
    "location": "Void Quest",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Almighty",
        "Light",
        "Dark",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Ose",
    "aliases": [],
    "baseStats": {
      "Strength": 28,
      "Magic": 12,
      "Endurance": 20,
      "Agility": 25,
      "Luck": 15
    },
    "affinities": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "null",
      "Light": "weak",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "phys",
    "inheritanceEligibleCategories": [
      "Physical",
      "Almighty",
      "Light",
      "Dark",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "power-slash",
        "skill": "Power Slash"
      },
      {
        "skillId": "atom-smasher",
        "skill": "Atom Smasher"
      },
      {
        "skillId": "power-charge",
        "skill": "Power Charge"
      }
    ],
    "skillProgression": [
      {
        "skillId": "power-slash",
        "skill": "Power Slash",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "atom-smasher",
        "skill": "Atom Smasher",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "power-charge",
        "skill": "Power Charge",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "poison-mist",
        "skill": "Poison Mist",
        "level": 33,
        "learnedAt": 33,
        "starting": false
      },
      {
        "skillId": "poison-boost",
        "skill": "Poison Boost",
        "level": 34,
        "learnedAt": 34,
        "starting": false
      },
      {
        "skillId": "auto-sukukaja",
        "skill": "Auto-Sukukaja",
        "level": 35,
        "learnedAt": 35,
        "starting": false
      },
      {
        "skillId": "survive-light",
        "skill": "Survive Light",
        "level": 36,
        "learnedAt": 36,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 10,
    "fusionRecipeCount": 10,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 31,
    "minProtagonistLevel": 31,
    "shuffleTimeDungeons": [
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/ose/",
    "profileUrl": "https://persona.mtwildwood.net/personas/ose/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 31,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "black-frost",
    "name": "Black Frost",
    "level": 38,
    "arcana": "Fool",
    "normalFusionEligible": false,
    "specialFusionOnly": true,
    "stats": [
      23,
      31,
      22,
      23,
      22
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "drain",
      "Ice": "drain",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "repel"
    },
    "learnset": [
      {
        "skill": "Maragion",
        "learnedAt": "Innate",
        "skillId": "maragion"
      },
      {
        "skill": "Bufula",
        "learnedAt": "Innate",
        "skillId": "bufula"
      },
      {
        "skill": "Ice Boost",
        "learnedAt": "Innate",
        "skillId": "ice-boost"
      },
      {
        "skill": "Mind Charge",
        "learnedAt": 40,
        "skillId": "mind-charge"
      },
      {
        "skill": "Masukunda",
        "learnedAt": 41,
        "skillId": "masukunda"
      },
      {
        "skill": "Fire Amp",
        "learnedAt": 42,
        "skillId": "fire-amp"
      },
      {
        "skill": "Agidyne",
        "learnedAt": 43,
        "skillId": "agidyne"
      },
      {
        "skill": "Mudoon",
        "learnedAt": 44,
        "skillId": "mudoon"
      }
    ],
    "inheritanceType": "Dark",
    "location": "Fusion",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "P4G sources disagree on whether this profile has a Shuffle Time acquisition route; no specific dungeon pool is confirmed."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "Megami Tensei Wiki and GameFAQs dungeon tables omit a specific pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "The advanced 4–6 fusion menu is listed for July 10; this specific recipe is listed for July 20. The two dates describe separate milestones."
      }
    },
    "specialIngredients": [
      "ghoul",
      "jack-frost",
      "king-frost",
      "pixie",
      "pyro-jack"
    ],
    "specialRecipeProvenance": {
      "sources": [
        "arcanafuse-persona-profile",
        "megaten-fusion-tool-golden-special-recipes"
      ],
      "verification": "single_source_shared_upstream_not_independent"
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Dark",
        "Ailment",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Light",
        "Recovery"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Black Frost",
    "aliases": [],
    "baseStats": {
      "Strength": 23,
      "Magic": 31,
      "Endurance": 22,
      "Agility": 23,
      "Luck": 22
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "drain",
      "Ice": "drain",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "repel"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "dark",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Dark",
      "Ailment",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "maragion",
        "skill": "Maragion"
      },
      {
        "skillId": "bufula",
        "skill": "Bufula"
      },
      {
        "skillId": "ice-boost",
        "skill": "Ice Boost"
      }
    ],
    "skillProgression": [
      {
        "skillId": "maragion",
        "skill": "Maragion",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "bufula",
        "skill": "Bufula",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "ice-boost",
        "skill": "Ice Boost",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mind-charge",
        "skill": "Mind Charge",
        "level": 40,
        "learnedAt": 40,
        "starting": false
      },
      {
        "skillId": "masukunda",
        "skill": "Masukunda",
        "level": 41,
        "learnedAt": 41,
        "starting": false
      },
      {
        "skillId": "fire-amp",
        "skill": "Fire Amp",
        "level": 42,
        "learnedAt": 42,
        "starting": false
      },
      {
        "skillId": "agidyne",
        "skill": "Agidyne",
        "level": 43,
        "learnedAt": 43,
        "starting": false
      },
      {
        "skillId": "mudoon",
        "skill": "Mudoon",
        "level": 44,
        "learnedAt": 44,
        "starting": false
      }
    ],
    "naturalSkillCount": 8,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "special_only",
    "normalFusionRecipeCount": 0,
    "fusionRecipeCount": 0,
    "specialFusionRecipe": {
      "resultId": "black-frost",
      "ingredients": [
        "ghoul",
        "jack-frost",
        "king-frost",
        "pixie",
        "pyro-jack"
      ],
      "minimumProtagonistLevel": 38,
      "type": "fixed_special",
      "sourceIds": [
        "arcanafuse-p4g-fusion-calculator"
      ],
      "lastChecked": "2026-11-29"
    },
    "protagonistLevelGate": 38,
    "minProtagonistLevel": 38,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "source_disagreement",
    "acquisitionMethods": [
      "fixed_special_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [
      {
        "id": "star-spread-unlocked",
        "type": "special_fusion",
        "spread": "Star Spread",
        "mandatory": true,
        "menuUnlockDate": "2011-07-10",
        "recipeAvailabilityDate": "2011-07-20",
        "timingStatus": "separate_milestones",
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "note": "The advanced 4–6 Persona fusion menu opens July 10; this specific fixed special-fusion recipe is listed as available July 20. These are separate milestones, not a source disagreement. Check the Velvet Room in-game."
      }
    ],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/black-frost/",
    "profileUrl": "https://persona.mtwildwood.net/personas/black-frost/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [
      {
        "field": "shuffleTimeDungeons",
        "status": "source_disagreement",
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "note": "Megami Tensei Wiki P4G location/profile references show fusion-only or no Shuffle Time pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse. GameFAQs dungeon tables do not identify a specific dungeon. No pool is added pending independent confirmation."
      }
    ],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Special fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 38,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "special_spread_unlock_is_recorded_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "source_reviewed",
    "unlockConditionsNote": "Requires Star Spread. The advanced fusion menu and this specific recipe become available on separate dates; check the Velvet Room in-game.",
    "shuffleTimeNote": "Source disagreement: the Megami Tensei Wiki P4G Persona list and individual profile fields indicate fusion-only or no Shuffle Time pool, while hXcHector's aggregate method table lists Shuffle or Shuffle/Fuse. The consulted GameFAQs dungeon tables do not identify a specific dungeon pool. Keep Shuffle Time unconfirmed; do not invent a dungeon."
  },
  {
    "id": "pixie",
    "name": "Pixie",
    "level": 2,
    "arcana": "Magician",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      2,
      3,
      2,
      4,
      2
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Dia",
        "learnedAt": "Innate",
        "skillId": "dia"
      },
      {
        "skill": "Patra",
        "learnedAt": "Innate",
        "skillId": "patra"
      },
      {
        "skill": "Zio",
        "learnedAt": 3,
        "skillId": "zio"
      },
      {
        "skill": "Me Patra",
        "learnedAt": 4,
        "skillId": "me-patra"
      },
      {
        "skill": "Trafuri",
        "learnedAt": 8,
        "skillId": "trafuri"
      }
    ],
    "inheritanceType": "Recovery",
    "location": "Yukiko's Castle",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Dark"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Pixie",
    "aliases": [],
    "baseStats": {
      "Strength": 2,
      "Magic": 3,
      "Endurance": 2,
      "Agility": 4,
      "Luck": 2
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "recovery",
    "inheritanceEligibleCategories": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "dia",
        "skill": "Dia"
      },
      {
        "skillId": "patra",
        "skill": "Patra"
      }
    ],
    "skillProgression": [
      {
        "skillId": "dia",
        "skill": "Dia",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "patra",
        "skill": "Patra",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "zio",
        "skill": "Zio",
        "level": 3,
        "learnedAt": 3,
        "starting": false
      },
      {
        "skillId": "me-patra",
        "skill": "Me Patra",
        "level": 4,
        "learnedAt": 4,
        "starting": false
      },
      {
        "skillId": "trafuri",
        "skill": "Trafuri",
        "level": 8,
        "learnedAt": 8,
        "starting": false
      }
    ],
    "naturalSkillCount": 5,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 1,
    "fusionRecipeCount": 1,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 2,
    "minProtagonistLevel": 2,
    "shuffleTimeDungeons": [
      "Yukiko's Castle"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/pixie/",
    "profileUrl": "https://persona.mtwildwood.net/personas/pixie/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle"
      ],
      "fusionMinimumProtagonistLevel": 2,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "orobas",
    "name": "Orobas",
    "level": 8,
    "arcana": "Magician",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      4,
      10,
      6,
      7,
      4
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Agi",
        "learnedAt": "Innate",
        "skillId": "agi"
      },
      {
        "skill": "Hysterical Slap",
        "learnedAt": "Innate",
        "skillId": "hysterical-slap"
      },
      {
        "skill": "Dekaja",
        "learnedAt": "Innate",
        "skillId": "dekaja"
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 10,
        "skillId": "dodge-ice"
      },
      {
        "skill": "Resist Dizzy",
        "learnedAt": 11,
        "skillId": "resist-dizzy"
      },
      {
        "skill": "Sharp Student",
        "learnedAt": 12,
        "skillId": "sharp-student"
      }
    ],
    "inheritanceType": "Fire",
    "location": "Yukiko's Castle; Steamy Bathhouse",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Ice"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Orobas",
    "aliases": [],
    "baseStats": {
      "Strength": 4,
      "Magic": 10,
      "Endurance": 6,
      "Agility": 7,
      "Luck": 4
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "fire",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "agi",
        "skill": "Agi"
      },
      {
        "skillId": "hysterical-slap",
        "skill": "Hysterical Slap"
      },
      {
        "skillId": "dekaja",
        "skill": "Dekaja"
      }
    ],
    "skillProgression": [
      {
        "skillId": "agi",
        "skill": "Agi",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "hysterical-slap",
        "skill": "Hysterical Slap",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dekaja",
        "skill": "Dekaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dodge-ice",
        "skill": "Dodge Ice",
        "level": 10,
        "learnedAt": 10,
        "starting": false
      },
      {
        "skillId": "resist-dizzy",
        "skill": "Resist Dizzy",
        "level": 11,
        "learnedAt": 11,
        "starting": false
      },
      {
        "skillId": "sharp-student",
        "skill": "Sharp Student",
        "level": 12,
        "learnedAt": 12,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 25,
    "fusionRecipeCount": 25,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 8,
    "minProtagonistLevel": 8,
    "shuffleTimeDungeons": [
      "Yukiko's Castle",
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/orobas/",
    "profileUrl": "https://persona.mtwildwood.net/personas/orobas/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle",
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 8,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "jack-frost",
    "name": "Jack Frost",
    "level": 16,
    "arcana": "Magician",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      10,
      14,
      12,
      11,
      8
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mabufu",
        "learnedAt": "Innate",
        "skillId": "mabufu"
      },
      {
        "skill": "Ice Break",
        "learnedAt": "Innate",
        "skillId": "ice-break"
      },
      {
        "skill": "Me Patra",
        "learnedAt": "Innate",
        "skillId": "me-patra"
      },
      {
        "skill": "Ice Boost",
        "learnedAt": 18,
        "skillId": "ice-boost"
      },
      {
        "skill": "Bufula",
        "learnedAt": 19,
        "skillId": "bufula"
      },
      {
        "skill": "Dodge Fire",
        "learnedAt": 20,
        "skillId": "dodge-fire"
      },
      {
        "skill": "Mind Charge",
        "learnedAt": 25,
        "skillId": "mind-charge"
      }
    ],
    "inheritanceType": "Ice",
    "location": "Steamy Bathhouse",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Jack Frost",
    "aliases": [],
    "baseStats": {
      "Strength": 10,
      "Magic": 14,
      "Endurance": 12,
      "Agility": 11,
      "Luck": 8
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ice",
    "inheritanceEligibleCategories": [
      "Physical",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mabufu",
        "skill": "Mabufu"
      },
      {
        "skillId": "ice-break",
        "skill": "Ice Break"
      },
      {
        "skillId": "me-patra",
        "skill": "Me Patra"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mabufu",
        "skill": "Mabufu",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "ice-break",
        "skill": "Ice Break",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "me-patra",
        "skill": "Me Patra",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "ice-boost",
        "skill": "Ice Boost",
        "level": 18,
        "learnedAt": 18,
        "starting": false
      },
      {
        "skillId": "bufula",
        "skill": "Bufula",
        "level": 19,
        "learnedAt": 19,
        "starting": false
      },
      {
        "skillId": "dodge-fire",
        "skill": "Dodge Fire",
        "level": 20,
        "learnedAt": 20,
        "starting": false
      },
      {
        "skillId": "mind-charge",
        "skill": "Mind Charge",
        "level": 25,
        "learnedAt": 25,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 83,
    "fusionRecipeCount": 83,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 16,
    "minProtagonistLevel": 16,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/jack-frost/",
    "profileUrl": "https://persona.mtwildwood.net/personas/jack-frost/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 16,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "hua-po",
    "name": "Hua Po",
    "level": 25,
    "arcana": "Magician",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      14,
      21,
      15,
      17,
      15
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Agilao",
        "learnedAt": "Innate",
        "skillId": "agilao"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": "Innate",
        "skillId": "rakukaja"
      },
      {
        "skill": "Re Patra",
        "learnedAt": "Innate",
        "skillId": "re-patra"
      },
      {
        "skill": "Fire Break",
        "learnedAt": 26,
        "skillId": "fire-break"
      },
      {
        "skill": "Makajam",
        "learnedAt": 27,
        "skillId": "makajam"
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 29,
        "skillId": "dodge-ice"
      },
      {
        "skill": "Fire Boost",
        "learnedAt": 30,
        "skillId": "fire-boost"
      }
    ],
    "inheritanceType": "Fire",
    "location": "Marukyu Striptease",
    "editorialNote": "Fire specialist with Fire nullification; vulnerable to Ice.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Ice"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Hua Po",
    "aliases": [],
    "baseStats": {
      "Strength": 14,
      "Magic": 21,
      "Endurance": 15,
      "Agility": 17,
      "Luck": 15
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "fire",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "agilao",
        "skill": "Agilao"
      },
      {
        "skillId": "rakukaja",
        "skill": "Rakukaja"
      },
      {
        "skillId": "re-patra",
        "skill": "Re Patra"
      }
    ],
    "skillProgression": [
      {
        "skillId": "agilao",
        "skill": "Agilao",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakukaja",
        "skill": "Rakukaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "re-patra",
        "skill": "Re Patra",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "fire-break",
        "skill": "Fire Break",
        "level": 26,
        "learnedAt": 26,
        "starting": false
      },
      {
        "skillId": "makajam",
        "skill": "Makajam",
        "level": 27,
        "learnedAt": 27,
        "starting": false
      },
      {
        "skillId": "dodge-ice",
        "skill": "Dodge Ice",
        "level": 29,
        "learnedAt": 29,
        "starting": false
      },
      {
        "skillId": "fire-boost",
        "skill": "Fire Boost",
        "level": 30,
        "learnedAt": 30,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 165,
    "fusionRecipeCount": 165,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 25,
    "minProtagonistLevel": 25,
    "shuffleTimeDungeons": [
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Fire specialist with Fire nullification; vulnerable to Ice.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/hua-po/",
    "profileUrl": "https://persona.mtwildwood.net/personas/hua-po/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 25,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "pyro-jack",
    "name": "Pyro Jack",
    "level": 32,
    "arcana": "Magician",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      16,
      26,
      19,
      22,
      20
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "drain",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Agilao",
        "learnedAt": "Innate",
        "skillId": "agilao"
      },
      {
        "skill": "Tarunda",
        "learnedAt": "Innate",
        "skillId": "tarunda"
      },
      {
        "skill": "Marakukaja",
        "learnedAt": 34,
        "skillId": "marakukaja"
      },
      {
        "skill": "Maragion",
        "learnedAt": 36,
        "skillId": "maragion"
      },
      {
        "skill": "Auto-Rakukaja",
        "learnedAt": 37,
        "skillId": "auto-rakukaja"
      },
      {
        "skill": "Resist Ice",
        "learnedAt": 38,
        "skillId": "resist-ice"
      }
    ],
    "inheritanceType": "Fire",
    "location": "Void Quest",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Ice"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Pyro Jack",
    "aliases": [],
    "baseStats": {
      "Strength": 16,
      "Magic": 26,
      "Endurance": 19,
      "Agility": 22,
      "Luck": 20
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "drain",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "fire",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "agilao",
        "skill": "Agilao"
      },
      {
        "skillId": "tarunda",
        "skill": "Tarunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "agilao",
        "skill": "Agilao",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "tarunda",
        "skill": "Tarunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "marakukaja",
        "skill": "Marakukaja",
        "level": 34,
        "learnedAt": 34,
        "starting": false
      },
      {
        "skillId": "maragion",
        "skill": "Maragion",
        "level": 36,
        "learnedAt": 36,
        "starting": false
      },
      {
        "skillId": "auto-rakukaja",
        "skill": "Auto-Rakukaja",
        "level": 37,
        "learnedAt": 37,
        "starting": false
      },
      {
        "skillId": "resist-ice",
        "skill": "Resist Ice",
        "level": 38,
        "learnedAt": 38,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 177,
    "fusionRecipeCount": 177,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 32,
    "minProtagonistLevel": 32,
    "shuffleTimeDungeons": [
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/pyro-jack/",
    "profileUrl": "https://persona.mtwildwood.net/personas/pyro-jack/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 32,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "dis",
    "name": "Dis",
    "level": 39,
    "arcana": "Magician",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      25,
      31,
      24,
      26,
      21
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "repel",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Maragion",
        "learnedAt": "Innate",
        "skillId": "maragion"
      },
      {
        "skill": "Diarama",
        "learnedAt": "Innate",
        "skillId": "diarama"
      },
      {
        "skill": "Dekunda",
        "learnedAt": "Innate",
        "skillId": "dekunda"
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 41,
        "skillId": "dodge-ice"
      },
      {
        "skill": "Masukunda",
        "learnedAt": 42,
        "skillId": "masukunda"
      },
      {
        "skill": "Agidyne",
        "learnedAt": 43,
        "skillId": "agidyne"
      },
      {
        "skill": "Mind Charge",
        "learnedAt": 44,
        "skillId": "mind-charge"
      }
    ],
    "inheritanceType": "Fire",
    "location": "Void Quest; Secret Laboratory",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Ice"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Dis",
    "aliases": [],
    "baseStats": {
      "Strength": 25,
      "Magic": 31,
      "Endurance": 24,
      "Agility": 26,
      "Luck": 21
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "repel",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "fire",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "maragion",
        "skill": "Maragion"
      },
      {
        "skillId": "diarama",
        "skill": "Diarama"
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "maragion",
        "skill": "Maragion",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "diarama",
        "skill": "Diarama",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dodge-ice",
        "skill": "Dodge Ice",
        "level": 41,
        "learnedAt": 41,
        "starting": false
      },
      {
        "skillId": "masukunda",
        "skill": "Masukunda",
        "level": 42,
        "learnedAt": 42,
        "starting": false
      },
      {
        "skillId": "agidyne",
        "skill": "Agidyne",
        "level": 43,
        "learnedAt": 43,
        "starting": false
      },
      {
        "skillId": "mind-charge",
        "skill": "Mind Charge",
        "level": 44,
        "learnedAt": 44,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 241,
    "fusionRecipeCount": 241,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 39,
    "minProtagonistLevel": 39,
    "shuffleTimeDungeons": [
      "Void Quest",
      "Secret Laboratory"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/dis/",
    "profileUrl": "https://persona.mtwildwood.net/personas/dis/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "disagreements": [
      {
        "field": "normalFusionRecipeCount",
        "primary": "241 recipes in VelvetCalc / formula-derived ArcanaFuse matrix",
        "alternate": "240 recipes in the MTW calculator",
        "status": "documented_disagreement"
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest",
        "Secret Laboratory"
      ],
      "fusionMinimumProtagonistLevel": 39,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "saki-mitama",
    "name": "Saki Mitama",
    "level": 11,
    "arcana": "Priestess",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      5,
      12,
      5,
      8,
      10
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Dia",
        "learnedAt": "Innate",
        "skillId": "dia"
      },
      {
        "skill": "Bufu",
        "learnedAt": "Innate",
        "skillId": "bufu"
      },
      {
        "skill": "Sukunda",
        "learnedAt": "Innate",
        "skillId": "sukunda"
      },
      {
        "skill": "Alertness",
        "learnedAt": 13,
        "skillId": "alertness"
      },
      {
        "skill": "Media",
        "learnedAt": 14,
        "skillId": "media"
      },
      {
        "skill": "Null Rage",
        "learnedAt": 16,
        "skillId": "null-rage"
      }
    ],
    "inheritanceType": "Recovery",
    "location": "Steamy Bathhouse",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Dark"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Saki Mitama",
    "aliases": [],
    "baseStats": {
      "Strength": 5,
      "Magic": 12,
      "Endurance": 5,
      "Agility": 8,
      "Luck": 10
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "recovery",
    "inheritanceEligibleCategories": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "dia",
        "skill": "Dia"
      },
      {
        "skillId": "bufu",
        "skill": "Bufu"
      },
      {
        "skillId": "sukunda",
        "skill": "Sukunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "dia",
        "skill": "Dia",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "bufu",
        "skill": "Bufu",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "sukunda",
        "skill": "Sukunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "alertness",
        "skill": "Alertness",
        "level": 13,
        "learnedAt": 13,
        "starting": false
      },
      {
        "skillId": "media",
        "skill": "Media",
        "level": 14,
        "learnedAt": 14,
        "starting": false
      },
      {
        "skillId": "null-rage",
        "skill": "Null Rage",
        "level": 16,
        "learnedAt": 16,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 8,
    "fusionRecipeCount": 8,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 11,
    "minProtagonistLevel": 11,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/saki-mitama/",
    "profileUrl": "https://persona.mtwildwood.net/personas/saki-mitama/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 11,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "sarasvati",
    "name": "Sarasvati",
    "level": 17,
    "arcana": "Priestess",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      9,
      16,
      10,
      13,
      10
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Media",
        "learnedAt": "Innate",
        "skillId": "media"
      },
      {
        "skill": "Mabufu",
        "learnedAt": "Innate",
        "skillId": "mabufu"
      },
      {
        "skill": "Patra",
        "learnedAt": "Innate",
        "skillId": "patra"
      },
      {
        "skill": "Invigorate 2",
        "learnedAt": 19,
        "skillId": "invigorate-2"
      },
      {
        "skill": "Resist Rage",
        "learnedAt": 20,
        "skillId": "resist-rage"
      },
      {
        "skill": "Dekaja",
        "learnedAt": 21,
        "skillId": "dekaja"
      },
      {
        "skill": "Null Wind",
        "learnedAt": 23,
        "skillId": "null-wind"
      }
    ],
    "inheritanceType": "Recovery",
    "location": "Steamy Bathhouse; Marukyu Striptease",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Dark"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Sarasvati",
    "aliases": [],
    "baseStats": {
      "Strength": 9,
      "Magic": 16,
      "Endurance": 10,
      "Agility": 13,
      "Luck": 10
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "recovery",
    "inheritanceEligibleCategories": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "media",
        "skill": "Media"
      },
      {
        "skillId": "mabufu",
        "skill": "Mabufu"
      },
      {
        "skillId": "patra",
        "skill": "Patra"
      }
    ],
    "skillProgression": [
      {
        "skillId": "media",
        "skill": "Media",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mabufu",
        "skill": "Mabufu",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "patra",
        "skill": "Patra",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "invigorate-2",
        "skill": "Invigorate 2",
        "level": 19,
        "learnedAt": 19,
        "starting": false
      },
      {
        "skillId": "resist-rage",
        "skill": "Resist Rage",
        "level": 20,
        "learnedAt": 20,
        "starting": false
      },
      {
        "skillId": "dekaja",
        "skill": "Dekaja",
        "level": 21,
        "learnedAt": 21,
        "starting": false
      },
      {
        "skillId": "null-wind",
        "skill": "Null Wind",
        "level": 23,
        "learnedAt": 23,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 23,
    "fusionRecipeCount": 23,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 17,
    "minProtagonistLevel": 17,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse",
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/sarasvati/",
    "profileUrl": "https://persona.mtwildwood.net/personas/sarasvati/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse",
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 17,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "high-pixie",
    "name": "High Pixie",
    "level": 22,
    "arcana": "Priestess",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      10,
      21,
      10,
      19,
      13
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mazio",
        "learnedAt": "Innate",
        "skillId": "mazio"
      },
      {
        "skill": "Sukukaja",
        "learnedAt": "Innate",
        "skillId": "sukukaja"
      },
      {
        "skill": "Me Patra",
        "learnedAt": "Innate",
        "skillId": "me-patra"
      },
      {
        "skill": "Zionga",
        "learnedAt": 24,
        "skillId": "zionga"
      },
      {
        "skill": "Invigorate 1",
        "learnedAt": 25,
        "skillId": "invigorate-1"
      },
      {
        "skill": "Dodge Fire",
        "learnedAt": 26,
        "skillId": "dodge-fire"
      },
      {
        "skill": "Trafuri",
        "learnedAt": 27,
        "skillId": "trafuri"
      }
    ],
    "inheritanceType": "Electric",
    "location": "Marukyu Striptease",
    "editorialNote": "Magic-focused electric Persona. Nulls Electric but is weak to Ice.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Wind"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "High Pixie",
    "aliases": [],
    "baseStats": {
      "Strength": 10,
      "Magic": 21,
      "Endurance": 10,
      "Agility": 19,
      "Luck": 13
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "elec",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mazio",
        "skill": "Mazio"
      },
      {
        "skillId": "sukukaja",
        "skill": "Sukukaja"
      },
      {
        "skillId": "me-patra",
        "skill": "Me Patra"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mazio",
        "skill": "Mazio",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "sukukaja",
        "skill": "Sukukaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "me-patra",
        "skill": "Me Patra",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "zionga",
        "skill": "Zionga",
        "level": 24,
        "learnedAt": 24,
        "starting": false
      },
      {
        "skillId": "invigorate-1",
        "skill": "Invigorate 1",
        "level": 25,
        "learnedAt": 25,
        "starting": false
      },
      {
        "skillId": "dodge-fire",
        "skill": "Dodge Fire",
        "level": 26,
        "learnedAt": 26,
        "starting": false
      },
      {
        "skillId": "trafuri",
        "skill": "Trafuri",
        "level": 27,
        "learnedAt": 27,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 45,
    "fusionRecipeCount": 45,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 22,
    "minProtagonistLevel": 22,
    "shuffleTimeDungeons": [
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Magic-focused electric Persona. Nulls Electric but is weak to Ice.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/high-pixie/",
    "profileUrl": "https://persona.mtwildwood.net/personas/high-pixie/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 22,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "ganga",
    "name": "Ganga",
    "level": 29,
    "arcana": "Priestess",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      16,
      22,
      16,
      19,
      21
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "drain",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Bufula",
        "learnedAt": "Innate",
        "skillId": "bufula"
      },
      {
        "skill": "Diarama",
        "learnedAt": "Innate",
        "skillId": "diarama"
      },
      {
        "skill": "Dekaja",
        "learnedAt": "Innate",
        "skillId": "dekaja"
      },
      {
        "skill": "Mind Slice",
        "learnedAt": 31,
        "skillId": "mind-slice"
      },
      {
        "skill": "Confuse Boost",
        "learnedAt": 32,
        "skillId": "confuse-boost"
      },
      {
        "skill": "Mediarama",
        "learnedAt": 33,
        "skillId": "mediarama"
      },
      {
        "skill": "Evade Fire",
        "learnedAt": 35,
        "skillId": "evade-fire"
      }
    ],
    "inheritanceType": "Ice",
    "location": "Marukyu Striptease; Void Quest",
    "editorialNote": "Magic/Luck-oriented and drains Ice; vulnerable to Fire and Dark.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Ganga",
    "aliases": [],
    "baseStats": {
      "Strength": 16,
      "Magic": 22,
      "Endurance": 16,
      "Agility": 19,
      "Luck": 21
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "drain",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "weak"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ice",
    "inheritanceEligibleCategories": [
      "Physical",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "bufula",
        "skill": "Bufula"
      },
      {
        "skillId": "diarama",
        "skill": "Diarama"
      },
      {
        "skillId": "dekaja",
        "skill": "Dekaja"
      }
    ],
    "skillProgression": [
      {
        "skillId": "bufula",
        "skill": "Bufula",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "diarama",
        "skill": "Diarama",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dekaja",
        "skill": "Dekaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mind-slice",
        "skill": "Mind Slice",
        "level": 31,
        "learnedAt": 31,
        "starting": false
      },
      {
        "skillId": "confuse-boost",
        "skill": "Confuse Boost",
        "level": 32,
        "learnedAt": 32,
        "starting": false
      },
      {
        "skillId": "mediarama",
        "skill": "Mediarama",
        "level": 33,
        "learnedAt": 33,
        "starting": false
      },
      {
        "skillId": "evade-fire",
        "skill": "Evade Fire",
        "level": 35,
        "learnedAt": 35,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 96,
    "fusionRecipeCount": 96,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 29,
    "minProtagonistLevel": 29,
    "shuffleTimeDungeons": [
      "Marukyu Striptease",
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Magic/Luck-oriented and drains Ice; vulnerable to Fire and Dark.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/ganga/",
    "profileUrl": "https://persona.mtwildwood.net/personas/ganga/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "disagreements": [
      {
        "field": "learnset.level32",
        "status": "nomenclature_disagreement",
        "note": "Confuse Boost is used in the current P4G English profile; Panic Boost is an alternate source label. Verify in-game if exact wording matters."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease",
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 29,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "parvati",
    "name": "Parvati",
    "level": 37,
    "arcana": "Priestess",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      20,
      29,
      17,
      25,
      27
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Diarama",
        "learnedAt": "Innate",
        "skillId": "diarama"
      },
      {
        "skill": "Nervundi",
        "learnedAt": "Innate",
        "skillId": "nervundi"
      },
      {
        "skill": "Mediarama",
        "learnedAt": 39,
        "skillId": "mediarama"
      },
      {
        "skill": "Marakukaja",
        "learnedAt": 40,
        "skillId": "marakukaja"
      },
      {
        "skill": "Dodge Elec",
        "learnedAt": 41,
        "skillId": "dodge-elec"
      },
      {
        "skill": "Divine Grace",
        "learnedAt": 43,
        "skillId": "divine-grace"
      }
    ],
    "inheritanceType": "Recovery",
    "location": "Void Quest; Secret Laboratory",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Dark"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Parvati",
    "aliases": [],
    "baseStats": {
      "Strength": 20,
      "Magic": 29,
      "Endurance": 17,
      "Agility": 25,
      "Luck": 27
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "recovery",
    "inheritanceEligibleCategories": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "diarama",
        "skill": "Diarama"
      },
      {
        "skillId": "nervundi",
        "skill": "Nervundi"
      }
    ],
    "skillProgression": [
      {
        "skillId": "diarama",
        "skill": "Diarama",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "nervundi",
        "skill": "Nervundi",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mediarama",
        "skill": "Mediarama",
        "level": 39,
        "learnedAt": 39,
        "starting": false
      },
      {
        "skillId": "marakukaja",
        "skill": "Marakukaja",
        "level": 40,
        "learnedAt": 40,
        "starting": false
      },
      {
        "skillId": "dodge-elec",
        "skill": "Dodge Elec",
        "level": 41,
        "learnedAt": 41,
        "starting": false
      },
      {
        "skillId": "divine-grace",
        "skill": "Divine Grace",
        "level": 43,
        "learnedAt": 43,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 169,
    "fusionRecipeCount": 169,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 37,
    "minProtagonistLevel": 37,
    "shuffleTimeDungeons": [
      "Void Quest",
      "Secret Laboratory"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/parvati/",
    "profileUrl": "https://persona.mtwildwood.net/personas/parvati/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest",
        "Secret Laboratory"
      ],
      "fusionMinimumProtagonistLevel": 37,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "senri",
    "name": "Senri",
    "level": 9,
    "arcana": "Empress",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      7,
      7,
      4,
      11,
      5
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Dia",
        "learnedAt": "Innate",
        "skillId": "dia"
      },
      {
        "skill": "Makajam",
        "learnedAt": "Innate",
        "skillId": "makajam"
      },
      {
        "skill": "Agi",
        "learnedAt": "Innate",
        "skillId": "agi"
      },
      {
        "skill": "Dekunda",
        "learnedAt": 10,
        "skillId": "dekunda"
      },
      {
        "skill": "Media",
        "learnedAt": 11,
        "skillId": "media"
      },
      {
        "skill": "Trafuri",
        "learnedAt": 14,
        "skillId": "trafuri"
      }
    ],
    "inheritanceType": "Recovery",
    "location": "Yukiko's Castle; Steamy Bathhouse",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Dark"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Senri",
    "aliases": [],
    "baseStats": {
      "Strength": 7,
      "Magic": 7,
      "Endurance": 4,
      "Agility": 11,
      "Luck": 5
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "recovery",
    "inheritanceEligibleCategories": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "dia",
        "skill": "Dia"
      },
      {
        "skillId": "makajam",
        "skill": "Makajam"
      },
      {
        "skillId": "agi",
        "skill": "Agi"
      }
    ],
    "skillProgression": [
      {
        "skillId": "dia",
        "skill": "Dia",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "makajam",
        "skill": "Makajam",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "agi",
        "skill": "Agi",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda",
        "level": 10,
        "learnedAt": 10,
        "starting": false
      },
      {
        "skillId": "media",
        "skill": "Media",
        "level": 11,
        "learnedAt": 11,
        "starting": false
      },
      {
        "skillId": "trafuri",
        "skill": "Trafuri",
        "level": 14,
        "learnedAt": 14,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 3,
    "fusionRecipeCount": 3,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 9,
    "minProtagonistLevel": 9,
    "shuffleTimeDungeons": [
      "Yukiko's Castle",
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/senri/",
    "profileUrl": "https://persona.mtwildwood.net/personas/senri/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle",
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 9,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "yaksini",
    "name": "Yaksini",
    "level": 18,
    "arcana": "Empress",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      13,
      16,
      10,
      12,
      10
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mabufu",
        "learnedAt": "Innate",
        "skillId": "mabufu"
      },
      {
        "skill": "Arm Chopper",
        "learnedAt": "Innate",
        "skillId": "arm-chopper"
      },
      {
        "skill": "Rakunda",
        "learnedAt": "Innate",
        "skillId": "rakunda"
      },
      {
        "skill": "Swift Strike",
        "learnedAt": 20,
        "skillId": "swift-strike"
      },
      {
        "skill": "Ice Boost",
        "learnedAt": 21,
        "skillId": "ice-boost"
      },
      {
        "skill": "Bufula",
        "learnedAt": 22,
        "skillId": "bufula"
      },
      {
        "skill": "Auto-Tarukaja",
        "learnedAt": 23,
        "skillId": "auto-tarukaja"
      }
    ],
    "inheritanceType": "Ice",
    "location": "Steamy Bathhouse; Marukyu Striptease",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Yaksini",
    "aliases": [],
    "baseStats": {
      "Strength": 13,
      "Magic": 16,
      "Endurance": 10,
      "Agility": 12,
      "Luck": 10
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ice",
    "inheritanceEligibleCategories": [
      "Physical",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mabufu",
        "skill": "Mabufu"
      },
      {
        "skillId": "arm-chopper",
        "skill": "Arm Chopper"
      },
      {
        "skillId": "rakunda",
        "skill": "Rakunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mabufu",
        "skill": "Mabufu",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "arm-chopper",
        "skill": "Arm Chopper",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakunda",
        "skill": "Rakunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "swift-strike",
        "skill": "Swift Strike",
        "level": 20,
        "learnedAt": 20,
        "starting": false
      },
      {
        "skillId": "ice-boost",
        "skill": "Ice Boost",
        "level": 21,
        "learnedAt": 21,
        "starting": false
      },
      {
        "skillId": "bufula",
        "skill": "Bufula",
        "level": 22,
        "learnedAt": 22,
        "starting": false
      },
      {
        "skillId": "auto-tarukaja",
        "skill": "Auto-Tarukaja",
        "level": 23,
        "learnedAt": 23,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 51,
    "fusionRecipeCount": 51,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 18,
    "minProtagonistLevel": 18,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse",
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/yaksini/",
    "profileUrl": "https://persona.mtwildwood.net/personas/yaksini/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse",
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 18,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "titania",
    "name": "Titania",
    "level": 26,
    "arcana": "Empress",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      12,
      23,
      15,
      19,
      16
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Diarama",
        "learnedAt": "Innate",
        "skillId": "diarama"
      },
      {
        "skill": "Magaru",
        "learnedAt": "Innate",
        "skillId": "magaru"
      },
      {
        "skill": "Red Wall",
        "learnedAt": 27,
        "skillId": "red-wall"
      },
      {
        "skill": "Garula",
        "learnedAt": 29,
        "skillId": "garula"
      },
      {
        "skill": "Regenerate 2",
        "learnedAt": 31,
        "skillId": "regenerate-2"
      },
      {
        "skill": "Mind Charge",
        "learnedAt": 32,
        "skillId": "mind-charge"
      }
    ],
    "inheritanceType": "Ice",
    "location": "Marukyu Striptease; Void Quest",
    "editorialNote": "Magic-focused with Ice nullification; Fire weakness.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Titania",
    "aliases": [],
    "baseStats": {
      "Strength": 12,
      "Magic": 23,
      "Endurance": 15,
      "Agility": 19,
      "Luck": 16
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ice",
    "inheritanceEligibleCategories": [
      "Physical",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "diarama",
        "skill": "Diarama"
      },
      {
        "skillId": "magaru",
        "skill": "Magaru"
      }
    ],
    "skillProgression": [
      {
        "skillId": "diarama",
        "skill": "Diarama",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "magaru",
        "skill": "Magaru",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "red-wall",
        "skill": "Red Wall",
        "level": 27,
        "learnedAt": 27,
        "starting": false
      },
      {
        "skillId": "garula",
        "skill": "Garula",
        "level": 29,
        "learnedAt": 29,
        "starting": false
      },
      {
        "skillId": "regenerate-2",
        "skill": "Regenerate 2",
        "level": 31,
        "learnedAt": 31,
        "starting": false
      },
      {
        "skillId": "mind-charge",
        "skill": "Mind Charge",
        "level": 32,
        "learnedAt": 32,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 104,
    "fusionRecipeCount": 104,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 26,
    "minProtagonistLevel": 26,
    "shuffleTimeDungeons": [
      "Marukyu Striptease",
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Magic-focused with Ice nullification; Fire weakness.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/titania/",
    "profileUrl": "https://persona.mtwildwood.net/personas/titania/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease",
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 26,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "gorgon",
    "name": "Gorgon",
    "level": 34,
    "arcana": "Empress",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      20,
      21,
      25,
      24,
      19
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Bufula",
        "learnedAt": "Innate",
        "skillId": "bufula"
      },
      {
        "skill": "Me Patra",
        "learnedAt": "Innate",
        "skillId": "me-patra"
      },
      {
        "skill": "Crazy Chain",
        "learnedAt": 35,
        "skillId": "crazy-chain"
      },
      {
        "skill": "Null Confuse",
        "learnedAt": 36,
        "skillId": "null-confuse"
      },
      {
        "skill": "Mabufula",
        "learnedAt": 38,
        "skillId": "mabufula"
      },
      {
        "skill": "Ice Boost",
        "learnedAt": 39,
        "skillId": "ice-boost"
      }
    ],
    "inheritanceType": "Ice",
    "location": "Void Quest; Secret Laboratory",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Gorgon",
    "aliases": [],
    "baseStats": {
      "Strength": 20,
      "Magic": 21,
      "Endurance": 25,
      "Agility": 24,
      "Luck": 19
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ice",
    "inheritanceEligibleCategories": [
      "Physical",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "bufula",
        "skill": "Bufula"
      },
      {
        "skillId": "me-patra",
        "skill": "Me Patra"
      }
    ],
    "skillProgression": [
      {
        "skillId": "bufula",
        "skill": "Bufula",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "me-patra",
        "skill": "Me Patra",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "crazy-chain",
        "skill": "Crazy Chain",
        "level": 35,
        "learnedAt": 35,
        "starting": false
      },
      {
        "skillId": "null-confuse",
        "skill": "Null Confuse",
        "level": 36,
        "learnedAt": 36,
        "starting": false
      },
      {
        "skillId": "mabufula",
        "skill": "Mabufula",
        "level": 38,
        "learnedAt": 38,
        "starting": false
      },
      {
        "skillId": "ice-boost",
        "skill": "Ice Boost",
        "level": 39,
        "learnedAt": 39,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 164,
    "fusionRecipeCount": 164,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 34,
    "minProtagonistLevel": 34,
    "shuffleTimeDungeons": [
      "Void Quest",
      "Secret Laboratory"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/gorgon/",
    "profileUrl": "https://persona.mtwildwood.net/personas/gorgon/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest",
        "Secret Laboratory"
      ],
      "fusionMinimumProtagonistLevel": 34,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "oberon",
    "name": "Oberon",
    "level": 12,
    "arcana": "Emperor",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      10,
      12,
      8,
      8,
      5
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Zio",
        "learnedAt": "Innate",
        "skillId": "zio"
      },
      {
        "skill": "Arm Chopper",
        "learnedAt": "Innate",
        "skillId": "arm-chopper"
      },
      {
        "skill": "Makajam",
        "learnedAt": 13,
        "skillId": "makajam"
      },
      {
        "skill": "Media",
        "learnedAt": 14,
        "skillId": "media"
      },
      {
        "skill": "Elec Boost",
        "learnedAt": 15,
        "skillId": "elec-boost"
      },
      {
        "skill": "Mazio",
        "learnedAt": 16,
        "skillId": "mazio"
      },
      {
        "skill": "Dodge Wind",
        "learnedAt": 17,
        "skillId": "dodge-wind"
      }
    ],
    "inheritanceType": "Electric",
    "location": "Steamy Bathhouse",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Wind"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Oberon",
    "aliases": [],
    "baseStats": {
      "Strength": 10,
      "Magic": 12,
      "Endurance": 8,
      "Agility": 8,
      "Luck": 5
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "elec",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "zio",
        "skill": "Zio"
      },
      {
        "skillId": "arm-chopper",
        "skill": "Arm Chopper"
      }
    ],
    "skillProgression": [
      {
        "skillId": "zio",
        "skill": "Zio",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "arm-chopper",
        "skill": "Arm Chopper",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "makajam",
        "skill": "Makajam",
        "level": 13,
        "learnedAt": 13,
        "starting": false
      },
      {
        "skillId": "media",
        "skill": "Media",
        "level": 14,
        "learnedAt": 14,
        "starting": false
      },
      {
        "skillId": "elec-boost",
        "skill": "Elec Boost",
        "level": 15,
        "learnedAt": 15,
        "starting": false
      },
      {
        "skillId": "mazio",
        "skill": "Mazio",
        "level": 16,
        "learnedAt": 16,
        "starting": false
      },
      {
        "skillId": "dodge-wind",
        "skill": "Dodge Wind",
        "level": 17,
        "learnedAt": 17,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 11,
    "fusionRecipeCount": 11,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 12,
    "minProtagonistLevel": 12,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/oberon/",
    "profileUrl": "https://persona.mtwildwood.net/personas/oberon/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 12,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "king-frost",
    "name": "King Frost",
    "level": 22,
    "arcana": "Emperor",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      11,
      20,
      17,
      13,
      12
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "drain",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Bufula",
        "learnedAt": "Innate",
        "skillId": "bufula"
      },
      {
        "skill": "Mabufu",
        "learnedAt": "Innate",
        "skillId": "mabufu"
      },
      {
        "skill": "Ice Break",
        "learnedAt": "Innate",
        "skillId": "ice-break"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": 23,
        "skillId": "rakukaja"
      },
      {
        "skill": "Dodge Fire",
        "learnedAt": 24,
        "skillId": "dodge-fire"
      },
      {
        "skill": "Ice Boost",
        "learnedAt": 26,
        "skillId": "ice-boost"
      },
      {
        "skill": "Null Fire",
        "learnedAt": 27,
        "skillId": "null-fire"
      },
      {
        "skill": "Anima Freeze",
        "learnedAt": 28,
        "skillId": "anima-freeze"
      }
    ],
    "inheritanceType": "Ice",
    "location": "Marukyu Striptease",
    "editorialNote": "Ice specialist with Ice drain; Fire weakness needs coverage.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "King Frost",
    "aliases": [],
    "baseStats": {
      "Strength": 11,
      "Magic": 20,
      "Endurance": 17,
      "Agility": 13,
      "Luck": 12
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "drain",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ice",
    "inheritanceEligibleCategories": [
      "Physical",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "bufula",
        "skill": "Bufula"
      },
      {
        "skillId": "mabufu",
        "skill": "Mabufu"
      },
      {
        "skillId": "ice-break",
        "skill": "Ice Break"
      }
    ],
    "skillProgression": [
      {
        "skillId": "bufula",
        "skill": "Bufula",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mabufu",
        "skill": "Mabufu",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "ice-break",
        "skill": "Ice Break",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakukaja",
        "skill": "Rakukaja",
        "level": 23,
        "learnedAt": 23,
        "starting": false
      },
      {
        "skillId": "dodge-fire",
        "skill": "Dodge Fire",
        "level": 24,
        "learnedAt": 24,
        "starting": false
      },
      {
        "skillId": "ice-boost",
        "skill": "Ice Boost",
        "level": 26,
        "learnedAt": 26,
        "starting": false
      },
      {
        "skillId": "null-fire",
        "skill": "Null Fire",
        "level": 27,
        "learnedAt": 27,
        "starting": false
      },
      {
        "skillId": "anima-freeze",
        "skill": "Anima Freeze",
        "level": 28,
        "learnedAt": 28,
        "starting": false
      }
    ],
    "naturalSkillCount": 8,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 72,
    "fusionRecipeCount": 72,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 22,
    "minProtagonistLevel": 22,
    "shuffleTimeDungeons": [
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Ice specialist with Ice drain; Fire weakness needs coverage.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/king-frost/",
    "profileUrl": "https://persona.mtwildwood.net/personas/king-frost/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 22,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "setanta",
    "name": "Setanta",
    "level": 34,
    "arcana": "Emperor",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      23,
      21,
      25,
      24,
      16
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Fatal End",
        "learnedAt": "Innate",
        "skillId": "fatal-end"
      },
      {
        "skill": "Zionga",
        "learnedAt": "Innate",
        "skillId": "zionga"
      },
      {
        "skill": "Sharp Student",
        "learnedAt": "Innate",
        "skillId": "sharp-student"
      },
      {
        "skill": "Counterstrike",
        "learnedAt": 36,
        "skillId": "counterstrike"
      },
      {
        "skill": "Power Charge",
        "learnedAt": 38,
        "skillId": "power-charge"
      },
      {
        "skill": "Auto-Maraku",
        "learnedAt": 39,
        "skillId": "auto-maraku"
      },
      {
        "skill": "Null Fire",
        "learnedAt": 40,
        "skillId": "null-fire"
      }
    ],
    "inheritanceType": "Electric",
    "location": "Void Quest; Secret Laboratory",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Wind"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Setanta",
    "aliases": [],
    "baseStats": {
      "Strength": 23,
      "Magic": 21,
      "Endurance": 25,
      "Agility": 24,
      "Luck": 16
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "elec",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "fatal-end",
        "skill": "Fatal End"
      },
      {
        "skillId": "zionga",
        "skill": "Zionga"
      },
      {
        "skillId": "sharp-student",
        "skill": "Sharp Student"
      }
    ],
    "skillProgression": [
      {
        "skillId": "fatal-end",
        "skill": "Fatal End",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "zionga",
        "skill": "Zionga",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "sharp-student",
        "skill": "Sharp Student",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "counterstrike",
        "skill": "Counterstrike",
        "level": 36,
        "learnedAt": 36,
        "starting": false
      },
      {
        "skillId": "power-charge",
        "skill": "Power Charge",
        "level": 38,
        "learnedAt": 38,
        "starting": false
      },
      {
        "skillId": "auto-maraku",
        "skill": "Auto-Maraku",
        "level": 39,
        "learnedAt": 39,
        "starting": false
      },
      {
        "skillId": "null-fire",
        "skill": "Null Fire",
        "level": 40,
        "learnedAt": 40,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 196,
    "fusionRecipeCount": 196,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 34,
    "minProtagonistLevel": 34,
    "shuffleTimeDungeons": [
      "Void Quest",
      "Secret Laboratory"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/setanta/",
    "profileUrl": "https://persona.mtwildwood.net/personas/setanta/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest",
        "Secret Laboratory"
      ],
      "fusionMinimumProtagonistLevel": 34,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "omoikane",
    "name": "Omoikane",
    "level": 7,
    "arcana": "Hierophant",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      5,
      8,
      5,
      4,
      6
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Zio",
        "learnedAt": "Innate",
        "skillId": "zio"
      },
      {
        "skill": "Sukunda",
        "learnedAt": "Innate",
        "skillId": "sukunda"
      },
      {
        "skill": "Tarunda",
        "learnedAt": "Innate",
        "skillId": "tarunda"
      },
      {
        "skill": "Poison Mist",
        "learnedAt": 8,
        "skillId": "poison-mist"
      },
      {
        "skill": "Resist Wind",
        "learnedAt": 9,
        "skillId": "resist-wind"
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 10,
        "skillId": "dodge-ice"
      },
      {
        "skill": "Resist Poison",
        "learnedAt": 11,
        "skillId": "resist-poison"
      },
      {
        "skill": "Resist Elec",
        "learnedAt": 12,
        "skillId": "resist-elec"
      }
    ],
    "inheritanceType": "Electric",
    "location": "Yukiko's Castle; Steamy Bathhouse",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Wind"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Omoikane",
    "aliases": [],
    "baseStats": {
      "Strength": 5,
      "Magic": 8,
      "Endurance": 5,
      "Agility": 4,
      "Luck": 6
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "elec",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "zio",
        "skill": "Zio"
      },
      {
        "skillId": "sukunda",
        "skill": "Sukunda"
      },
      {
        "skillId": "tarunda",
        "skill": "Tarunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "zio",
        "skill": "Zio",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "sukunda",
        "skill": "Sukunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "tarunda",
        "skill": "Tarunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "poison-mist",
        "skill": "Poison Mist",
        "level": 8,
        "learnedAt": 8,
        "starting": false
      },
      {
        "skillId": "resist-wind",
        "skill": "Resist Wind",
        "level": 9,
        "learnedAt": 9,
        "starting": false
      },
      {
        "skillId": "dodge-ice",
        "skill": "Dodge Ice",
        "level": 10,
        "learnedAt": 10,
        "starting": false
      },
      {
        "skillId": "resist-poison",
        "skill": "Resist Poison",
        "level": 11,
        "learnedAt": 11,
        "starting": false
      },
      {
        "skillId": "resist-elec",
        "skill": "Resist Elec",
        "level": 12,
        "learnedAt": 12,
        "starting": false
      }
    ],
    "naturalSkillCount": 8,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 7,
    "fusionRecipeCount": 7,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 7,
    "minProtagonistLevel": 7,
    "shuffleTimeDungeons": [
      "Yukiko's Castle",
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/omoikane/",
    "profileUrl": "https://persona.mtwildwood.net/personas/omoikane/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle",
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 7,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "anzu",
    "name": "Anzu",
    "level": 15,
    "arcana": "Hierophant",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      9,
      11,
      10,
      13,
      9
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "resist",
      "Wind": "null",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Garu",
        "learnedAt": "Innate",
        "skillId": "garu"
      },
      {
        "skill": "Balzac",
        "learnedAt": "Innate",
        "skillId": "balzac"
      },
      {
        "skill": "Alertness",
        "learnedAt": "Innate",
        "skillId": "alertness"
      },
      {
        "skill": "Magaru",
        "learnedAt": 17,
        "skillId": "magaru"
      },
      {
        "skill": "Red Wall",
        "learnedAt": 18,
        "skillId": "red-wall"
      },
      {
        "skill": "Mahama",
        "learnedAt": 19,
        "skillId": "mahama"
      },
      {
        "skill": "Auto-Sukukaja",
        "learnedAt": 20,
        "skillId": "auto-sukukaja"
      }
    ],
    "inheritanceType": "Wind",
    "location": "Steamy Bathhouse",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Electric"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Anzu",
    "aliases": [],
    "baseStats": {
      "Strength": 9,
      "Magic": 11,
      "Endurance": 10,
      "Agility": 13,
      "Luck": 9
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "resist",
      "Wind": "null",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "wind",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "garu",
        "skill": "Garu"
      },
      {
        "skillId": "balzac",
        "skill": "Balzac"
      },
      {
        "skillId": "alertness",
        "skill": "Alertness"
      }
    ],
    "skillProgression": [
      {
        "skillId": "garu",
        "skill": "Garu",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "balzac",
        "skill": "Balzac",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "alertness",
        "skill": "Alertness",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "magaru",
        "skill": "Magaru",
        "level": 17,
        "learnedAt": 17,
        "starting": false
      },
      {
        "skillId": "red-wall",
        "skill": "Red Wall",
        "level": 18,
        "learnedAt": 18,
        "starting": false
      },
      {
        "skillId": "mahama",
        "skill": "Mahama",
        "level": 19,
        "learnedAt": 19,
        "starting": false
      },
      {
        "skillId": "auto-sukukaja",
        "skill": "Auto-Sukukaja",
        "level": 20,
        "learnedAt": 20,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 50,
    "fusionRecipeCount": 50,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 15,
    "minProtagonistLevel": 15,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/anzu/",
    "profileUrl": "https://persona.mtwildwood.net/personas/anzu/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 15,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "shiisaa",
    "name": "Shiisaa",
    "level": 21,
    "arcana": "Hierophant",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      18,
      18,
      9,
      14,
      11
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "resist",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Mazio",
        "learnedAt": "Innate",
        "skillId": "mazio"
      },
      {
        "skill": "Balzac",
        "learnedAt": "Innate",
        "skillId": "balzac"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": 22,
        "skillId": "rakukaja"
      },
      {
        "skill": "Zionga",
        "learnedAt": 23,
        "skillId": "zionga"
      },
      {
        "skill": "Silence Boost",
        "learnedAt": 24,
        "skillId": "silence-boost"
      },
      {
        "skill": "Resist Fire",
        "learnedAt": 25,
        "skillId": "resist-fire"
      },
      {
        "skill": "Null Rage",
        "learnedAt": 26,
        "skillId": "null-rage"
      }
    ],
    "inheritanceType": "Electric",
    "location": "Steamy Bathhouse; Marukyu Striptease",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Wind"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Shiisaa",
    "aliases": [],
    "baseStats": {
      "Strength": 18,
      "Magic": 18,
      "Endurance": 9,
      "Agility": 14,
      "Luck": 11
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "resist",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "weak"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "elec",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mazio",
        "skill": "Mazio"
      },
      {
        "skillId": "balzac",
        "skill": "Balzac"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mazio",
        "skill": "Mazio",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "balzac",
        "skill": "Balzac",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakukaja",
        "skill": "Rakukaja",
        "level": 22,
        "learnedAt": 22,
        "starting": false
      },
      {
        "skillId": "zionga",
        "skill": "Zionga",
        "level": 23,
        "learnedAt": 23,
        "starting": false
      },
      {
        "skillId": "silence-boost",
        "skill": "Silence Boost",
        "level": 24,
        "learnedAt": 24,
        "starting": false
      },
      {
        "skillId": "resist-fire",
        "skill": "Resist Fire",
        "level": 25,
        "learnedAt": 25,
        "starting": false
      },
      {
        "skillId": "null-rage",
        "skill": "Null Rage",
        "level": 26,
        "learnedAt": 26,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 78,
    "fusionRecipeCount": 78,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 21,
    "minProtagonistLevel": 21,
    "shuffleTimeDungeons": [
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/shiisaa/",
    "profileUrl": "https://persona.mtwildwood.net/personas/shiisaa/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart",
      "megatenwiki-p4g-persona-list",
      "gameriv-p4g-persona-list"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "shuffleTimeLocations",
        "status": "source_disagreement",
        "note": "Megami Tensei Wiki's P4G aggregate lists Steamy Bathhouse and Marukyu Striptease; GameFAQs and GameRiv list Marukyu Striptease only. Keep the additional Steamy Bathhouse claim as an unresolved location disagreement.",
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "gameriv-p4g-persona-list"
        ]
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 21,
      "status": "source_disagreement",
      "notes": "Megami Tensei Wiki's P4G aggregate lists Steamy Bathhouse and Marukyu Striptease; GameFAQs and GameRiv list Marukyu Striptease only. Keep the additional Steamy Bathhouse claim as an unresolved location disagreement."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "unicorn",
    "name": "Unicorn",
    "level": 29,
    "arcana": "Hierophant",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      17,
      22,
      19,
      22,
      14
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Zionga",
        "learnedAt": "Innate",
        "skillId": "zionga"
      },
      {
        "skill": "Mahama",
        "learnedAt": "Innate",
        "skillId": "mahama"
      },
      {
        "skill": "Nervundi",
        "learnedAt": "Innate",
        "skillId": "nervundi"
      },
      {
        "skill": "Dekunda",
        "learnedAt": 31,
        "skillId": "dekunda"
      },
      {
        "skill": "Trafuri",
        "learnedAt": 32,
        "skillId": "trafuri"
      },
      {
        "skill": "Recarm",
        "learnedAt": 33,
        "skillId": "recarm"
      },
      {
        "skill": "Mazionga",
        "learnedAt": 34,
        "skillId": "mazionga"
      }
    ],
    "inheritanceType": "Electric",
    "location": "Marukyu Striptease; Void Quest",
    "editorialNote": "Magic/Agility profile; nulls Ice but is weak to Wind and Dark.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Wind"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Unicorn",
    "aliases": [],
    "baseStats": {
      "Strength": 17,
      "Magic": 22,
      "Endurance": 19,
      "Agility": 22,
      "Luck": 14
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "weak"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "elec",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "zionga",
        "skill": "Zionga"
      },
      {
        "skillId": "mahama",
        "skill": "Mahama"
      },
      {
        "skillId": "nervundi",
        "skill": "Nervundi"
      }
    ],
    "skillProgression": [
      {
        "skillId": "zionga",
        "skill": "Zionga",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mahama",
        "skill": "Mahama",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "nervundi",
        "skill": "Nervundi",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda",
        "level": 31,
        "learnedAt": 31,
        "starting": false
      },
      {
        "skillId": "trafuri",
        "skill": "Trafuri",
        "level": 32,
        "learnedAt": 32,
        "starting": false
      },
      {
        "skillId": "recarm",
        "skill": "Recarm",
        "level": 33,
        "learnedAt": 33,
        "starting": false
      },
      {
        "skillId": "mazionga",
        "skill": "Mazionga",
        "level": 34,
        "learnedAt": 34,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 153,
    "fusionRecipeCount": 153,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 29,
    "minProtagonistLevel": 29,
    "shuffleTimeDungeons": [
      "Marukyu Striptease",
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Magic/Agility profile; nulls Ice but is weak to Wind and Dark.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/unicorn/",
    "profileUrl": "https://persona.mtwildwood.net/personas/unicorn/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease",
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 29,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "flauros",
    "name": "Flauros",
    "level": 36,
    "arcana": "Hierophant",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      30,
      20,
      24,
      20,
      21
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Fatal End",
        "learnedAt": "Innate",
        "skillId": "fatal-end"
      },
      {
        "skill": "Tarukaja",
        "learnedAt": "Innate",
        "skillId": "tarukaja"
      },
      {
        "skill": "Agilao",
        "learnedAt": "Innate",
        "skillId": "agilao"
      },
      {
        "skill": "Herculean Strike",
        "learnedAt": 38,
        "skillId": "herculean-strike"
      },
      {
        "skill": "Apt Pupil",
        "learnedAt": 39,
        "skillId": "apt-pupil"
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 40,
        "skillId": "dodge-ice"
      },
      {
        "skill": "Crazy Chain",
        "learnedAt": 41,
        "skillId": "crazy-chain"
      }
    ],
    "inheritanceType": "Physical",
    "location": "Void Quest; Secret Laboratory",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Almighty",
        "Light",
        "Dark",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Flauros",
    "aliases": [],
    "baseStats": {
      "Strength": 30,
      "Magic": 20,
      "Endurance": 24,
      "Agility": 20,
      "Luck": 21
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "phys",
    "inheritanceEligibleCategories": [
      "Physical",
      "Almighty",
      "Light",
      "Dark",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "fatal-end",
        "skill": "Fatal End"
      },
      {
        "skillId": "tarukaja",
        "skill": "Tarukaja"
      },
      {
        "skillId": "agilao",
        "skill": "Agilao"
      }
    ],
    "skillProgression": [
      {
        "skillId": "fatal-end",
        "skill": "Fatal End",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "tarukaja",
        "skill": "Tarukaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "agilao",
        "skill": "Agilao",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "herculean-strike",
        "skill": "Herculean Strike",
        "level": 38,
        "learnedAt": 38,
        "starting": false
      },
      {
        "skillId": "apt-pupil",
        "skill": "Apt Pupil",
        "level": 39,
        "learnedAt": 39,
        "starting": false
      },
      {
        "skillId": "dodge-ice",
        "skill": "Dodge Ice",
        "level": 40,
        "learnedAt": 40,
        "starting": false
      },
      {
        "skillId": "crazy-chain",
        "skill": "Crazy Chain",
        "level": 41,
        "learnedAt": 41,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 169,
    "fusionRecipeCount": 169,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 36,
    "minProtagonistLevel": 36,
    "shuffleTimeDungeons": [
      "Void Quest",
      "Secret Laboratory"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/flauros/",
    "profileUrl": "https://persona.mtwildwood.net/personas/flauros/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest",
        "Secret Laboratory"
      ],
      "fusionMinimumProtagonistLevel": 36,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "queen-mab",
    "name": "Queen Mab",
    "level": 25,
    "arcana": "Lovers",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      17,
      19,
      15,
      17,
      14
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Zionga",
        "learnedAt": "Innate",
        "skillId": "zionga"
      },
      {
        "skill": "Tentarafoo",
        "learnedAt": "Innate",
        "skillId": "tentarafoo"
      },
      {
        "skill": "Dekunda",
        "learnedAt": "Innate",
        "skillId": "dekunda"
      },
      {
        "skill": "Recarm",
        "learnedAt": 26,
        "skillId": "recarm"
      },
      {
        "skill": "Dodge Wind",
        "learnedAt": 27,
        "skillId": "dodge-wind"
      },
      {
        "skill": "Mazionga",
        "learnedAt": 29,
        "skillId": "mazionga"
      },
      {
        "skill": "Resist Confuse",
        "learnedAt": 30,
        "skillId": "resist-confuse"
      }
    ],
    "inheritanceType": "Electric",
    "location": "Fusion",
    "editorialNote": "Nulls Electric and is weak to Wind; check her actual skill progression before investing.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "P4G sources disagree on whether this profile has a Shuffle Time acquisition route; no specific dungeon pool is confirmed."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "Megami Tensei Wiki and GameFAQs dungeon tables omit a specific pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Wind"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Queen Mab",
    "aliases": [],
    "baseStats": {
      "Strength": 17,
      "Magic": 19,
      "Endurance": 15,
      "Agility": 17,
      "Luck": 14
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "elec",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "zionga",
        "skill": "Zionga"
      },
      {
        "skillId": "tentarafoo",
        "skill": "Tentarafoo"
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "zionga",
        "skill": "Zionga",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "tentarafoo",
        "skill": "Tentarafoo",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "recarm",
        "skill": "Recarm",
        "level": 26,
        "learnedAt": 26,
        "starting": false
      },
      {
        "skillId": "dodge-wind",
        "skill": "Dodge Wind",
        "level": 27,
        "learnedAt": 27,
        "starting": false
      },
      {
        "skillId": "mazionga",
        "skill": "Mazionga",
        "level": 29,
        "learnedAt": 29,
        "starting": false
      },
      {
        "skillId": "resist-confuse",
        "skill": "Resist Confuse",
        "level": 30,
        "learnedAt": 30,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 34,
    "fusionRecipeCount": 34,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 25,
    "minProtagonistLevel": 25,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "source_disagreement",
    "acquisitionMethods": [
      "normal_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Nulls Electric and is weak to Wind; check her actual skill progression before investing.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/queen-mab/",
    "profileUrl": "https://persona.mtwildwood.net/personas/queen-mab/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [
      {
        "field": "shuffleTimeDungeons",
        "status": "source_disagreement",
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "note": "Megami Tensei Wiki P4G location/profile references show fusion-only or no Shuffle Time pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse. GameFAQs dungeon tables do not identify a specific dungeon. No pool is added pending independent confirmation."
      }
    ],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 25,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "ingredient_access_is_route_dependent_no_persona_specific_story_gate_found",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": "Source disagreement: the Megami Tensei Wiki P4G Persona list and individual profile fields indicate fusion-only or no Shuffle Time pool, while hXcHector's aggregate method table lists Shuffle or Shuffle/Fuse. The consulted GameFAQs dungeon tables do not identify a specific dungeon pool. Keep Shuffle Time unconfirmed; do not invent a dungeon."
  },
  {
    "id": "undine",
    "name": "Undine",
    "level": 33,
    "arcana": "Lovers",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      21,
      27,
      13,
      26,
      19
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "drain",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Diarama",
        "learnedAt": "Innate",
        "skillId": "diarama"
      },
      {
        "skill": "Bufula",
        "learnedAt": "Innate",
        "skillId": "bufula"
      },
      {
        "skill": "Posumudi",
        "learnedAt": "Innate",
        "skillId": "posumudi"
      },
      {
        "skill": "Mabufula",
        "learnedAt": 34,
        "skillId": "mabufula"
      },
      {
        "skill": "Mediarama",
        "learnedAt": 36,
        "skillId": "mediarama"
      },
      {
        "skill": "Ice Boost",
        "learnedAt": 37,
        "skillId": "ice-boost"
      }
    ],
    "inheritanceType": "Recovery",
    "location": "Fusion",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "P4G sources disagree on whether this profile has a Shuffle Time acquisition route; no specific dungeon pool is confirmed."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "Megami Tensei Wiki and GameFAQs dungeon tables omit a specific pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Dark"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Undine",
    "aliases": [],
    "baseStats": {
      "Strength": 21,
      "Magic": 27,
      "Endurance": 13,
      "Agility": 26,
      "Luck": 19
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "drain",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "recovery",
    "inheritanceEligibleCategories": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "diarama",
        "skill": "Diarama"
      },
      {
        "skillId": "bufula",
        "skill": "Bufula"
      },
      {
        "skillId": "posumudi",
        "skill": "Posumudi"
      }
    ],
    "skillProgression": [
      {
        "skillId": "diarama",
        "skill": "Diarama",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "bufula",
        "skill": "Bufula",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "posumudi",
        "skill": "Posumudi",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mabufula",
        "skill": "Mabufula",
        "level": 34,
        "learnedAt": 34,
        "starting": false
      },
      {
        "skillId": "mediarama",
        "skill": "Mediarama",
        "level": 36,
        "learnedAt": 36,
        "starting": false
      },
      {
        "skillId": "ice-boost",
        "skill": "Ice Boost",
        "level": 37,
        "learnedAt": 37,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 65,
    "fusionRecipeCount": 65,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 33,
    "minProtagonistLevel": 33,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "source_disagreement",
    "acquisitionMethods": [
      "normal_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/undine/",
    "profileUrl": "https://persona.mtwildwood.net/personas/undine/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [
      {
        "field": "shuffleTimeDungeons",
        "status": "source_disagreement",
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "note": "Megami Tensei Wiki P4G location/profile references show fusion-only or no Shuffle Time pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse. GameFAQs dungeon tables do not identify a specific dungeon. No pool is added pending independent confirmation."
      }
    ],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 33,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "ingredient_access_is_route_dependent_no_persona_specific_story_gate_found",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": "Source disagreement: the Megami Tensei Wiki P4G Persona list and individual profile fields indicate fusion-only or no Shuffle Time pool, while hXcHector's aggregate method table lists Shuffle or Shuffle/Fuse. The consulted GameFAQs dungeon tables do not identify a specific dungeon pool. Keep Shuffle Time unconfirmed; do not invent a dungeon."
  },
  {
    "id": "slime",
    "name": "Slime",
    "level": 2,
    "arcana": "Chariot",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      3,
      2,
      3,
      2,
      3
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Bash",
        "learnedAt": "Innate",
        "skillId": "bash"
      },
      {
        "skill": "Evil Touch",
        "learnedAt": "Innate",
        "skillId": "evil-touch"
      },
      {
        "skill": "Tarunda",
        "learnedAt": 3,
        "skillId": "tarunda"
      },
      {
        "skill": "Red Wall",
        "learnedAt": 4,
        "skillId": "red-wall"
      },
      {
        "skill": "Fear Boost",
        "learnedAt": 5,
        "skillId": "fear-boost"
      },
      {
        "skill": "Resist Physical",
        "learnedAt": 7,
        "skillId": "resist-physical"
      }
    ],
    "inheritanceType": "Physical",
    "location": "Yukiko's Castle",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Almighty",
        "Light",
        "Dark",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Slime",
    "aliases": [],
    "baseStats": {
      "Strength": 3,
      "Magic": 2,
      "Endurance": 3,
      "Agility": 2,
      "Luck": 3
    },
    "affinities": {
      "Physical": "resist",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "phys",
    "inheritanceEligibleCategories": [
      "Physical",
      "Almighty",
      "Light",
      "Dark",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "bash",
        "skill": "Bash"
      },
      {
        "skillId": "evil-touch",
        "skill": "Evil Touch"
      }
    ],
    "skillProgression": [
      {
        "skillId": "bash",
        "skill": "Bash",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "evil-touch",
        "skill": "Evil Touch",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "tarunda",
        "skill": "Tarunda",
        "level": 3,
        "learnedAt": 3,
        "starting": false
      },
      {
        "skillId": "red-wall",
        "skill": "Red Wall",
        "level": 4,
        "learnedAt": 4,
        "starting": false
      },
      {
        "skillId": "fear-boost",
        "skill": "Fear Boost",
        "level": 5,
        "learnedAt": 5,
        "starting": false
      },
      {
        "skillId": "resist-physical",
        "skill": "Resist Physical",
        "level": 7,
        "learnedAt": 7,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 1,
    "fusionRecipeCount": 1,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 2,
    "minProtagonistLevel": 2,
    "shuffleTimeDungeons": [
      "Yukiko's Castle"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/slime/",
    "profileUrl": "https://persona.mtwildwood.net/personas/slime/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle"
      ],
      "fusionMinimumProtagonistLevel": 2,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "nata-taishi",
    "name": "Nata Taishi",
    "level": 6,
    "arcana": "Chariot",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      6,
      2,
      6,
      7,
      4
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Bash",
        "learnedAt": "Innate",
        "skillId": "bash"
      },
      {
        "skill": "Rakunda",
        "learnedAt": "Innate",
        "skillId": "rakunda"
      },
      {
        "skill": "Dekunda",
        "learnedAt": "Innate",
        "skillId": "dekunda"
      },
      {
        "skill": "Sonic Punch",
        "learnedAt": 7,
        "skillId": "sonic-punch"
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 8,
        "skillId": "dodge-ice"
      },
      {
        "skill": "Resist Dizzy",
        "learnedAt": 9,
        "skillId": "resist-dizzy"
      },
      {
        "skill": "Soul Break",
        "learnedAt": 10,
        "skillId": "soul-break"
      }
    ],
    "inheritanceType": "Physical",
    "location": "Yukiko's Castle; Steamy Bathhouse",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Almighty",
        "Light",
        "Dark",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Nata Taishi",
    "aliases": [],
    "baseStats": {
      "Strength": 6,
      "Magic": 2,
      "Endurance": 6,
      "Agility": 7,
      "Luck": 4
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "phys",
    "inheritanceEligibleCategories": [
      "Physical",
      "Almighty",
      "Light",
      "Dark",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "bash",
        "skill": "Bash"
      },
      {
        "skillId": "rakunda",
        "skill": "Rakunda"
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "bash",
        "skill": "Bash",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakunda",
        "skill": "Rakunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "sonic-punch",
        "skill": "Sonic Punch",
        "level": 7,
        "learnedAt": 7,
        "starting": false
      },
      {
        "skillId": "dodge-ice",
        "skill": "Dodge Ice",
        "level": 8,
        "learnedAt": 8,
        "starting": false
      },
      {
        "skillId": "resist-dizzy",
        "skill": "Resist Dizzy",
        "level": 9,
        "learnedAt": 9,
        "starting": false
      },
      {
        "skillId": "soul-break",
        "skill": "Soul Break",
        "level": 10,
        "learnedAt": 10,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 4,
    "fusionRecipeCount": 4,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 6,
    "minProtagonistLevel": 6,
    "shuffleTimeDungeons": [
      "Yukiko's Castle",
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/nata-taishi/",
    "profileUrl": "https://persona.mtwildwood.net/personas/nata-taishi/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle",
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 6,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "eligor",
    "name": "Eligor",
    "level": 12,
    "arcana": "Chariot",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      11,
      6,
      13,
      8,
      5
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Poison Skewer",
        "learnedAt": "Innate",
        "skillId": "poison-skewer"
      },
      {
        "skill": "Agi",
        "learnedAt": "Innate",
        "skillId": "agi"
      },
      {
        "skill": "Maragi",
        "learnedAt": 13,
        "skillId": "maragi"
      },
      {
        "skill": "Arm Chopper",
        "learnedAt": 14,
        "skillId": "arm-chopper"
      },
      {
        "skill": "Fire Boost",
        "learnedAt": 15,
        "skillId": "fire-boost"
      },
      {
        "skill": "Soul Break",
        "learnedAt": 16,
        "skillId": "soul-break"
      },
      {
        "skill": "Resist Exhaust",
        "learnedAt": 17,
        "skillId": "resist-exhaust"
      }
    ],
    "inheritanceType": "Physical",
    "location": "Steamy Bathhouse",
    "editorialNote": "Consider this profile for its ailment / control role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Almighty",
        "Light",
        "Dark",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Eligor",
    "aliases": [],
    "baseStats": {
      "Strength": 11,
      "Magic": 6,
      "Endurance": 13,
      "Agility": 8,
      "Luck": 5
    },
    "affinities": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "null"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "phys",
    "inheritanceEligibleCategories": [
      "Physical",
      "Almighty",
      "Light",
      "Dark",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "poison-skewer",
        "skill": "Poison Skewer"
      },
      {
        "skillId": "agi",
        "skill": "Agi"
      }
    ],
    "skillProgression": [
      {
        "skillId": "poison-skewer",
        "skill": "Poison Skewer",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "agi",
        "skill": "Agi",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "maragi",
        "skill": "Maragi",
        "level": 13,
        "learnedAt": 13,
        "starting": false
      },
      {
        "skillId": "arm-chopper",
        "skill": "Arm Chopper",
        "level": 14,
        "learnedAt": 14,
        "starting": false
      },
      {
        "skillId": "fire-boost",
        "skill": "Fire Boost",
        "level": 15,
        "learnedAt": 15,
        "starting": false
      },
      {
        "skillId": "soul-break",
        "skill": "Soul Break",
        "level": 16,
        "learnedAt": 16,
        "starting": false
      },
      {
        "skillId": "resist-exhaust",
        "skill": "Resist Exhaust",
        "level": 17,
        "learnedAt": 17,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 21,
    "fusionRecipeCount": 21,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 12,
    "minProtagonistLevel": 12,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Ailment / control",
    "editorial": {
      "role": "Ailment / control",
      "recommendation": "Consider this profile for its ailment / control role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/eligor/",
    "profileUrl": "https://persona.mtwildwood.net/personas/eligor/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 12,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "ara-mitama",
    "name": "Ara Mitama",
    "level": 18,
    "arcana": "Chariot",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      11,
      11,
      11,
      11,
      11
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Assault Dive",
        "learnedAt": "Innate",
        "skillId": "assault-dive"
      },
      {
        "skill": "Rakunda",
        "learnedAt": "Innate",
        "skillId": "rakunda"
      },
      {
        "skill": "Tarukaja",
        "learnedAt": 20,
        "skillId": "tarukaja"
      },
      {
        "skill": "Sharp Student",
        "learnedAt": 21,
        "skillId": "sharp-student"
      },
      {
        "skill": "Blue Wall",
        "learnedAt": 22,
        "skillId": "blue-wall"
      },
      {
        "skill": "Dodge Elec",
        "learnedAt": 23,
        "skillId": "dodge-elec"
      }
    ],
    "inheritanceType": "Physical",
    "location": "Steamy Bathhouse; Marukyu Striptease",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Almighty",
        "Light",
        "Dark",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Ara Mitama",
    "aliases": [],
    "baseStats": {
      "Strength": 11,
      "Magic": 11,
      "Endurance": 11,
      "Agility": 11,
      "Luck": 11
    },
    "affinities": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "phys",
    "inheritanceEligibleCategories": [
      "Physical",
      "Almighty",
      "Light",
      "Dark",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "assault-dive",
        "skill": "Assault Dive"
      },
      {
        "skillId": "rakunda",
        "skill": "Rakunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "assault-dive",
        "skill": "Assault Dive",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakunda",
        "skill": "Rakunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "tarukaja",
        "skill": "Tarukaja",
        "level": 20,
        "learnedAt": 20,
        "starting": false
      },
      {
        "skillId": "sharp-student",
        "skill": "Sharp Student",
        "level": 21,
        "learnedAt": 21,
        "starting": false
      },
      {
        "skillId": "blue-wall",
        "skill": "Blue Wall",
        "level": 22,
        "learnedAt": 22,
        "starting": false
      },
      {
        "skillId": "dodge-elec",
        "skill": "Dodge Elec",
        "level": 23,
        "learnedAt": 23,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 36,
    "fusionRecipeCount": 36,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 18,
    "minProtagonistLevel": 18,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse",
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/ara-mitama/",
    "profileUrl": "https://persona.mtwildwood.net/personas/ara-mitama/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse",
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 18,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "ares",
    "name": "Ares",
    "level": 25,
    "arcana": "Chariot",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      18,
      15,
      20,
      15,
      14
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "null",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Gale Slash",
        "learnedAt": "Innate",
        "skillId": "gale-slash"
      },
      {
        "skill": "Counter",
        "learnedAt": "Innate",
        "skillId": "counter"
      },
      {
        "skill": "Dodge Wind",
        "learnedAt": 27,
        "skillId": "dodge-wind"
      },
      {
        "skill": "Rampage",
        "learnedAt": 28,
        "skillId": "rampage"
      },
      {
        "skill": "Dekaja",
        "learnedAt": 29,
        "skillId": "dekaja"
      },
      {
        "skill": "Power Charge",
        "learnedAt": 30,
        "skillId": "power-charge"
      }
    ],
    "inheritanceType": "Physical",
    "location": "Marukyu Striptease",
    "editorialNote": "Physical-resistant and nulls Light; weak to Wind.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Almighty",
        "Light",
        "Dark",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Ares",
    "aliases": [],
    "baseStats": {
      "Strength": 18,
      "Magic": 15,
      "Endurance": 20,
      "Agility": 15,
      "Luck": 14
    },
    "affinities": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "null",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "phys",
    "inheritanceEligibleCategories": [
      "Physical",
      "Almighty",
      "Light",
      "Dark",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "gale-slash",
        "skill": "Gale Slash"
      },
      {
        "skillId": "counter",
        "skill": "Counter"
      }
    ],
    "skillProgression": [
      {
        "skillId": "gale-slash",
        "skill": "Gale Slash",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "counter",
        "skill": "Counter",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dodge-wind",
        "skill": "Dodge Wind",
        "level": 27,
        "learnedAt": 27,
        "starting": false
      },
      {
        "skillId": "rampage",
        "skill": "Rampage",
        "level": 28,
        "learnedAt": 28,
        "starting": false
      },
      {
        "skillId": "dekaja",
        "skill": "Dekaja",
        "level": 29,
        "learnedAt": 29,
        "starting": false
      },
      {
        "skillId": "power-charge",
        "skill": "Power Charge",
        "level": 30,
        "learnedAt": 30,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 83,
    "fusionRecipeCount": 83,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 25,
    "minProtagonistLevel": 25,
    "shuffleTimeDungeons": [
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Physical-resistant and nulls Light; weak to Wind.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/ares/",
    "profileUrl": "https://persona.mtwildwood.net/personas/ares/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 25,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "angel",
    "name": "Angel",
    "level": 4,
    "arcana": "Justice",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      4,
      5,
      2,
      5,
      3
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "resist",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Garu",
        "learnedAt": "Innate",
        "skillId": "garu"
      },
      {
        "skill": "Patra",
        "learnedAt": "Innate",
        "skillId": "patra"
      },
      {
        "skill": "Hama",
        "learnedAt": 5,
        "skillId": "hama"
      },
      {
        "skill": "Sukukaja",
        "learnedAt": 6,
        "skillId": "sukukaja"
      },
      {
        "skill": "Regenerate 1",
        "learnedAt": 8,
        "skillId": "regenerate-1"
      },
      {
        "skill": "Hama Boost",
        "learnedAt": 9,
        "skillId": "hama-boost"
      }
    ],
    "inheritanceType": "Wind",
    "location": "Yukiko's Castle",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Electric"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Angel",
    "aliases": [],
    "baseStats": {
      "Strength": 4,
      "Magic": 5,
      "Endurance": 2,
      "Agility": 5,
      "Luck": 3
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "resist",
      "Dark": "weak"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "wind",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "garu",
        "skill": "Garu"
      },
      {
        "skillId": "patra",
        "skill": "Patra"
      }
    ],
    "skillProgression": [
      {
        "skillId": "garu",
        "skill": "Garu",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "patra",
        "skill": "Patra",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "hama",
        "skill": "Hama",
        "level": 5,
        "learnedAt": 5,
        "starting": false
      },
      {
        "skillId": "sukukaja",
        "skill": "Sukukaja",
        "level": 6,
        "learnedAt": 6,
        "starting": false
      },
      {
        "skillId": "regenerate-1",
        "skill": "Regenerate 1",
        "level": 8,
        "learnedAt": 8,
        "starting": false
      },
      {
        "skillId": "hama-boost",
        "skill": "Hama Boost",
        "level": 9,
        "learnedAt": 9,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 2,
    "fusionRecipeCount": 2,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 4,
    "minProtagonistLevel": 4,
    "shuffleTimeDungeons": [
      "Yukiko's Castle"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/angel/",
    "profileUrl": "https://persona.mtwildwood.net/personas/angel/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle"
      ],
      "fusionMinimumProtagonistLevel": 4,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "archangel",
    "name": "Archangel",
    "level": 11,
    "arcana": "Justice",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      8,
      9,
      7,
      7,
      9
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "null",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Hama",
        "learnedAt": "Innate",
        "skillId": "hama"
      },
      {
        "skill": "Double Fangs",
        "learnedAt": "Innate",
        "skillId": "double-fangs"
      },
      {
        "skill": "Patra",
        "learnedAt": "Innate",
        "skillId": "patra"
      },
      {
        "skill": "Media",
        "learnedAt": 12,
        "skillId": "media"
      },
      {
        "skill": "Muzzle Shot",
        "learnedAt": 13,
        "skillId": "muzzle-shot"
      },
      {
        "skill": "Sharp Student",
        "learnedAt": 14,
        "skillId": "sharp-student"
      },
      {
        "skill": "Survive Dark",
        "learnedAt": 15,
        "skillId": "survive-dark"
      }
    ],
    "inheritanceType": "Light",
    "location": "Steamy Bathhouse",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Dark",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Archangel",
    "aliases": [],
    "baseStats": {
      "Strength": 8,
      "Magic": 9,
      "Endurance": 7,
      "Agility": 7,
      "Luck": 9
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "null",
      "Dark": "weak"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "light",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "hama",
        "skill": "Hama"
      },
      {
        "skillId": "double-fangs",
        "skill": "Double Fangs"
      },
      {
        "skillId": "patra",
        "skill": "Patra"
      }
    ],
    "skillProgression": [
      {
        "skillId": "hama",
        "skill": "Hama",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "double-fangs",
        "skill": "Double Fangs",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "patra",
        "skill": "Patra",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "media",
        "skill": "Media",
        "level": 12,
        "learnedAt": 12,
        "starting": false
      },
      {
        "skillId": "muzzle-shot",
        "skill": "Muzzle Shot",
        "level": 13,
        "learnedAt": 13,
        "starting": false
      },
      {
        "skillId": "sharp-student",
        "skill": "Sharp Student",
        "level": 14,
        "learnedAt": 14,
        "starting": false
      },
      {
        "skillId": "survive-dark",
        "skill": "Survive Dark",
        "level": 15,
        "learnedAt": 15,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 30,
    "fusionRecipeCount": 30,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 11,
    "minProtagonistLevel": 11,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/archangel/",
    "profileUrl": "https://persona.mtwildwood.net/personas/archangel/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 11,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "principality",
    "name": "Principality",
    "level": 19,
    "arcana": "Justice",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      11,
      15,
      10,
      18,
      10
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "null",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Hama",
        "learnedAt": "Innate",
        "skillId": "hama"
      },
      {
        "skill": "Twin Shot",
        "learnedAt": "Innate",
        "skillId": "twin-shot"
      },
      {
        "skill": "Mahama",
        "learnedAt": 21,
        "skillId": "mahama"
      },
      {
        "skill": "Media",
        "learnedAt": 22,
        "skillId": "media"
      },
      {
        "skill": "Resist Confuse",
        "learnedAt": 23,
        "skillId": "resist-confuse"
      },
      {
        "skill": "Survive Dark",
        "learnedAt": 24,
        "skillId": "survive-dark"
      },
      {
        "skill": "Tetraja",
        "learnedAt": 25,
        "skillId": "tetraja"
      }
    ],
    "inheritanceType": "Light",
    "location": "Steamy Bathhouse; Marukyu Striptease",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Dark",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Principality",
    "aliases": [],
    "baseStats": {
      "Strength": 11,
      "Magic": 15,
      "Endurance": 10,
      "Agility": 18,
      "Luck": 10
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "null",
      "Dark": "weak"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "light",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "hama",
        "skill": "Hama"
      },
      {
        "skillId": "twin-shot",
        "skill": "Twin Shot"
      }
    ],
    "skillProgression": [
      {
        "skillId": "hama",
        "skill": "Hama",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "twin-shot",
        "skill": "Twin Shot",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mahama",
        "skill": "Mahama",
        "level": 21,
        "learnedAt": 21,
        "starting": false
      },
      {
        "skillId": "media",
        "skill": "Media",
        "level": 22,
        "learnedAt": 22,
        "starting": false
      },
      {
        "skillId": "resist-confuse",
        "skill": "Resist Confuse",
        "level": 23,
        "learnedAt": 23,
        "starting": false
      },
      {
        "skillId": "survive-dark",
        "skill": "Survive Dark",
        "level": 24,
        "learnedAt": 24,
        "starting": false
      },
      {
        "skillId": "tetraja",
        "skill": "Tetraja",
        "level": 25,
        "learnedAt": 25,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 82,
    "fusionRecipeCount": 82,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 19,
    "minProtagonistLevel": 19,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse",
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/principality/",
    "profileUrl": "https://persona.mtwildwood.net/personas/principality/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse",
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 19,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "power",
    "name": "Power",
    "level": 27,
    "arcana": "Justice",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      21,
      20,
      11,
      17,
      19
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "normal",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Hama",
        "learnedAt": "Innate",
        "skillId": "hama"
      },
      {
        "skill": "Tentarafoo",
        "learnedAt": "Innate",
        "skillId": "tentarafoo"
      },
      {
        "skill": "Mahama",
        "learnedAt": "Innate",
        "skillId": "mahama"
      },
      {
        "skill": "Zionga",
        "learnedAt": 29,
        "skillId": "zionga"
      },
      {
        "skill": "Power Slash",
        "learnedAt": 30,
        "skillId": "power-slash"
      },
      {
        "skill": "Hama Boost",
        "learnedAt": 31,
        "skillId": "hama-boost"
      },
      {
        "skill": "Survive Dark",
        "learnedAt": 32,
        "skillId": "survive-dark"
      },
      {
        "skill": "Null Confuse",
        "learnedAt": 33,
        "skillId": "null-confuse"
      }
    ],
    "inheritanceType": "Light",
    "location": "Marukyu Striptease; Void Quest",
    "editorialNote": "Strong mixed offense but has two weaknesses; nulls Wind.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Dark",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Power",
    "aliases": [],
    "baseStats": {
      "Strength": 21,
      "Magic": 20,
      "Endurance": 11,
      "Agility": 17,
      "Luck": 19
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "normal",
      "Dark": "weak"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "light",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "hama",
        "skill": "Hama"
      },
      {
        "skillId": "tentarafoo",
        "skill": "Tentarafoo"
      },
      {
        "skillId": "mahama",
        "skill": "Mahama"
      }
    ],
    "skillProgression": [
      {
        "skillId": "hama",
        "skill": "Hama",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "tentarafoo",
        "skill": "Tentarafoo",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mahama",
        "skill": "Mahama",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "zionga",
        "skill": "Zionga",
        "level": 29,
        "learnedAt": 29,
        "starting": false
      },
      {
        "skillId": "power-slash",
        "skill": "Power Slash",
        "level": 30,
        "learnedAt": 30,
        "starting": false
      },
      {
        "skillId": "hama-boost",
        "skill": "Hama Boost",
        "level": 31,
        "learnedAt": 31,
        "starting": false
      },
      {
        "skillId": "survive-dark",
        "skill": "Survive Dark",
        "level": 32,
        "learnedAt": 32,
        "starting": false
      },
      {
        "skillId": "null-confuse",
        "skill": "Null Confuse",
        "level": 33,
        "learnedAt": 33,
        "starting": false
      }
    ],
    "naturalSkillCount": 8,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 132,
    "fusionRecipeCount": 132,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 27,
    "minProtagonistLevel": 27,
    "shuffleTimeDungeons": [
      "Marukyu Striptease",
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Ailment / control",
    "editorial": {
      "role": "Ailment / control",
      "recommendation": "Strong mixed offense but has two weaknesses; nulls Wind.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/power/",
    "profileUrl": "https://persona.mtwildwood.net/personas/power/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease",
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 27,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "virtue",
    "name": "Virtue",
    "level": 33,
    "arcana": "Justice",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      22,
      29,
      21,
      19,
      15
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "null",
      "Wind": "normal",
      "Light": "null",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Mahama",
        "learnedAt": "Innate",
        "skillId": "mahama"
      },
      {
        "skill": "Garula",
        "learnedAt": "Innate",
        "skillId": "garula"
      },
      {
        "skill": "Posumudi",
        "learnedAt": "Innate",
        "skillId": "posumudi"
      },
      {
        "skill": "Fatal End",
        "learnedAt": 35,
        "skillId": "fatal-end"
      },
      {
        "skill": "Blue Wall",
        "learnedAt": 37,
        "skillId": "blue-wall"
      },
      {
        "skill": "Hama Boost",
        "learnedAt": 38,
        "skillId": "hama-boost"
      },
      {
        "skill": "Resist Dark",
        "learnedAt": 39,
        "skillId": "resist-dark"
      }
    ],
    "inheritanceType": "Light",
    "location": "Void Quest",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Dark",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Virtue",
    "aliases": [],
    "baseStats": {
      "Strength": 22,
      "Magic": 29,
      "Endurance": 21,
      "Agility": 19,
      "Luck": 15
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "null",
      "Wind": "normal",
      "Light": "null",
      "Dark": "weak"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "light",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mahama",
        "skill": "Mahama"
      },
      {
        "skillId": "garula",
        "skill": "Garula"
      },
      {
        "skillId": "posumudi",
        "skill": "Posumudi"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mahama",
        "skill": "Mahama",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "garula",
        "skill": "Garula",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "posumudi",
        "skill": "Posumudi",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "fatal-end",
        "skill": "Fatal End",
        "level": 35,
        "learnedAt": 35,
        "starting": false
      },
      {
        "skillId": "blue-wall",
        "skill": "Blue Wall",
        "level": 37,
        "learnedAt": 37,
        "starting": false
      },
      {
        "skillId": "hama-boost",
        "skill": "Hama Boost",
        "level": 38,
        "learnedAt": 38,
        "starting": false
      },
      {
        "skillId": "resist-dark",
        "skill": "Resist Dark",
        "level": 39,
        "learnedAt": 39,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 127,
    "fusionRecipeCount": 127,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 33,
    "minProtagonistLevel": 33,
    "shuffleTimeDungeons": [
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/virtue/",
    "profileUrl": "https://persona.mtwildwood.net/personas/virtue/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 33,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "dominion",
    "name": "Dominion",
    "level": 38,
    "arcana": "Justice",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      22,
      32,
      25,
      24,
      18
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "repel",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Hamaon",
        "learnedAt": "Innate",
        "skillId": "hamaon"
      },
      {
        "skill": "Zionga",
        "learnedAt": "Innate",
        "skillId": "zionga"
      },
      {
        "skill": "Hama Boost",
        "learnedAt": 40,
        "skillId": "hama-boost"
      },
      {
        "skill": "Resist Exhaust",
        "learnedAt": 41,
        "skillId": "resist-exhaust"
      },
      {
        "skill": "Mazionga",
        "learnedAt": 42,
        "skillId": "mazionga"
      },
      {
        "skill": "Survive Dark",
        "learnedAt": 43,
        "skillId": "survive-dark"
      },
      {
        "skill": "Null Dark",
        "learnedAt": 44,
        "skillId": "null-dark"
      }
    ],
    "inheritanceType": "Light",
    "location": "Void Quest; Secret Laboratory",
    "editorialNote": "Consider this profile for its elemental offense role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Dark",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Dominion",
    "aliases": [],
    "baseStats": {
      "Strength": 22,
      "Magic": 32,
      "Endurance": 25,
      "Agility": 24,
      "Luck": 18
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "repel",
      "Dark": "weak"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "light",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "hamaon",
        "skill": "Hamaon"
      },
      {
        "skillId": "zionga",
        "skill": "Zionga"
      }
    ],
    "skillProgression": [
      {
        "skillId": "hamaon",
        "skill": "Hamaon",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "zionga",
        "skill": "Zionga",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "hama-boost",
        "skill": "Hama Boost",
        "level": 40,
        "learnedAt": 40,
        "starting": false
      },
      {
        "skillId": "resist-exhaust",
        "skill": "Resist Exhaust",
        "level": 41,
        "learnedAt": 41,
        "starting": false
      },
      {
        "skillId": "mazionga",
        "skill": "Mazionga",
        "level": 42,
        "learnedAt": 42,
        "starting": false
      },
      {
        "skillId": "survive-dark",
        "skill": "Survive Dark",
        "level": 43,
        "learnedAt": 43,
        "starting": false
      },
      {
        "skillId": "null-dark",
        "skill": "Null Dark",
        "level": 44,
        "learnedAt": 44,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 130,
    "fusionRecipeCount": 130,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 38,
    "minProtagonistLevel": 38,
    "shuffleTimeDungeons": [
      "Void Quest",
      "Secret Laboratory"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Elemental offense",
    "editorial": {
      "role": "Elemental offense",
      "recommendation": "Consider this profile for its elemental offense role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/dominion/",
    "profileUrl": "https://persona.mtwildwood.net/personas/dominion/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest",
        "Secret Laboratory"
      ],
      "fusionMinimumProtagonistLevel": 38,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "forneus",
    "name": "Forneus",
    "level": 6,
    "arcana": "Hermit",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      4,
      5,
      7,
      6,
      3
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Bufu",
        "learnedAt": "Innate",
        "skillId": "bufu"
      },
      {
        "skill": "Skewer",
        "learnedAt": "Innate",
        "skillId": "skewer"
      },
      {
        "skill": "Tarukaja",
        "learnedAt": "Innate",
        "skillId": "tarukaja"
      },
      {
        "skill": "Rakunda",
        "learnedAt": 7,
        "skillId": "rakunda"
      },
      {
        "skill": "Poisma",
        "learnedAt": 8,
        "skillId": "poisma"
      },
      {
        "skill": "Dodge Elec",
        "learnedAt": 10,
        "skillId": "dodge-elec"
      }
    ],
    "inheritanceType": "Ice",
    "location": "Yukiko's Castle; Steamy Bathhouse",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Forneus",
    "aliases": [],
    "baseStats": {
      "Strength": 4,
      "Magic": 5,
      "Endurance": 7,
      "Agility": 6,
      "Luck": 3
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "null"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ice",
    "inheritanceEligibleCategories": [
      "Physical",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "bufu",
        "skill": "Bufu"
      },
      {
        "skillId": "skewer",
        "skill": "Skewer"
      },
      {
        "skillId": "tarukaja",
        "skill": "Tarukaja"
      }
    ],
    "skillProgression": [
      {
        "skillId": "bufu",
        "skill": "Bufu",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "skewer",
        "skill": "Skewer",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "tarukaja",
        "skill": "Tarukaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakunda",
        "skill": "Rakunda",
        "level": 7,
        "learnedAt": 7,
        "starting": false
      },
      {
        "skillId": "poisma",
        "skill": "Poisma",
        "level": 8,
        "learnedAt": 8,
        "starting": false
      },
      {
        "skillId": "dodge-elec",
        "skill": "Dodge Elec",
        "level": 10,
        "learnedAt": 10,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 7,
    "fusionRecipeCount": 7,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 6,
    "minProtagonistLevel": 6,
    "shuffleTimeDungeons": [
      "Yukiko's Castle",
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/forneus/",
    "profileUrl": "https://persona.mtwildwood.net/personas/forneus/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle",
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 6,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "ippon-datara",
    "name": "Ippon-Datara",
    "level": 17,
    "arcana": "Hermit",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      15,
      6,
      14,
      13,
      10
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Mudo",
        "learnedAt": "Innate",
        "skillId": "mudo"
      },
      {
        "skill": "Maragi",
        "learnedAt": "Innate",
        "skillId": "maragi"
      },
      {
        "skill": "Mamudo",
        "learnedAt": 19,
        "skillId": "mamudo"
      },
      {
        "skill": "Agilao",
        "learnedAt": 20,
        "skillId": "agilao"
      },
      {
        "skill": "Rampage",
        "learnedAt": 21,
        "skillId": "rampage"
      },
      {
        "skill": "Mudo Boost",
        "learnedAt": 22,
        "skillId": "mudo-boost"
      }
    ],
    "inheritanceType": "Dark",
    "location": "Steamy Bathhouse; Marukyu Striptease",
    "editorialNote": "Consider this profile for its physical offense role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Dark",
        "Ailment",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Light",
        "Recovery"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Ippon-Datara",
    "aliases": [
      "Ippon Datara"
    ],
    "baseStats": {
      "Strength": 15,
      "Magic": 6,
      "Endurance": 14,
      "Agility": 13,
      "Luck": 10
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "null"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "dark",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Dark",
      "Ailment",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mudo",
        "skill": "Mudo"
      },
      {
        "skillId": "maragi",
        "skill": "Maragi"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mudo",
        "skill": "Mudo",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "maragi",
        "skill": "Maragi",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mamudo",
        "skill": "Mamudo",
        "level": 19,
        "learnedAt": 19,
        "starting": false
      },
      {
        "skillId": "agilao",
        "skill": "Agilao",
        "level": 20,
        "learnedAt": 20,
        "starting": false
      },
      {
        "skillId": "rampage",
        "skill": "Rampage",
        "level": 21,
        "learnedAt": 21,
        "starting": false
      },
      {
        "skillId": "mudo-boost",
        "skill": "Mudo Boost",
        "level": 22,
        "learnedAt": 22,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 75,
    "fusionRecipeCount": 75,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 17,
    "minProtagonistLevel": 17,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse",
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Physical offense",
    "editorial": {
      "role": "Physical offense",
      "recommendation": "Consider this profile for its physical offense role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/ippon-datara/",
    "profileUrl": "https://persona.mtwildwood.net/personas/ippon-datara/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "canonicalName",
        "status": "name_variant",
        "note": "Canonical index spelling is Ippon-Datara; alternate source spelling(s) retained as aliases."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse",
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 17,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "lamia",
    "name": "Lamia",
    "level": 26,
    "arcana": "Hermit",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      16,
      23,
      12,
      20,
      14
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Poison Mist",
        "learnedAt": "Innate",
        "skillId": "poison-mist"
      },
      {
        "skill": "Agilao",
        "learnedAt": "Innate",
        "skillId": "agilao"
      },
      {
        "skill": "Nervundi",
        "learnedAt": "Innate",
        "skillId": "nervundi"
      },
      {
        "skill": "Poison Boost",
        "learnedAt": 28,
        "skillId": "poison-boost"
      },
      {
        "skill": "Null Poison",
        "learnedAt": 29,
        "skillId": "null-poison"
      },
      {
        "skill": "Soul Break",
        "learnedAt": 30,
        "skillId": "soul-break"
      },
      {
        "skill": "Maragion",
        "learnedAt": 32,
        "skillId": "maragion"
      }
    ],
    "inheritanceType": "Ailment",
    "location": "Marukyu Striptease; Void Quest",
    "editorialNote": "Magic-focused; resists Fire and Electric, nulls Dark.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance",
          "persona-fusion-simulator-p4g"
        ],
        "status": "provisional_single_source",
        "lastChecked": "2026-11-29",
        "note": "The P4G Fusion Simulator independently corroborates the Ailment inheritance-type label. Exact eligible-category membership remains provisional because the simulator does not expose a category matrix and the main P4G chart omits the Ailment row."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark"
      ],
      "sourceStatus": "provisional_single_source",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Lamia",
    "aliases": [],
    "baseStats": {
      "Strength": 16,
      "Magic": 23,
      "Endurance": 12,
      "Agility": 20,
      "Luck": 14
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "normal",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "null"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ailment",
    "inheritanceEligibleCategories": [
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "provisional_single_source",
    "inheritanceNote": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; the eligible-category set is provisional from the dedicated ibunroku P4G chart. The independent P4G Fusion Simulator also labels this inheritance type Ailment, but does not publish the category matrix, so it does not resolve the remaining category uncertainty.",
    "inheritanceAlternatives": [
      {
        "sourceId": "ibunroku-p4g-inheritance",
        "eligibleCategories": [
          "Ailment",
          "Recovery",
          "Support",
          "Passive"
        ],
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "startingSkills": [
      {
        "skillId": "poison-mist",
        "skill": "Poison Mist"
      },
      {
        "skillId": "agilao",
        "skill": "Agilao"
      },
      {
        "skillId": "nervundi",
        "skill": "Nervundi"
      }
    ],
    "skillProgression": [
      {
        "skillId": "poison-mist",
        "skill": "Poison Mist",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "agilao",
        "skill": "Agilao",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "nervundi",
        "skill": "Nervundi",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "poison-boost",
        "skill": "Poison Boost",
        "level": 28,
        "learnedAt": 28,
        "starting": false
      },
      {
        "skillId": "null-poison",
        "skill": "Null Poison",
        "level": 29,
        "learnedAt": 29,
        "starting": false
      },
      {
        "skillId": "soul-break",
        "skill": "Soul Break",
        "level": 30,
        "learnedAt": 30,
        "starting": false
      },
      {
        "skillId": "maragion",
        "skill": "Maragion",
        "level": 32,
        "learnedAt": 32,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 121,
    "fusionRecipeCount": 121,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 26,
    "minProtagonistLevel": 26,
    "shuffleTimeDungeons": [
      "Marukyu Striptease",
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Magic-focused; resists Fire and Electric, nulls Dark.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/lamia/",
    "profileUrl": "https://persona.mtwildwood.net/personas/lamia/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "inheritanceEligibleCategories",
        "status": "provisional_single_source",
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease",
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 26,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "mothman",
    "name": "Mothman",
    "level": 33,
    "arcana": "Hermit",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      20,
      23,
      17,
      28,
      18
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "weak",
      "Electric": "repel",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Zionga",
        "learnedAt": "Innate",
        "skillId": "zionga"
      },
      {
        "skill": "Valiant Dance",
        "learnedAt": "Innate",
        "skillId": "valiant-dance"
      },
      {
        "skill": "Foul Breath",
        "learnedAt": 35,
        "skillId": "foul-breath"
      },
      {
        "skill": "Elec Break",
        "learnedAt": 36,
        "skillId": "elec-break"
      },
      {
        "skill": "Mazionga",
        "learnedAt": 37,
        "skillId": "mazionga"
      },
      {
        "skill": "Rage Boost",
        "learnedAt": 38,
        "skillId": "rage-boost"
      }
    ],
    "inheritanceType": "Electric",
    "location": "Void Quest",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Wind"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Mothman",
    "aliases": [],
    "baseStats": {
      "Strength": 20,
      "Magic": 23,
      "Endurance": 17,
      "Agility": 28,
      "Luck": 18
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "weak",
      "Electric": "repel",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "elec",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "zionga",
        "skill": "Zionga"
      },
      {
        "skillId": "valiant-dance",
        "skill": "Valiant Dance"
      }
    ],
    "skillProgression": [
      {
        "skillId": "zionga",
        "skill": "Zionga",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "valiant-dance",
        "skill": "Valiant Dance",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "foul-breath",
        "skill": "Foul Breath",
        "level": 35,
        "learnedAt": 35,
        "starting": false
      },
      {
        "skillId": "elec-break",
        "skill": "Elec Break",
        "level": 36,
        "learnedAt": 36,
        "starting": false
      },
      {
        "skillId": "mazionga",
        "skill": "Mazionga",
        "level": 37,
        "learnedAt": 37,
        "starting": false
      },
      {
        "skillId": "rage-boost",
        "skill": "Rage Boost",
        "level": 38,
        "learnedAt": 38,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 137,
    "fusionRecipeCount": 137,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 33,
    "minProtagonistLevel": 33,
    "shuffleTimeDungeons": [
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/mothman/",
    "profileUrl": "https://persona.mtwildwood.net/personas/mothman/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 33,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "fortuna",
    "name": "Fortuna",
    "level": 35,
    "arcana": "Fortune",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      19,
      23,
      22,
      26,
      22
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Garula",
        "learnedAt": "Innate",
        "skillId": "garula"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": "Innate",
        "skillId": "rakukaja"
      },
      {
        "skill": "Dodge Elec",
        "learnedAt": 37,
        "skillId": "dodge-elec"
      },
      {
        "skill": "Magarula",
        "learnedAt": 38,
        "skillId": "magarula"
      },
      {
        "skill": "Auto-Sukukaja",
        "learnedAt": 40,
        "skillId": "auto-sukukaja"
      },
      {
        "skill": "Wind Boost",
        "learnedAt": 41,
        "skillId": "wind-boost"
      }
    ],
    "inheritanceType": "Wind",
    "location": "Fusion",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "P4G sources disagree on whether this profile has a Shuffle Time acquisition route; no specific dungeon pool is confirmed."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "Megami Tensei Wiki and GameFAQs dungeon tables omit a specific pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Electric"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Fortuna",
    "aliases": [],
    "baseStats": {
      "Strength": 19,
      "Magic": 23,
      "Endurance": 22,
      "Agility": 26,
      "Luck": 22
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "wind",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "garula",
        "skill": "Garula"
      },
      {
        "skillId": "rakukaja",
        "skill": "Rakukaja"
      }
    ],
    "skillProgression": [
      {
        "skillId": "garula",
        "skill": "Garula",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakukaja",
        "skill": "Rakukaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dodge-elec",
        "skill": "Dodge Elec",
        "level": 37,
        "learnedAt": 37,
        "starting": false
      },
      {
        "skillId": "magarula",
        "skill": "Magarula",
        "level": 38,
        "learnedAt": 38,
        "starting": false
      },
      {
        "skillId": "auto-sukukaja",
        "skill": "Auto-Sukukaja",
        "level": 40,
        "learnedAt": 40,
        "starting": false
      },
      {
        "skillId": "wind-boost",
        "skill": "Wind Boost",
        "level": 41,
        "learnedAt": 41,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 1,
    "fusionRecipeCount": 1,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 35,
    "minProtagonistLevel": 35,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "source_disagreement",
    "acquisitionMethods": [
      "normal_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/fortuna/",
    "profileUrl": "https://persona.mtwildwood.net/personas/fortuna/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [
      {
        "field": "shuffleTimeDungeons",
        "status": "source_disagreement",
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "note": "Megami Tensei Wiki P4G location/profile references show fusion-only or no Shuffle Time pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse. GameFAQs dungeon tables do not identify a specific dungeon. No pool is added pending independent confirmation."
      }
    ],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 35,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "ingredient_access_is_route_dependent_no_persona_specific_story_gate_found",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": "Source disagreement: the Megami Tensei Wiki P4G Persona list and individual profile fields indicate fusion-only or no Shuffle Time pool, while hXcHector's aggregate method table lists Shuffle or Shuffle/Fuse. The consulted GameFAQs dungeon tables do not identify a specific dungeon pool. Keep Shuffle Time unconfirmed; do not invent a dungeon."
  },
  {
    "id": "sandman",
    "name": "Sandman",
    "level": 5,
    "arcana": "Strength",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      4,
      5,
      6,
      4,
      3
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Garu",
        "learnedAt": "Innate",
        "skillId": "garu"
      },
      {
        "skill": "Pulinpa",
        "learnedAt": "Innate",
        "skillId": "pulinpa"
      },
      {
        "skill": "Skull Cracker",
        "learnedAt": 6,
        "skillId": "skull-cracker"
      },
      {
        "skill": "Confuse Boost",
        "learnedAt": 7,
        "skillId": "confuse-boost"
      },
      {
        "skill": "Dekaja",
        "learnedAt": 8,
        "skillId": "dekaja"
      },
      {
        "skill": "Traesto",
        "learnedAt": 11,
        "skillId": "traesto"
      }
    ],
    "inheritanceType": "Wind",
    "location": "Yukiko's Castle",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Electric"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Sandman",
    "aliases": [],
    "baseStats": {
      "Strength": 4,
      "Magic": 5,
      "Endurance": 6,
      "Agility": 4,
      "Luck": 3
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "wind",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "garu",
        "skill": "Garu"
      },
      {
        "skillId": "pulinpa",
        "skill": "Pulinpa"
      }
    ],
    "skillProgression": [
      {
        "skillId": "garu",
        "skill": "Garu",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "pulinpa",
        "skill": "Pulinpa",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "skull-cracker",
        "skill": "Skull Cracker",
        "level": 6,
        "learnedAt": 6,
        "starting": false
      },
      {
        "skillId": "confuse-boost",
        "skill": "Confuse Boost",
        "level": 7,
        "learnedAt": 7,
        "starting": false
      },
      {
        "skillId": "dekaja",
        "skill": "Dekaja",
        "level": 8,
        "learnedAt": 8,
        "starting": false
      },
      {
        "skillId": "traesto",
        "skill": "Traesto",
        "level": 11,
        "learnedAt": 11,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 4,
    "fusionRecipeCount": 4,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 5,
    "minProtagonistLevel": 5,
    "shuffleTimeDungeons": [
      "Yukiko's Castle"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/sandman/",
    "profileUrl": "https://persona.mtwildwood.net/personas/sandman/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle"
      ],
      "fusionMinimumProtagonistLevel": 5,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "valkyrie",
    "name": "Valkyrie",
    "level": 8,
    "arcana": "Strength",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      7,
      6,
      6,
      7,
      5
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Bufu",
        "learnedAt": "Innate",
        "skillId": "bufu"
      },
      {
        "skill": "Cleave",
        "learnedAt": "Innate",
        "skillId": "cleave"
      },
      {
        "skill": "Rakunda",
        "learnedAt": "Innate",
        "skillId": "rakunda"
      },
      {
        "skill": "Media",
        "learnedAt": 10,
        "skillId": "media"
      },
      {
        "skill": "Arm Chopper",
        "learnedAt": 11,
        "skillId": "arm-chopper"
      },
      {
        "skill": "Mabufu",
        "learnedAt": 12,
        "skillId": "mabufu"
      }
    ],
    "inheritanceType": "Ice",
    "location": "Yukiko's Castle; Steamy Bathhouse",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Valkyrie",
    "aliases": [],
    "baseStats": {
      "Strength": 7,
      "Magic": 6,
      "Endurance": 6,
      "Agility": 7,
      "Luck": 5
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ice",
    "inheritanceEligibleCategories": [
      "Physical",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "bufu",
        "skill": "Bufu"
      },
      {
        "skillId": "cleave",
        "skill": "Cleave"
      },
      {
        "skillId": "rakunda",
        "skill": "Rakunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "bufu",
        "skill": "Bufu",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "cleave",
        "skill": "Cleave",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakunda",
        "skill": "Rakunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "media",
        "skill": "Media",
        "level": 10,
        "learnedAt": 10,
        "starting": false
      },
      {
        "skillId": "arm-chopper",
        "skill": "Arm Chopper",
        "level": 11,
        "learnedAt": 11,
        "starting": false
      },
      {
        "skillId": "mabufu",
        "skill": "Mabufu",
        "level": 12,
        "learnedAt": 12,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 12,
    "fusionRecipeCount": 12,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 8,
    "minProtagonistLevel": 8,
    "shuffleTimeDungeons": [
      "Yukiko's Castle",
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/valkyrie/",
    "profileUrl": "https://persona.mtwildwood.net/personas/valkyrie/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle",
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 8,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "titan",
    "name": "Titan",
    "level": 14,
    "arcana": "Strength",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      11,
      12,
      10,
      10,
      6
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mazio",
        "learnedAt": "Innate",
        "skillId": "mazio"
      },
      {
        "skill": "Skull Cracker",
        "learnedAt": "Innate",
        "skillId": "skull-cracker"
      },
      {
        "skill": "Dekunda",
        "learnedAt": "Innate",
        "skillId": "dekunda"
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 16,
        "skillId": "dodge-ice"
      },
      {
        "skill": "Kill Rush",
        "learnedAt": 18,
        "skillId": "kill-rush"
      },
      {
        "skill": "Resist Fear",
        "learnedAt": 19,
        "skillId": "resist-fear"
      }
    ],
    "inheritanceType": "Electric",
    "location": "Steamy Bathhouse",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Wind"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Titan",
    "aliases": [],
    "baseStats": {
      "Strength": 11,
      "Magic": 12,
      "Endurance": 10,
      "Agility": 10,
      "Luck": 6
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "elec",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mazio",
        "skill": "Mazio"
      },
      {
        "skillId": "skull-cracker",
        "skill": "Skull Cracker"
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mazio",
        "skill": "Mazio",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "skull-cracker",
        "skill": "Skull Cracker",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dodge-ice",
        "skill": "Dodge Ice",
        "level": 16,
        "learnedAt": 16,
        "starting": false
      },
      {
        "skillId": "kill-rush",
        "skill": "Kill Rush",
        "level": 18,
        "learnedAt": 18,
        "starting": false
      },
      {
        "skillId": "resist-fear",
        "skill": "Resist Fear",
        "level": 19,
        "learnedAt": 19,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 46,
    "fusionRecipeCount": 46,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 14,
    "minProtagonistLevel": 14,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/titan/",
    "profileUrl": "https://persona.mtwildwood.net/personas/titan/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 14,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "rakshasa",
    "name": "Rakshasa",
    "level": 23,
    "arcana": "Strength",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      19,
      12,
      18,
      14,
      13
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Kill Rush",
        "learnedAt": "Innate",
        "skillId": "kill-rush"
      },
      {
        "skill": "Brain Shake",
        "learnedAt": "Innate",
        "skillId": "brain-shake"
      },
      {
        "skill": "Counter",
        "learnedAt": "Innate",
        "skillId": "counter"
      },
      {
        "skill": "Gale Slash",
        "learnedAt": 25,
        "skillId": "gale-slash"
      },
      {
        "skill": "Auto-Tarukaja",
        "learnedAt": 26,
        "skillId": "auto-tarukaja"
      },
      {
        "skill": "Dodge Physical",
        "learnedAt": 27,
        "skillId": "dodge-physical"
      },
      {
        "skill": "Power Charge",
        "learnedAt": 28,
        "skillId": "power-charge"
      }
    ],
    "inheritanceType": "Physical",
    "location": "Marukyu Striptease",
    "editorialNote": "Physical-leaning build. Its Ice weakness is the main defensive concern.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Almighty",
        "Light",
        "Dark",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Rakshasa",
    "aliases": [],
    "baseStats": {
      "Strength": 19,
      "Magic": 12,
      "Endurance": 18,
      "Agility": 14,
      "Luck": 13
    },
    "affinities": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "phys",
    "inheritanceEligibleCategories": [
      "Physical",
      "Almighty",
      "Light",
      "Dark",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "kill-rush",
        "skill": "Kill Rush"
      },
      {
        "skillId": "brain-shake",
        "skill": "Brain Shake"
      },
      {
        "skillId": "counter",
        "skill": "Counter"
      }
    ],
    "skillProgression": [
      {
        "skillId": "kill-rush",
        "skill": "Kill Rush",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "brain-shake",
        "skill": "Brain Shake",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "counter",
        "skill": "Counter",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "gale-slash",
        "skill": "Gale Slash",
        "level": 25,
        "learnedAt": 25,
        "starting": false
      },
      {
        "skillId": "auto-tarukaja",
        "skill": "Auto-Tarukaja",
        "level": 26,
        "learnedAt": 26,
        "starting": false
      },
      {
        "skillId": "dodge-physical",
        "skill": "Dodge Physical",
        "level": 27,
        "learnedAt": 27,
        "starting": false
      },
      {
        "skillId": "power-charge",
        "skill": "Power Charge",
        "level": 28,
        "learnedAt": 28,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 117,
    "fusionRecipeCount": 117,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 23,
    "minProtagonistLevel": 23,
    "shuffleTimeDungeons": [
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Physical-leaning build. Its Ice weakness is the main defensive concern.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/rakshasa/",
    "profileUrl": "https://persona.mtwildwood.net/personas/rakshasa/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 23,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "kusi-mitama",
    "name": "Kusi Mitama",
    "level": 28,
    "arcana": "Strength",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      18,
      21,
      12,
      19,
      21
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Garula",
        "learnedAt": "Innate",
        "skillId": "garula"
      },
      {
        "skill": "Zionga",
        "learnedAt": "Innate",
        "skillId": "zionga"
      },
      {
        "skill": "Soul Break",
        "learnedAt": "Innate",
        "skillId": "soul-break"
      },
      {
        "skill": "Survive Light",
        "learnedAt": 31,
        "skillId": "survive-light"
      },
      {
        "skill": "Survive Dark",
        "learnedAt": 32,
        "skillId": "survive-dark"
      },
      {
        "skill": "Traesto",
        "learnedAt": 33,
        "skillId": "traesto"
      },
      {
        "skill": "Exhaust Boost",
        "learnedAt": 34,
        "skillId": "exhaust-boost"
      }
    ],
    "inheritanceType": "Wind",
    "location": "Marukyu Striptease; Void Quest",
    "editorialNote": "Balanced Magic/Luck; nulls Light and is weak to Wind.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Electric"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Kusi Mitama",
    "aliases": [],
    "baseStats": {
      "Strength": 18,
      "Magic": 21,
      "Endurance": 12,
      "Agility": 19,
      "Luck": 21
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "wind",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "garula",
        "skill": "Garula"
      },
      {
        "skillId": "zionga",
        "skill": "Zionga"
      },
      {
        "skillId": "soul-break",
        "skill": "Soul Break"
      }
    ],
    "skillProgression": [
      {
        "skillId": "garula",
        "skill": "Garula",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "zionga",
        "skill": "Zionga",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "soul-break",
        "skill": "Soul Break",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "survive-light",
        "skill": "Survive Light",
        "level": 31,
        "learnedAt": 31,
        "starting": false
      },
      {
        "skillId": "survive-dark",
        "skill": "Survive Dark",
        "level": 32,
        "learnedAt": 32,
        "starting": false
      },
      {
        "skillId": "traesto",
        "skill": "Traesto",
        "level": 33,
        "learnedAt": 33,
        "starting": false
      },
      {
        "skillId": "exhaust-boost",
        "skill": "Exhaust Boost",
        "level": 34,
        "learnedAt": 34,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 99,
    "fusionRecipeCount": 99,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 28,
    "minProtagonistLevel": 28,
    "shuffleTimeDungeons": [
      "Marukyu Striptease",
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Balanced Magic/Luck; nulls Light and is weak to Wind.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/kusi-mitama/",
    "profileUrl": "https://persona.mtwildwood.net/personas/kusi-mitama/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease",
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 28,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "oni",
    "name": "Oni",
    "level": 30,
    "arcana": "Strength",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      25,
      12,
      26,
      18,
      16
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Fatal End",
        "learnedAt": "Innate",
        "skillId": "fatal-end"
      },
      {
        "skill": "Counter",
        "learnedAt": "Innate",
        "skillId": "counter"
      },
      {
        "skill": "Cruel Attack",
        "learnedAt": "Innate",
        "skillId": "cruel-attack"
      },
      {
        "skill": "Atom Smasher",
        "learnedAt": 32,
        "skillId": "atom-smasher"
      },
      {
        "skill": "Resist Physical",
        "learnedAt": 33,
        "skillId": "resist-physical"
      },
      {
        "skill": "Endure",
        "learnedAt": 34,
        "skillId": "endure"
      },
      {
        "skill": "Power Charge",
        "learnedAt": 35,
        "skillId": "power-charge"
      }
    ],
    "inheritanceType": "Physical",
    "location": "Marukyu Striptease; Void Quest",
    "editorialNote": "Durable physical specialist; resists Physical and nulls Fire.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Almighty",
        "Light",
        "Dark",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Oni",
    "aliases": [],
    "baseStats": {
      "Strength": 25,
      "Magic": 12,
      "Endurance": 26,
      "Agility": 18,
      "Luck": 16
    },
    "affinities": {
      "Physical": "resist",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "phys",
    "inheritanceEligibleCategories": [
      "Physical",
      "Almighty",
      "Light",
      "Dark",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "fatal-end",
        "skill": "Fatal End"
      },
      {
        "skillId": "counter",
        "skill": "Counter"
      },
      {
        "skillId": "cruel-attack",
        "skill": "Cruel Attack"
      }
    ],
    "skillProgression": [
      {
        "skillId": "fatal-end",
        "skill": "Fatal End",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "counter",
        "skill": "Counter",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "cruel-attack",
        "skill": "Cruel Attack",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "atom-smasher",
        "skill": "Atom Smasher",
        "level": 32,
        "learnedAt": 32,
        "starting": false
      },
      {
        "skillId": "resist-physical",
        "skill": "Resist Physical",
        "level": 33,
        "learnedAt": 33,
        "starting": false
      },
      {
        "skillId": "endure",
        "skill": "Endure",
        "level": 34,
        "learnedAt": 34,
        "starting": false
      },
      {
        "skillId": "power-charge",
        "skill": "Power Charge",
        "level": 35,
        "learnedAt": 35,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 48,
    "fusionRecipeCount": 48,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 30,
    "minProtagonistLevel": 30,
    "shuffleTimeDungeons": [
      "Marukyu Striptease",
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Durable physical specialist; resists Physical and nulls Fire.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/oni/",
    "profileUrl": "https://persona.mtwildwood.net/personas/oni/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease",
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 30,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "berith",
    "name": "Berith",
    "level": 15,
    "arcana": "Hanged Man",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      12,
      10,
      9,
      12,
      9
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Single Shot",
        "learnedAt": "Innate",
        "skillId": "single-shot"
      },
      {
        "skill": "Mudo",
        "learnedAt": "Innate",
        "skillId": "mudo"
      },
      {
        "skill": "Maragi",
        "learnedAt": 16,
        "skillId": "maragi"
      },
      {
        "skill": "Mudo Boost",
        "learnedAt": 17,
        "skillId": "mudo-boost"
      },
      {
        "skill": "Green Wall",
        "learnedAt": 18,
        "skillId": "green-wall"
      },
      {
        "skill": "Brain Shake",
        "learnedAt": 19,
        "skillId": "brain-shake"
      },
      {
        "skill": "Resist Confuse",
        "learnedAt": 20,
        "skillId": "resist-confuse"
      }
    ],
    "inheritanceType": "Physical",
    "location": "Steamy Bathhouse",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Almighty",
        "Light",
        "Dark",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Berith",
    "aliases": [],
    "baseStats": {
      "Strength": 12,
      "Magic": 10,
      "Endurance": 9,
      "Agility": 12,
      "Luck": 9
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "phys",
    "inheritanceEligibleCategories": [
      "Physical",
      "Almighty",
      "Light",
      "Dark",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "single-shot",
        "skill": "Single Shot"
      },
      {
        "skillId": "mudo",
        "skill": "Mudo"
      }
    ],
    "skillProgression": [
      {
        "skillId": "single-shot",
        "skill": "Single Shot",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mudo",
        "skill": "Mudo",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "maragi",
        "skill": "Maragi",
        "level": 16,
        "learnedAt": 16,
        "starting": false
      },
      {
        "skillId": "mudo-boost",
        "skill": "Mudo Boost",
        "level": 17,
        "learnedAt": 17,
        "starting": false
      },
      {
        "skillId": "green-wall",
        "skill": "Green Wall",
        "level": 18,
        "learnedAt": 18,
        "starting": false
      },
      {
        "skillId": "brain-shake",
        "skill": "Brain Shake",
        "level": 19,
        "learnedAt": 19,
        "starting": false
      },
      {
        "skillId": "resist-confuse",
        "skill": "Resist Confuse",
        "level": 20,
        "learnedAt": 20,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 10,
    "fusionRecipeCount": 10,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 15,
    "minProtagonistLevel": 15,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/berith/",
    "profileUrl": "https://persona.mtwildwood.net/personas/berith/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 15,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "yomotsu-ikusa",
    "name": "Yomotsu-Ikusa",
    "level": 22,
    "arcana": "Hanged Man",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      17,
      16,
      18,
      12,
      10
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Cell Breaker",
        "learnedAt": "Innate",
        "skillId": "cell-breaker"
      },
      {
        "skill": "Mabufu",
        "learnedAt": "Innate",
        "skillId": "mabufu"
      },
      {
        "skill": "Enervate Boost",
        "learnedAt": 24,
        "skillId": "enervate-boost"
      },
      {
        "skill": "Foul Breath",
        "learnedAt": 25,
        "skillId": "foul-breath"
      },
      {
        "skill": "Poison Mist",
        "learnedAt": 26,
        "skillId": "poison-mist"
      },
      {
        "skill": "Poison Boost",
        "learnedAt": 27,
        "skillId": "poison-boost"
      }
    ],
    "inheritanceType": "Ailment",
    "location": "Marukyu Striptease",
    "editorialNote": "Some indexes shorten the name to Ikusa; preserve the Golden compendium name.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance",
          "persona-fusion-simulator-p4g"
        ],
        "status": "provisional_single_source",
        "lastChecked": "2026-11-29",
        "note": "The P4G Fusion Simulator independently corroborates the Ailment inheritance-type label. Exact eligible-category membership remains provisional because the simulator does not expose a category matrix and the main P4G chart omits the Ailment row."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark"
      ],
      "sourceStatus": "provisional_single_source",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Yomotsu-Ikusa",
    "aliases": [
      "Yomotsu-Ikusa",
      "Ikusa"
    ],
    "baseStats": {
      "Strength": 17,
      "Magic": 16,
      "Endurance": 18,
      "Agility": 12,
      "Luck": 10
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "resist",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "null"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ailment",
    "inheritanceEligibleCategories": [
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "provisional_single_source",
    "inheritanceNote": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; the eligible-category set is provisional from the dedicated ibunroku P4G chart. The independent P4G Fusion Simulator also labels this inheritance type Ailment, but does not publish the category matrix, so it does not resolve the remaining category uncertainty.",
    "inheritanceAlternatives": [
      {
        "sourceId": "ibunroku-p4g-inheritance",
        "eligibleCategories": [
          "Ailment",
          "Recovery",
          "Support",
          "Passive"
        ],
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "startingSkills": [
      {
        "skillId": "cell-breaker",
        "skill": "Cell Breaker"
      },
      {
        "skillId": "mabufu",
        "skill": "Mabufu"
      }
    ],
    "skillProgression": [
      {
        "skillId": "cell-breaker",
        "skill": "Cell Breaker",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mabufu",
        "skill": "Mabufu",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "enervate-boost",
        "skill": "Enervate Boost",
        "level": 24,
        "learnedAt": 24,
        "starting": false
      },
      {
        "skillId": "foul-breath",
        "skill": "Foul Breath",
        "level": 25,
        "learnedAt": 25,
        "starting": false
      },
      {
        "skillId": "poison-mist",
        "skill": "Poison Mist",
        "level": 26,
        "learnedAt": 26,
        "starting": false
      },
      {
        "skillId": "poison-boost",
        "skill": "Poison Boost",
        "level": 27,
        "learnedAt": 27,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 36,
    "fusionRecipeCount": 36,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 22,
    "minProtagonistLevel": 22,
    "shuffleTimeDungeons": [
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Ailment / control",
    "editorial": {
      "role": "Ailment / control",
      "recommendation": "Some indexes shorten the name to Ikusa; preserve the Golden compendium name.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/ikusa/",
    "profileUrl": "https://persona.mtwildwood.net/personas/ikusa/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "canonicalName",
        "status": "name_variant",
        "note": "Canonical index spelling is Ikusa; alternate source spelling(s) retained as aliases."
      },
      {
        "field": "inheritanceEligibleCategories",
        "status": "provisional_single_source",
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 22,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "makami",
    "name": "Makami",
    "level": 27,
    "arcana": "Hanged Man",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      16,
      21,
      13,
      22,
      16
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "weak",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Agilao",
        "learnedAt": "Innate",
        "skillId": "agilao"
      },
      {
        "skill": "Sukunda",
        "learnedAt": "Innate",
        "skillId": "sukunda"
      },
      {
        "skill": "Auto-Sukukaja",
        "learnedAt": 29,
        "skillId": "auto-sukukaja"
      },
      {
        "skill": "Diarama",
        "learnedAt": 30,
        "skillId": "diarama"
      },
      {
        "skill": "Resist Mute",
        "learnedAt": 31,
        "skillId": "resist-mute"
      },
      {
        "skill": "Dodge Physical",
        "learnedAt": 32,
        "skillId": "dodge-physical"
      },
      {
        "skill": "Resist Ice",
        "learnedAt": 33,
        "skillId": "resist-ice"
      }
    ],
    "inheritanceType": "Fire",
    "location": "Marukyu Striptease; Void Quest",
    "editorialNote": "Fast magic profile with Fire and Dark nullification; multiple elemental/status vulnerabilities.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Ice"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Makami",
    "aliases": [],
    "baseStats": {
      "Strength": 16,
      "Magic": 21,
      "Endurance": 13,
      "Agility": 22,
      "Luck": 16
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "weak",
      "Dark": "null"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "fire",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "agilao",
        "skill": "Agilao"
      },
      {
        "skillId": "sukunda",
        "skill": "Sukunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "agilao",
        "skill": "Agilao",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "sukunda",
        "skill": "Sukunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "auto-sukukaja",
        "skill": "Auto-Sukukaja",
        "level": 29,
        "learnedAt": 29,
        "starting": false
      },
      {
        "skillId": "diarama",
        "skill": "Diarama",
        "level": 30,
        "learnedAt": 30,
        "starting": false
      },
      {
        "skillId": "resist-mute",
        "skill": "Resist Mute",
        "level": 31,
        "learnedAt": 31,
        "starting": false
      },
      {
        "skillId": "dodge-physical",
        "skill": "Dodge Physical",
        "level": 32,
        "learnedAt": 32,
        "starting": false
      },
      {
        "skillId": "resist-ice",
        "skill": "Resist Ice",
        "level": 33,
        "learnedAt": 33,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 49,
    "fusionRecipeCount": 49,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 27,
    "minProtagonistLevel": 27,
    "shuffleTimeDungeons": [
      "Marukyu Striptease",
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Fast magic profile with Fire and Dark nullification; multiple elemental/status vulnerabilities.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/makami/",
    "profileUrl": "https://persona.mtwildwood.net/personas/makami/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease",
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 27,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "orthrus",
    "name": "Orthrus",
    "level": 39,
    "arcana": "Hanged Man",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      34,
      21,
      28,
      23,
      18
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Agilao",
        "learnedAt": "Innate",
        "skillId": "agilao"
      },
      {
        "skill": "Black Spot",
        "learnedAt": "Innate",
        "skillId": "black-spot"
      },
      {
        "skill": "Marakukaja",
        "learnedAt": 41,
        "skillId": "marakukaja"
      },
      {
        "skill": "Fire Boost",
        "learnedAt": 42,
        "skillId": "fire-boost"
      },
      {
        "skill": "Maragion",
        "learnedAt": 44,
        "skillId": "maragion"
      },
      {
        "skill": "Null Ice",
        "learnedAt": 45,
        "skillId": "null-ice"
      }
    ],
    "inheritanceType": "Fire",
    "location": "Void Quest; Secret Laboratory",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Ice"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Orthrus",
    "aliases": [
      "Othrus"
    ],
    "baseStats": {
      "Strength": 34,
      "Magic": 21,
      "Endurance": 28,
      "Agility": 23,
      "Luck": 18
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "fire",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "agilao",
        "skill": "Agilao"
      },
      {
        "skillId": "black-spot",
        "skill": "Black Spot"
      }
    ],
    "skillProgression": [
      {
        "skillId": "agilao",
        "skill": "Agilao",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "black-spot",
        "skill": "Black Spot",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "marakukaja",
        "skill": "Marakukaja",
        "level": 41,
        "learnedAt": 41,
        "starting": false
      },
      {
        "skillId": "fire-boost",
        "skill": "Fire Boost",
        "level": 42,
        "learnedAt": 42,
        "starting": false
      },
      {
        "skillId": "maragion",
        "skill": "Maragion",
        "level": 44,
        "learnedAt": 44,
        "starting": false
      },
      {
        "skillId": "null-ice",
        "skill": "Null Ice",
        "level": 45,
        "learnedAt": 45,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 193,
    "fusionRecipeCount": 193,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 39,
    "minProtagonistLevel": 39,
    "shuffleTimeDungeons": [
      "Void Quest",
      "Secret Laboratory"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/orthrus/",
    "profileUrl": "https://persona.mtwildwood.net/personas/orthrus/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "canonicalName",
        "status": "name_variant",
        "note": "Canonical index spelling is Orthrus; alternate source spelling(s) retained as aliases."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest",
        "Secret Laboratory"
      ],
      "fusionMinimumProtagonistLevel": 39,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "ghoul",
    "name": "Ghoul",
    "level": 9,
    "arcana": "Death",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      8,
      7,
      9,
      5,
      5
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Bash",
        "learnedAt": "Innate",
        "skillId": "bash"
      },
      {
        "skill": "Poisma",
        "learnedAt": "Innate",
        "skillId": "poisma"
      },
      {
        "skill": "Sukukaja",
        "learnedAt": 10,
        "skillId": "sukukaja"
      },
      {
        "skill": "Enervation",
        "learnedAt": 11,
        "skillId": "enervation"
      },
      {
        "skill": "Poison Skewer",
        "learnedAt": 12,
        "skillId": "poison-skewer"
      },
      {
        "skill": "Rakunda",
        "learnedAt": 13,
        "skillId": "rakunda"
      },
      {
        "skill": "Poison Boost",
        "learnedAt": 14,
        "skillId": "poison-boost"
      }
    ],
    "inheritanceType": "Ailment",
    "location": "Yukiko's Castle; Steamy Bathhouse",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance",
          "persona-fusion-simulator-p4g"
        ],
        "status": "provisional_single_source",
        "lastChecked": "2026-11-29",
        "note": "The P4G Fusion Simulator independently corroborates the Ailment inheritance-type label. Exact eligible-category membership remains provisional because the simulator does not expose a category matrix and the main P4G chart omits the Ailment row."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark"
      ],
      "sourceStatus": "provisional_single_source",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Ghoul",
    "aliases": [],
    "baseStats": {
      "Strength": 8,
      "Magic": 7,
      "Endurance": 9,
      "Agility": 5,
      "Luck": 5
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ailment",
    "inheritanceEligibleCategories": [
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "provisional_single_source",
    "inheritanceNote": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; the eligible-category set is provisional from the dedicated ibunroku P4G chart. The independent P4G Fusion Simulator also labels this inheritance type Ailment, but does not publish the category matrix, so it does not resolve the remaining category uncertainty.",
    "inheritanceAlternatives": [
      {
        "sourceId": "ibunroku-p4g-inheritance",
        "eligibleCategories": [
          "Ailment",
          "Recovery",
          "Support",
          "Passive"
        ],
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "startingSkills": [
      {
        "skillId": "bash",
        "skill": "Bash"
      },
      {
        "skillId": "poisma",
        "skill": "Poisma"
      }
    ],
    "skillProgression": [
      {
        "skillId": "bash",
        "skill": "Bash",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "poisma",
        "skill": "Poisma",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "sukukaja",
        "skill": "Sukukaja",
        "level": 10,
        "learnedAt": 10,
        "starting": false
      },
      {
        "skillId": "enervation",
        "skill": "Enervation",
        "level": 11,
        "learnedAt": 11,
        "starting": false
      },
      {
        "skillId": "poison-skewer",
        "skill": "Poison Skewer",
        "level": 12,
        "learnedAt": 12,
        "starting": false
      },
      {
        "skillId": "rakunda",
        "skill": "Rakunda",
        "level": 13,
        "learnedAt": 13,
        "starting": false
      },
      {
        "skillId": "poison-boost",
        "skill": "Poison Boost",
        "level": 14,
        "learnedAt": 14,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 6,
    "fusionRecipeCount": 6,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 9,
    "minProtagonistLevel": 9,
    "shuffleTimeDungeons": [
      "Yukiko's Castle",
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/ghoul/",
    "profileUrl": "https://persona.mtwildwood.net/personas/ghoul/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "inheritanceEligibleCategories",
        "status": "provisional_single_source",
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle",
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 9,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "mokoi",
    "name": "Mokoi",
    "level": 14,
    "arcana": "Death",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      13,
      7,
      9,
      11,
      9
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Sonic Punch",
        "learnedAt": "Innate",
        "skillId": "sonic-punch"
      },
      {
        "skill": "Hysterical Slap",
        "learnedAt": "Innate",
        "skillId": "hysterical-slap"
      },
      {
        "skill": "Dekaja",
        "learnedAt": "Innate",
        "skillId": "dekaja"
      },
      {
        "skill": "Valiant Dance",
        "learnedAt": 15,
        "skillId": "valiant-dance"
      },
      {
        "skill": "Rage Boost",
        "learnedAt": 16,
        "skillId": "rage-boost"
      },
      {
        "skill": "Soul Break",
        "learnedAt": 18,
        "skillId": "soul-break"
      },
      {
        "skill": "Exhaust Boost",
        "learnedAt": 19,
        "skillId": "exhaust-boost"
      }
    ],
    "inheritanceType": "Support",
    "location": "Steamy Bathhouse",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance",
          "persona-fusion-simulator-p4g"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "The P4G Fusion Simulator independently corroborates the Support inheritance-type label but does not expose category eligibility. It therefore does not resolve the conflict between the broader Megami Tensei Wiki P4G chart and the narrower ibunroku P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [],
      "sourceStatus": "source_disagreement",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Mokoi",
    "aliases": [],
    "baseStats": {
      "Strength": 13,
      "Magic": 7,
      "Endurance": 9,
      "Agility": 11,
      "Luck": 9
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "support",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "source_disagreement",
    "inheritanceNote": "ibunroku's P4G chart lists a narrower Support inheritance set; the Megami Tensei Wiki P4G chart treats Support and Almighty as the same all-category type. The independent P4G Fusion Simulator corroborates the Support type label but does not publish category eligibility, so the category disagreement remains unresolved.",
    "inheritanceAlternatives": [
      {
        "sourceId": "ibunroku-p4g-inheritance",
        "eligibleCategories": [
          "Support",
          "Recovery",
          "Passive"
        ],
        "note": "ibunroku's P4G chart lists a narrower Support inheritance set; the Megami Tensei Wiki P4G chart treats Support and Almighty as the same all-category type."
      }
    ],
    "startingSkills": [
      {
        "skillId": "sonic-punch",
        "skill": "Sonic Punch"
      },
      {
        "skillId": "hysterical-slap",
        "skill": "Hysterical Slap"
      },
      {
        "skillId": "dekaja",
        "skill": "Dekaja"
      }
    ],
    "skillProgression": [
      {
        "skillId": "sonic-punch",
        "skill": "Sonic Punch",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "hysterical-slap",
        "skill": "Hysterical Slap",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dekaja",
        "skill": "Dekaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "valiant-dance",
        "skill": "Valiant Dance",
        "level": 15,
        "learnedAt": 15,
        "starting": false
      },
      {
        "skillId": "rage-boost",
        "skill": "Rage Boost",
        "level": 16,
        "learnedAt": 16,
        "starting": false
      },
      {
        "skillId": "soul-break",
        "skill": "Soul Break",
        "level": 18,
        "learnedAt": 18,
        "starting": false
      },
      {
        "skillId": "exhaust-boost",
        "skill": "Exhaust Boost",
        "level": 19,
        "learnedAt": 19,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 26,
    "fusionRecipeCount": 26,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 14,
    "minProtagonistLevel": 14,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/mokoi/",
    "profileUrl": "https://persona.mtwildwood.net/personas/mokoi/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "inheritanceEligibleCategories",
        "status": "source_disagreement",
        "note": "ibunroku's P4G chart lists a narrower Support inheritance set; the Megami Tensei Wiki P4G chart treats Support and Almighty as the same all-category type."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 14,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "matador",
    "name": "Matador",
    "level": 24,
    "arcana": "Death",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      17,
      10,
      16,
      25,
      11
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "repel"
    },
    "learnset": [
      {
        "skill": "Mamudo",
        "learnedAt": "Innate",
        "skillId": "mamudo"
      },
      {
        "skill": "Swift Strike",
        "learnedAt": "Innate",
        "skillId": "swift-strike"
      },
      {
        "skill": "Dekunda",
        "learnedAt": "Innate",
        "skillId": "dekunda"
      },
      {
        "skill": "Mudo Boost",
        "learnedAt": 26,
        "skillId": "mudo-boost"
      },
      {
        "skill": "Rampage",
        "learnedAt": 27,
        "skillId": "rampage"
      },
      {
        "skill": "Auto-Sukukaja",
        "learnedAt": 29,
        "skillId": "auto-sukukaja"
      },
      {
        "skill": "Survive Light",
        "learnedAt": 30,
        "skillId": "survive-light"
      }
    ],
    "inheritanceType": "Physical",
    "location": "Marukyu Striptease",
    "editorialNote": "Fast physical-leaning Persona; repels Dark and is weak to Fire.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Almighty",
        "Light",
        "Dark",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Matador",
    "aliases": [],
    "baseStats": {
      "Strength": 17,
      "Magic": 10,
      "Endurance": 16,
      "Agility": 25,
      "Luck": 11
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "repel"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "phys",
    "inheritanceEligibleCategories": [
      "Physical",
      "Almighty",
      "Light",
      "Dark",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mamudo",
        "skill": "Mamudo"
      },
      {
        "skillId": "swift-strike",
        "skill": "Swift Strike"
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mamudo",
        "skill": "Mamudo",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "swift-strike",
        "skill": "Swift Strike",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mudo-boost",
        "skill": "Mudo Boost",
        "level": 26,
        "learnedAt": 26,
        "starting": false
      },
      {
        "skillId": "rampage",
        "skill": "Rampage",
        "level": 27,
        "learnedAt": 27,
        "starting": false
      },
      {
        "skillId": "auto-sukukaja",
        "skill": "Auto-Sukukaja",
        "level": 29,
        "learnedAt": 29,
        "starting": false
      },
      {
        "skillId": "survive-light",
        "skill": "Survive Light",
        "level": 30,
        "learnedAt": 30,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 117,
    "fusionRecipeCount": 117,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 24,
    "minProtagonistLevel": 24,
    "shuffleTimeDungeons": [
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Fast physical-leaning Persona; repels Dark and is weak to Fire.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/matador/",
    "profileUrl": "https://persona.mtwildwood.net/personas/matador/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 24,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "samael",
    "name": "Samael",
    "level": 36,
    "arcana": "Death",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      24,
      29,
      25,
      19,
      18
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Mudoon",
        "learnedAt": "Innate",
        "skillId": "mudoon"
      },
      {
        "skill": "Matarunda",
        "learnedAt": "Innate",
        "skillId": "matarunda"
      },
      {
        "skill": "Poison Mist",
        "learnedAt": "Innate",
        "skillId": "poison-mist"
      },
      {
        "skill": "Dekunda",
        "learnedAt": 38,
        "skillId": "dekunda"
      },
      {
        "skill": "Megido",
        "learnedAt": 39,
        "skillId": "megido"
      },
      {
        "skill": "Mudo Boost",
        "learnedAt": 40,
        "skillId": "mudo-boost"
      },
      {
        "skill": "Survive Light",
        "learnedAt": 41,
        "skillId": "survive-light"
      }
    ],
    "inheritanceType": "Dark",
    "location": "Void Quest; Secret Laboratory",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Dark",
        "Ailment",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Light",
        "Recovery"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Samael",
    "aliases": [],
    "baseStats": {
      "Strength": 24,
      "Magic": 29,
      "Endurance": 25,
      "Agility": 19,
      "Luck": 18
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "null"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "dark",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Dark",
      "Ailment",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mudoon",
        "skill": "Mudoon"
      },
      {
        "skillId": "matarunda",
        "skill": "Matarunda"
      },
      {
        "skillId": "poison-mist",
        "skill": "Poison Mist"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mudoon",
        "skill": "Mudoon",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "matarunda",
        "skill": "Matarunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "poison-mist",
        "skill": "Poison Mist",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda",
        "level": 38,
        "learnedAt": 38,
        "starting": false
      },
      {
        "skillId": "megido",
        "skill": "Megido",
        "level": 39,
        "learnedAt": 39,
        "starting": false
      },
      {
        "skillId": "mudo-boost",
        "skill": "Mudo Boost",
        "level": 40,
        "learnedAt": 40,
        "starting": false
      },
      {
        "skillId": "survive-light",
        "skill": "Survive Light",
        "level": 41,
        "learnedAt": 41,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 244,
    "fusionRecipeCount": 244,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 36,
    "minProtagonistLevel": 36,
    "shuffleTimeDungeons": [
      "Void Quest",
      "Secret Laboratory"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/samael/",
    "profileUrl": "https://persona.mtwildwood.net/personas/samael/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest",
        "Secret Laboratory"
      ],
      "fusionMinimumProtagonistLevel": 36,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "apsaras",
    "name": "Apsaras",
    "level": 4,
    "arcana": "Temperance",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      3,
      5,
      3,
      5,
      3
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Patra",
        "learnedAt": "Innate",
        "skillId": "patra"
      },
      {
        "skill": "Dia",
        "learnedAt": "Innate",
        "skillId": "dia"
      },
      {
        "skill": "Rakunda",
        "learnedAt": 5,
        "skillId": "rakunda"
      },
      {
        "skill": "Me Patra",
        "learnedAt": 6,
        "skillId": "me-patra"
      },
      {
        "skill": "Bufu",
        "learnedAt": 7,
        "skillId": "bufu"
      }
    ],
    "inheritanceType": "Recovery",
    "location": "Yukiko's Castle",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Dark"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Apsaras",
    "aliases": [],
    "baseStats": {
      "Strength": 3,
      "Magic": 5,
      "Endurance": 3,
      "Agility": 5,
      "Luck": 3
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "recovery",
    "inheritanceEligibleCategories": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "patra",
        "skill": "Patra"
      },
      {
        "skillId": "dia",
        "skill": "Dia"
      }
    ],
    "skillProgression": [
      {
        "skillId": "patra",
        "skill": "Patra",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dia",
        "skill": "Dia",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakunda",
        "skill": "Rakunda",
        "level": 5,
        "learnedAt": 5,
        "starting": false
      },
      {
        "skillId": "me-patra",
        "skill": "Me Patra",
        "level": 6,
        "learnedAt": 6,
        "starting": false
      },
      {
        "skillId": "bufu",
        "skill": "Bufu",
        "level": 7,
        "learnedAt": 7,
        "starting": false
      }
    ],
    "naturalSkillCount": 5,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 5,
    "fusionRecipeCount": 5,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 4,
    "minProtagonistLevel": 4,
    "shuffleTimeDungeons": [
      "Yukiko's Castle"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/apsaras/",
    "profileUrl": "https://persona.mtwildwood.net/personas/apsaras/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle"
      ],
      "fusionMinimumProtagonistLevel": 4,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "sylph",
    "name": "Sylph",
    "level": 11,
    "arcana": "Temperance",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      8,
      10,
      5,
      10,
      7
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Garu",
        "learnedAt": "Innate",
        "skillId": "garu"
      },
      {
        "skill": "Sukukaja",
        "learnedAt": "Innate",
        "skillId": "sukukaja"
      },
      {
        "skill": "Me Patra",
        "learnedAt": "Innate",
        "skillId": "me-patra"
      },
      {
        "skill": "Regenerate 1",
        "learnedAt": 12,
        "skillId": "regenerate-1"
      },
      {
        "skill": "Media",
        "learnedAt": 13,
        "skillId": "media"
      },
      {
        "skill": "Magaru",
        "learnedAt": 14,
        "skillId": "magaru"
      }
    ],
    "inheritanceType": "Wind",
    "location": "Steamy Bathhouse",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Electric"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Sylph",
    "aliases": [],
    "baseStats": {
      "Strength": 8,
      "Magic": 10,
      "Endurance": 5,
      "Agility": 10,
      "Luck": 7
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "wind",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "garu",
        "skill": "Garu"
      },
      {
        "skillId": "sukukaja",
        "skill": "Sukukaja"
      },
      {
        "skillId": "me-patra",
        "skill": "Me Patra"
      }
    ],
    "skillProgression": [
      {
        "skillId": "garu",
        "skill": "Garu",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "sukukaja",
        "skill": "Sukukaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "me-patra",
        "skill": "Me Patra",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "regenerate-1",
        "skill": "Regenerate 1",
        "level": 12,
        "learnedAt": 12,
        "starting": false
      },
      {
        "skillId": "media",
        "skill": "Media",
        "level": 13,
        "learnedAt": 13,
        "starting": false
      },
      {
        "skillId": "magaru",
        "skill": "Magaru",
        "level": 14,
        "learnedAt": 14,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 41,
    "fusionRecipeCount": 41,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 11,
    "minProtagonistLevel": 11,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/sylph/",
    "profileUrl": "https://persona.mtwildwood.net/personas/sylph/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 11,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "xiezhai",
    "name": "Xiezhai",
    "level": 16,
    "arcana": "Temperance",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      14,
      12,
      9,
      13,
      7
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Zio",
        "learnedAt": "Innate",
        "skillId": "zio"
      },
      {
        "skill": "Mazio",
        "learnedAt": "Innate",
        "skillId": "mazio"
      },
      {
        "skill": "Rakunda",
        "learnedAt": "Innate",
        "skillId": "rakunda"
      },
      {
        "skill": "Makajam",
        "learnedAt": 17,
        "skillId": "makajam"
      },
      {
        "skill": "Silence Boost",
        "learnedAt": 18,
        "skillId": "silence-boost"
      },
      {
        "skill": "Rampage",
        "learnedAt": 19,
        "skillId": "rampage"
      },
      {
        "skill": "Elec Boost",
        "learnedAt": 21,
        "skillId": "elec-boost"
      }
    ],
    "inheritanceType": "Electric",
    "location": "Steamy Bathhouse",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Wind"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Xiezhai",
    "aliases": [],
    "baseStats": {
      "Strength": 14,
      "Magic": 12,
      "Endurance": 9,
      "Agility": 13,
      "Luck": 7
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "elec",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "zio",
        "skill": "Zio"
      },
      {
        "skillId": "mazio",
        "skill": "Mazio"
      },
      {
        "skillId": "rakunda",
        "skill": "Rakunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "zio",
        "skill": "Zio",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mazio",
        "skill": "Mazio",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakunda",
        "skill": "Rakunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "makajam",
        "skill": "Makajam",
        "level": 17,
        "learnedAt": 17,
        "starting": false
      },
      {
        "skillId": "silence-boost",
        "skill": "Silence Boost",
        "level": 18,
        "learnedAt": 18,
        "starting": false
      },
      {
        "skillId": "rampage",
        "skill": "Rampage",
        "level": 19,
        "learnedAt": 19,
        "starting": false
      },
      {
        "skillId": "elec-boost",
        "skill": "Elec Boost",
        "level": 21,
        "learnedAt": 21,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 51,
    "fusionRecipeCount": 51,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 16,
    "minProtagonistLevel": 16,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/xiezhai/",
    "profileUrl": "https://persona.mtwildwood.net/personas/xiezhai/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 16,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "nigi-mitama",
    "name": "Nigi Mitama",
    "level": 23,
    "arcana": "Temperance",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      15,
      16,
      14,
      15,
      16
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Diarama",
        "learnedAt": "Innate",
        "skillId": "diarama"
      },
      {
        "skill": "Me Patra",
        "learnedAt": "Innate",
        "skillId": "me-patra"
      },
      {
        "skill": "Re Patra",
        "learnedAt": "Innate",
        "skillId": "re-patra"
      },
      {
        "skill": "Recarm",
        "learnedAt": 25,
        "skillId": "recarm"
      },
      {
        "skill": "Invigorate 2",
        "learnedAt": 26,
        "skillId": "invigorate-2"
      },
      {
        "skill": "Garula",
        "learnedAt": 28,
        "skillId": "garula"
      },
      {
        "skill": "Resist Enervate",
        "learnedAt": 29,
        "skillId": "resist-enervate"
      }
    ],
    "inheritanceType": "Recovery",
    "location": "Marukyu Striptease",
    "editorialNote": "Balanced support-leaning stat line; nulls Wind and is weak to Electric.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Dark"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Nigi Mitama",
    "aliases": [],
    "baseStats": {
      "Strength": 15,
      "Magic": 16,
      "Endurance": 14,
      "Agility": 15,
      "Luck": 16
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "recovery",
    "inheritanceEligibleCategories": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "diarama",
        "skill": "Diarama"
      },
      {
        "skillId": "me-patra",
        "skill": "Me Patra"
      },
      {
        "skillId": "re-patra",
        "skill": "Re Patra"
      }
    ],
    "skillProgression": [
      {
        "skillId": "diarama",
        "skill": "Diarama",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "me-patra",
        "skill": "Me Patra",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "re-patra",
        "skill": "Re Patra",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "recarm",
        "skill": "Recarm",
        "level": 25,
        "learnedAt": 25,
        "starting": false
      },
      {
        "skillId": "invigorate-2",
        "skill": "Invigorate 2",
        "level": 26,
        "learnedAt": 26,
        "starting": false
      },
      {
        "skillId": "garula",
        "skill": "Garula",
        "level": 28,
        "learnedAt": 28,
        "starting": false
      },
      {
        "skillId": "resist-enervate",
        "skill": "Resist Enervate",
        "level": 29,
        "learnedAt": 29,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 117,
    "fusionRecipeCount": 117,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 23,
    "minProtagonistLevel": 23,
    "shuffleTimeDungeons": [
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Balanced support-leaning stat line; nulls Wind and is weak to Electric.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/nigi-mitama/",
    "profileUrl": "https://persona.mtwildwood.net/personas/nigi-mitama/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 23,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "mithra",
    "name": "Mithra",
    "level": 31,
    "arcana": "Temperance",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      22,
      26,
      21,
      16,
      15
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "null",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mahama",
        "learnedAt": "Innate",
        "skillId": "mahama"
      },
      {
        "skill": "Seal Bomb",
        "learnedAt": "Innate",
        "skillId": "seal-bomb"
      },
      {
        "skill": "Tetra Break",
        "learnedAt": 33,
        "skillId": "tetra-break"
      },
      {
        "skill": "Hamaon",
        "learnedAt": 34,
        "skillId": "hamaon"
      },
      {
        "skill": "Dodge Elec",
        "learnedAt": 35,
        "skillId": "dodge-elec"
      },
      {
        "skill": "Hama Boost",
        "learnedAt": 36,
        "skillId": "hama-boost"
      },
      {
        "skill": "Null Mute",
        "learnedAt": 37,
        "skillId": "null-mute"
      }
    ],
    "inheritanceType": "Light",
    "location": "Void Quest",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Dark",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Mithra",
    "aliases": [],
    "baseStats": {
      "Strength": 22,
      "Magic": 26,
      "Endurance": 21,
      "Agility": 16,
      "Luck": 15
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "null",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "light",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mahama",
        "skill": "Mahama"
      },
      {
        "skillId": "seal-bomb",
        "skill": "Seal Bomb"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mahama",
        "skill": "Mahama",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "seal-bomb",
        "skill": "Seal Bomb",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "tetra-break",
        "skill": "Tetra Break",
        "level": 33,
        "learnedAt": 33,
        "starting": false
      },
      {
        "skillId": "hamaon",
        "skill": "Hamaon",
        "level": 34,
        "learnedAt": 34,
        "starting": false
      },
      {
        "skillId": "dodge-elec",
        "skill": "Dodge Elec",
        "level": 35,
        "learnedAt": 35,
        "starting": false
      },
      {
        "skillId": "hama-boost",
        "skill": "Hama Boost",
        "level": 36,
        "learnedAt": 36,
        "starting": false
      },
      {
        "skillId": "null-mute",
        "skill": "Null Mute",
        "level": 37,
        "learnedAt": 37,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 180,
    "fusionRecipeCount": 180,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 31,
    "minProtagonistLevel": 31,
    "shuffleTimeDungeons": [
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/mithra/",
    "profileUrl": "https://persona.mtwildwood.net/personas/mithra/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 31,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "genbu",
    "name": "Genbu",
    "level": 40,
    "arcana": "Temperance",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      28,
      27,
      39,
      12,
      21
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mabufula",
        "learnedAt": "Innate",
        "skillId": "mabufula"
      },
      {
        "skill": "Marakukaja",
        "learnedAt": "Innate",
        "skillId": "marakukaja"
      },
      {
        "skill": "Regenerate 2",
        "learnedAt": 42,
        "skillId": "regenerate-2"
      },
      {
        "skill": "Makara Break",
        "learnedAt": 43,
        "skillId": "makara-break"
      },
      {
        "skill": "Blue Wall",
        "learnedAt": 44,
        "skillId": "blue-wall"
      },
      {
        "skill": "Resist Physical",
        "learnedAt": 45,
        "skillId": "resist-physical"
      },
      {
        "skill": "Evade Elec",
        "learnedAt": 46,
        "skillId": "evade-elec"
      }
    ],
    "inheritanceType": "Ice",
    "location": "Void Quest; Secret Laboratory",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Genbu",
    "aliases": [],
    "baseStats": {
      "Strength": 28,
      "Magic": 27,
      "Endurance": 39,
      "Agility": 12,
      "Luck": 21
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "null",
      "Electric": "weak",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ice",
    "inheritanceEligibleCategories": [
      "Physical",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mabufula",
        "skill": "Mabufula"
      },
      {
        "skillId": "marakukaja",
        "skill": "Marakukaja"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mabufula",
        "skill": "Mabufula",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "marakukaja",
        "skill": "Marakukaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "regenerate-2",
        "skill": "Regenerate 2",
        "level": 42,
        "learnedAt": 42,
        "starting": false
      },
      {
        "skillId": "makara-break",
        "skill": "Makara Break",
        "level": 43,
        "learnedAt": 43,
        "starting": false
      },
      {
        "skillId": "blue-wall",
        "skill": "Blue Wall",
        "level": 44,
        "learnedAt": 44,
        "starting": false
      },
      {
        "skillId": "resist-physical",
        "skill": "Resist Physical",
        "level": 45,
        "learnedAt": 45,
        "starting": false
      },
      {
        "skillId": "evade-elec",
        "skill": "Evade Elec",
        "level": 46,
        "learnedAt": 46,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 253,
    "fusionRecipeCount": 253,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 40,
    "minProtagonistLevel": 40,
    "shuffleTimeDungeons": [
      "Void Quest",
      "Secret Laboratory"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/genbu/",
    "profileUrl": "https://persona.mtwildwood.net/personas/genbu/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest",
        "Secret Laboratory"
      ],
      "fusionMinimumProtagonistLevel": 40,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "ukobach",
    "name": "Ukobach",
    "level": 3,
    "arcana": "Devil",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      3,
      4,
      3,
      4,
      2
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Agi",
        "learnedAt": "Innate",
        "skillId": "agi"
      },
      {
        "skill": "Sukunda",
        "learnedAt": "Innate",
        "skillId": "sukunda"
      },
      {
        "skill": "Pulinpa",
        "learnedAt": 4,
        "skillId": "pulinpa"
      },
      {
        "skill": "Confuse Boost",
        "learnedAt": 5,
        "skillId": "confuse-boost"
      },
      {
        "skill": "Resist Fire",
        "learnedAt": 6,
        "skillId": "resist-fire"
      },
      {
        "skill": "Fire Break",
        "learnedAt": 7,
        "skillId": "fire-break"
      }
    ],
    "inheritanceType": "Fire",
    "location": "Yukiko's Castle",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Ice"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Ukobach",
    "aliases": [],
    "baseStats": {
      "Strength": 3,
      "Magic": 4,
      "Endurance": 3,
      "Agility": 4,
      "Luck": 2
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "resist",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "fire",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "agi",
        "skill": "Agi"
      },
      {
        "skillId": "sukunda",
        "skill": "Sukunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "agi",
        "skill": "Agi",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "sukunda",
        "skill": "Sukunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "pulinpa",
        "skill": "Pulinpa",
        "level": 4,
        "learnedAt": 4,
        "starting": false
      },
      {
        "skillId": "confuse-boost",
        "skill": "Confuse Boost",
        "level": 5,
        "learnedAt": 5,
        "starting": false
      },
      {
        "skillId": "resist-fire",
        "skill": "Resist Fire",
        "level": 6,
        "learnedAt": 6,
        "starting": false
      },
      {
        "skillId": "fire-break",
        "skill": "Fire Break",
        "level": 7,
        "learnedAt": 7,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 1,
    "fusionRecipeCount": 1,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 3,
    "minProtagonistLevel": 3,
    "shuffleTimeDungeons": [
      "Yukiko's Castle"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/ukobach/",
    "profileUrl": "https://persona.mtwildwood.net/personas/ukobach/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle"
      ],
      "fusionMinimumProtagonistLevel": 3,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "lilim",
    "name": "Lilim",
    "level": 10,
    "arcana": "Devil",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      4,
      11,
      5,
      9,
      8
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "resist"
    },
    "learnset": [
      {
        "skill": "Zio",
        "learnedAt": "Innate",
        "skillId": "zio"
      },
      {
        "skill": "Mudo",
        "learnedAt": "Innate",
        "skillId": "mudo"
      },
      {
        "skill": "Enervation",
        "learnedAt": "Innate",
        "skillId": "enervation"
      },
      {
        "skill": "Enervate Boost",
        "learnedAt": 12,
        "skillId": "enervate-boost"
      },
      {
        "skill": "Sukukaja",
        "learnedAt": 13,
        "skillId": "sukukaja"
      },
      {
        "skill": "Mamudo",
        "learnedAt": 15,
        "skillId": "mamudo"
      }
    ],
    "inheritanceType": "Dark",
    "location": "Yukiko's Castle; Steamy Bathhouse",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Dark",
        "Ailment",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Light",
        "Recovery"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Lilim",
    "aliases": [],
    "baseStats": {
      "Strength": 4,
      "Magic": 11,
      "Endurance": 5,
      "Agility": 9,
      "Luck": 8
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "resist"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "dark",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Dark",
      "Ailment",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "zio",
        "skill": "Zio"
      },
      {
        "skillId": "mudo",
        "skill": "Mudo"
      },
      {
        "skillId": "enervation",
        "skill": "Enervation"
      }
    ],
    "skillProgression": [
      {
        "skillId": "zio",
        "skill": "Zio",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mudo",
        "skill": "Mudo",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "enervation",
        "skill": "Enervation",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "enervate-boost",
        "skill": "Enervate Boost",
        "level": 12,
        "learnedAt": 12,
        "starting": false
      },
      {
        "skillId": "sukukaja",
        "skill": "Sukukaja",
        "level": 13,
        "learnedAt": 13,
        "starting": false
      },
      {
        "skillId": "mamudo",
        "skill": "Mamudo",
        "level": 15,
        "learnedAt": 15,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 11,
    "fusionRecipeCount": 11,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 10,
    "minProtagonistLevel": 10,
    "shuffleTimeDungeons": [
      "Yukiko's Castle",
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/lilim/",
    "profileUrl": "https://persona.mtwildwood.net/personas/lilim/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle",
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 10,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "vetala",
    "name": "Vetala",
    "level": 19,
    "arcana": "Devil",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      17,
      10,
      14,
      12,
      11
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "resist"
    },
    "learnset": [
      {
        "skill": "Foolish Whisper",
        "learnedAt": "Innate",
        "skillId": "foolish-whisper"
      },
      {
        "skill": "Evil Touch",
        "learnedAt": "Innate",
        "skillId": "evil-touch"
      },
      {
        "skill": "Life Drain",
        "learnedAt": 20,
        "skillId": "life-drain"
      },
      {
        "skill": "Foul Breath",
        "learnedAt": 21,
        "skillId": "foul-breath"
      },
      {
        "skill": "Brain Shake",
        "learnedAt": 22,
        "skillId": "brain-shake"
      },
      {
        "skill": "Ghastly Wail",
        "learnedAt": 23,
        "skillId": "ghastly-wail"
      },
      {
        "skill": "Fear Boost",
        "learnedAt": 24,
        "skillId": "fear-boost"
      }
    ],
    "inheritanceType": "Ailment",
    "location": "Steamy Bathhouse; Marukyu Striptease",
    "editorialNote": "Consider this profile for its ailment / control role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance",
          "persona-fusion-simulator-p4g"
        ],
        "status": "provisional_single_source",
        "lastChecked": "2026-11-29",
        "note": "The P4G Fusion Simulator independently corroborates the Ailment inheritance-type label. Exact eligible-category membership remains provisional because the simulator does not expose a category matrix and the main P4G chart omits the Ailment row."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark"
      ],
      "sourceStatus": "provisional_single_source",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Vetala",
    "aliases": [],
    "baseStats": {
      "Strength": 17,
      "Magic": 10,
      "Endurance": 14,
      "Agility": 12,
      "Luck": 11
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "resist"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ailment",
    "inheritanceEligibleCategories": [
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "provisional_single_source",
    "inheritanceNote": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; the eligible-category set is provisional from the dedicated ibunroku P4G chart. The independent P4G Fusion Simulator also labels this inheritance type Ailment, but does not publish the category matrix, so it does not resolve the remaining category uncertainty.",
    "inheritanceAlternatives": [
      {
        "sourceId": "ibunroku-p4g-inheritance",
        "eligibleCategories": [
          "Ailment",
          "Recovery",
          "Support",
          "Passive"
        ],
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "startingSkills": [
      {
        "skillId": "foolish-whisper",
        "skill": "Foolish Whisper"
      },
      {
        "skillId": "evil-touch",
        "skill": "Evil Touch"
      }
    ],
    "skillProgression": [
      {
        "skillId": "foolish-whisper",
        "skill": "Foolish Whisper",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "evil-touch",
        "skill": "Evil Touch",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "life-drain",
        "skill": "Life Drain",
        "level": 20,
        "learnedAt": 20,
        "starting": false
      },
      {
        "skillId": "foul-breath",
        "skill": "Foul Breath",
        "level": 21,
        "learnedAt": 21,
        "starting": false
      },
      {
        "skillId": "brain-shake",
        "skill": "Brain Shake",
        "level": 22,
        "learnedAt": 22,
        "starting": false
      },
      {
        "skillId": "ghastly-wail",
        "skill": "Ghastly Wail",
        "level": 23,
        "learnedAt": 23,
        "starting": false
      },
      {
        "skillId": "fear-boost",
        "skill": "Fear Boost",
        "level": 24,
        "learnedAt": 24,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 51,
    "fusionRecipeCount": 51,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 19,
    "minProtagonistLevel": 19,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse",
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Ailment / control",
    "editorial": {
      "role": "Ailment / control",
      "recommendation": "Consider this profile for its ailment / control role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/vetala/",
    "profileUrl": "https://persona.mtwildwood.net/personas/vetala/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "inheritanceEligibleCategories",
        "status": "provisional_single_source",
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse",
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 19,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "incubus",
    "name": "Incubus",
    "level": 28,
    "arcana": "Devil",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      17,
      22,
      16,
      19,
      17
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Agilao",
        "learnedAt": "Innate",
        "skillId": "agilao"
      },
      {
        "skill": "Evil Smile",
        "learnedAt": "Innate",
        "skillId": "evil-smile"
      },
      {
        "skill": "Mind Slice",
        "learnedAt": "Innate",
        "skillId": "mind-slice"
      },
      {
        "skill": "Stagnant Air",
        "learnedAt": 30,
        "skillId": "stagnant-air"
      },
      {
        "skill": "Spirit Drain",
        "learnedAt": 32,
        "skillId": "spirit-drain"
      },
      {
        "skill": "Ghastly Wail",
        "learnedAt": 33,
        "skillId": "ghastly-wail"
      }
    ],
    "inheritanceType": "Ailment",
    "location": "Marukyu Striptease; Void Quest",
    "editorialNote": "Nulls Fire and Dark; weak to Wind.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance",
          "persona-fusion-simulator-p4g"
        ],
        "status": "provisional_single_source",
        "lastChecked": "2026-11-29",
        "note": "The P4G Fusion Simulator independently corroborates the Ailment inheritance-type label. Exact eligible-category membership remains provisional because the simulator does not expose a category matrix and the main P4G chart omits the Ailment row."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark"
      ],
      "sourceStatus": "provisional_single_source",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Incubus",
    "aliases": [],
    "baseStats": {
      "Strength": 17,
      "Magic": 22,
      "Endurance": 16,
      "Agility": 19,
      "Luck": 17
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "null"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ailment",
    "inheritanceEligibleCategories": [
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "provisional_single_source",
    "inheritanceNote": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; the eligible-category set is provisional from the dedicated ibunroku P4G chart. The independent P4G Fusion Simulator also labels this inheritance type Ailment, but does not publish the category matrix, so it does not resolve the remaining category uncertainty.",
    "inheritanceAlternatives": [
      {
        "sourceId": "ibunroku-p4g-inheritance",
        "eligibleCategories": [
          "Ailment",
          "Recovery",
          "Support",
          "Passive"
        ],
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "startingSkills": [
      {
        "skillId": "agilao",
        "skill": "Agilao"
      },
      {
        "skillId": "evil-smile",
        "skill": "Evil Smile"
      },
      {
        "skillId": "mind-slice",
        "skill": "Mind Slice"
      }
    ],
    "skillProgression": [
      {
        "skillId": "agilao",
        "skill": "Agilao",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "evil-smile",
        "skill": "Evil Smile",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mind-slice",
        "skill": "Mind Slice",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "stagnant-air",
        "skill": "Stagnant Air",
        "level": 30,
        "learnedAt": 30,
        "starting": false
      },
      {
        "skillId": "spirit-drain",
        "skill": "Spirit Drain",
        "level": 32,
        "learnedAt": 32,
        "starting": false
      },
      {
        "skillId": "ghastly-wail",
        "skill": "Ghastly Wail",
        "level": 33,
        "learnedAt": 33,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 118,
    "fusionRecipeCount": 118,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 28,
    "minProtagonistLevel": 28,
    "shuffleTimeDungeons": [
      "Marukyu Striptease",
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Ailment / control",
    "editorial": {
      "role": "Ailment / control",
      "recommendation": "Nulls Fire and Dark; weak to Wind.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/incubus/",
    "profileUrl": "https://persona.mtwildwood.net/personas/incubus/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "inheritanceEligibleCategories",
        "status": "provisional_single_source",
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease",
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 28,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "pazuzu",
    "name": "Pazuzu",
    "level": 37,
    "arcana": "Devil",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      27,
      15,
      28,
      29,
      19
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "repel",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mudoon",
        "learnedAt": "Innate",
        "skillId": "mudoon"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": "Innate",
        "skillId": "rakukaja"
      },
      {
        "skill": "Bufula",
        "learnedAt": "Innate",
        "skillId": "bufula"
      },
      {
        "skill": "Stagnant Air",
        "learnedAt": 39,
        "skillId": "stagnant-air"
      },
      {
        "skill": "Ailment Boost",
        "learnedAt": 40,
        "skillId": "ailment-boost"
      },
      {
        "skill": "Navas Nebula",
        "learnedAt": 41,
        "skillId": "navas-nebula"
      },
      {
        "skill": "Cool Breeze",
        "learnedAt": 42,
        "skillId": "cool-breeze"
      }
    ],
    "inheritanceType": "Dark",
    "location": "Void Quest; Secret Laboratory",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Dark",
        "Ailment",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Light",
        "Recovery"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Pazuzu",
    "aliases": [],
    "baseStats": {
      "Strength": 27,
      "Magic": 15,
      "Endurance": 28,
      "Agility": 29,
      "Luck": 19
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "repel",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "dark",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Dark",
      "Ailment",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mudoon",
        "skill": "Mudoon"
      },
      {
        "skillId": "rakukaja",
        "skill": "Rakukaja"
      },
      {
        "skillId": "bufula",
        "skill": "Bufula"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mudoon",
        "skill": "Mudoon",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakukaja",
        "skill": "Rakukaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "bufula",
        "skill": "Bufula",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "stagnant-air",
        "skill": "Stagnant Air",
        "level": 39,
        "learnedAt": 39,
        "starting": false
      },
      {
        "skillId": "ailment-boost",
        "skill": "Ailment Boost",
        "level": 40,
        "learnedAt": 40,
        "starting": false
      },
      {
        "skillId": "navas-nebula",
        "skill": "Navas Nebula",
        "level": 41,
        "learnedAt": 41,
        "starting": false
      },
      {
        "skillId": "cool-breeze",
        "skill": "Cool Breeze",
        "level": 42,
        "learnedAt": 42,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 175,
    "fusionRecipeCount": 175,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 37,
    "minProtagonistLevel": 37,
    "shuffleTimeDungeons": [
      "Void Quest",
      "Secret Laboratory"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/pazuzu/",
    "profileUrl": "https://persona.mtwildwood.net/personas/pazuzu/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest",
        "Secret Laboratory"
      ],
      "fusionMinimumProtagonistLevel": 37,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "taotie",
    "name": "Taotie",
    "level": 35,
    "arcana": "Tower",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      20,
      27,
      30,
      22,
      13
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "repel"
    },
    "learnset": [
      {
        "skill": "Megido",
        "learnedAt": "Innate",
        "skillId": "megido"
      },
      {
        "skill": "Mind Slice",
        "learnedAt": "Innate",
        "skillId": "mind-slice"
      },
      {
        "skill": "Dekunda",
        "learnedAt": "Innate",
        "skillId": "dekunda"
      },
      {
        "skill": "Confuse Boost",
        "learnedAt": 37,
        "skillId": "confuse-boost"
      },
      {
        "skill": "Mind Charge",
        "learnedAt": 38,
        "skillId": "mind-charge"
      },
      {
        "skill": "Null Enervate",
        "learnedAt": 40,
        "skillId": "null-enervate"
      },
      {
        "skill": "Torrent Shot",
        "learnedAt": 41,
        "skillId": "torrent-shot"
      }
    ],
    "inheritanceType": "Almighty",
    "location": "Fusion",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "P4G sources disagree on whether this profile has a Shuffle Time acquisition route; no specific dungeon pool is confirmed."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "Megami Tensei Wiki and GameFAQs dungeon tables omit a specific pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Taotie",
    "aliases": [],
    "baseStats": {
      "Strength": 20,
      "Magic": 27,
      "Endurance": 30,
      "Agility": 22,
      "Luck": 13
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "repel"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "almighty",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "megido",
        "skill": "Megido"
      },
      {
        "skillId": "mind-slice",
        "skill": "Mind Slice"
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "megido",
        "skill": "Megido",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mind-slice",
        "skill": "Mind Slice",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "dekunda",
        "skill": "Dekunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "confuse-boost",
        "skill": "Confuse Boost",
        "level": 37,
        "learnedAt": 37,
        "starting": false
      },
      {
        "skillId": "mind-charge",
        "skill": "Mind Charge",
        "level": 38,
        "learnedAt": 38,
        "starting": false
      },
      {
        "skillId": "null-enervate",
        "skill": "Null Enervate",
        "level": 40,
        "learnedAt": 40,
        "starting": false
      },
      {
        "skillId": "torrent-shot",
        "skill": "Torrent Shot",
        "level": 41,
        "learnedAt": 41,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 1,
    "fusionRecipeCount": 1,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 35,
    "minProtagonistLevel": 35,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "source_disagreement",
    "acquisitionMethods": [
      "normal_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/taotie/",
    "profileUrl": "https://persona.mtwildwood.net/personas/taotie/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [
      {
        "field": "shuffleTimeDungeons",
        "status": "source_disagreement",
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "note": "Megami Tensei Wiki P4G location/profile references show fusion-only or no Shuffle Time pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse. GameFAQs dungeon tables do not identify a specific dungeon. No pool is added pending independent confirmation."
      }
    ],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 35,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "ingredient_access_is_route_dependent_no_persona_specific_story_gate_found",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": "Source disagreement: the Megami Tensei Wiki P4G Persona list and individual profile fields indicate fusion-only or no Shuffle Time pool, while hXcHector's aggregate method table lists Shuffle or Shuffle/Fuse. The consulted GameFAQs dungeon tables do not identify a specific dungeon pool. Keep Shuffle Time unconfirmed; do not invent a dungeon."
  },
  {
    "id": "kaiwan",
    "name": "Kaiwan",
    "level": 24,
    "arcana": "Star",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      16,
      23,
      14,
      15,
      11
    ],
    "aff": {
      "Physical": "weak",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Tetrakarn",
        "learnedAt": "Innate",
        "skillId": "tetrakarn"
      },
      {
        "skill": "Cell Breaker",
        "learnedAt": "Innate",
        "skillId": "cell-breaker"
      },
      {
        "skill": "Mamudo",
        "learnedAt": "Innate",
        "skillId": "mamudo"
      },
      {
        "skill": "Stagnant Air",
        "learnedAt": 26,
        "skillId": "stagnant-air"
      },
      {
        "skill": "Resist Light",
        "learnedAt": 27,
        "skillId": "resist-light"
      },
      {
        "skill": "Life Drain",
        "learnedAt": 28,
        "skillId": "life-drain"
      },
      {
        "skill": "Spirit Drain",
        "learnedAt": 29,
        "skillId": "spirit-drain"
      }
    ],
    "inheritanceType": "Support",
    "location": "Marukyu Striptease",
    "editorialNote": "Magic-leaning profile; nulls Dark but has a Physical weakness.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance",
          "persona-fusion-simulator-p4g"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "The P4G Fusion Simulator independently corroborates the Support inheritance-type label but does not expose category eligibility. It therefore does not resolve the conflict between the broader Megami Tensei Wiki P4G chart and the narrower ibunroku P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [],
      "sourceStatus": "source_disagreement",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Kaiwan",
    "aliases": [],
    "baseStats": {
      "Strength": 16,
      "Magic": 23,
      "Endurance": 14,
      "Agility": 15,
      "Luck": 11
    },
    "affinities": {
      "Physical": "weak",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "null"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "support",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "source_disagreement",
    "inheritanceNote": "ibunroku's P4G chart lists a narrower Support inheritance set; the Megami Tensei Wiki P4G chart treats Support and Almighty as the same all-category type. The independent P4G Fusion Simulator corroborates the Support type label but does not publish category eligibility, so the category disagreement remains unresolved.",
    "inheritanceAlternatives": [
      {
        "sourceId": "ibunroku-p4g-inheritance",
        "eligibleCategories": [
          "Support",
          "Recovery",
          "Passive"
        ],
        "note": "ibunroku's P4G chart lists a narrower Support inheritance set; the Megami Tensei Wiki P4G chart treats Support and Almighty as the same all-category type."
      }
    ],
    "startingSkills": [
      {
        "skillId": "tetrakarn",
        "skill": "Tetrakarn"
      },
      {
        "skillId": "cell-breaker",
        "skill": "Cell Breaker"
      },
      {
        "skillId": "mamudo",
        "skill": "Mamudo"
      }
    ],
    "skillProgression": [
      {
        "skillId": "tetrakarn",
        "skill": "Tetrakarn",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "cell-breaker",
        "skill": "Cell Breaker",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mamudo",
        "skill": "Mamudo",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "stagnant-air",
        "skill": "Stagnant Air",
        "level": 26,
        "learnedAt": 26,
        "starting": false
      },
      {
        "skillId": "resist-light",
        "skill": "Resist Light",
        "level": 27,
        "learnedAt": 27,
        "starting": false
      },
      {
        "skillId": "life-drain",
        "skill": "Life Drain",
        "level": 28,
        "learnedAt": 28,
        "starting": false
      },
      {
        "skillId": "spirit-drain",
        "skill": "Spirit Drain",
        "level": 29,
        "learnedAt": 29,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 46,
    "fusionRecipeCount": 46,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 24,
    "minProtagonistLevel": 24,
    "shuffleTimeDungeons": [
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Magic-leaning profile; nulls Dark but has a Physical weakness.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/kaiwan/",
    "profileUrl": "https://persona.mtwildwood.net/personas/kaiwan/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "inheritanceEligibleCategories",
        "status": "source_disagreement",
        "note": "ibunroku's P4G chart lists a narrower Support inheritance set; the Megami Tensei Wiki P4G chart treats Support and Almighty as the same all-category type."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 24,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "neko-shogun",
    "name": "Neko Shogun",
    "level": 32,
    "arcana": "Star",
    "normalFusionEligible": false,
    "specialFusionOnly": true,
    "stats": [
      26,
      20,
      19,
      23,
      15
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "repel",
      "Wind": "weak",
      "Light": "null",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Zionga",
        "learnedAt": "Innate",
        "skillId": "zionga"
      },
      {
        "skill": "Elec Boost",
        "learnedAt": "Innate",
        "skillId": "elec-boost"
      },
      {
        "skill": "Black Spot",
        "learnedAt": "Innate",
        "skillId": "black-spot"
      },
      {
        "skill": "Mediarama",
        "learnedAt": 34,
        "skillId": "mediarama"
      },
      {
        "skill": "Matarukaja",
        "learnedAt": 35,
        "skillId": "matarukaja"
      },
      {
        "skill": "Evade Wind",
        "learnedAt": 36,
        "skillId": "evade-wind"
      },
      {
        "skill": "Divine Grace",
        "learnedAt": 37,
        "skillId": "divine-grace"
      }
    ],
    "inheritanceType": "Support",
    "location": "Fusion",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance",
          "persona-fusion-simulator-p4g"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "The P4G Fusion Simulator independently corroborates the Support inheritance-type label but does not expose category eligibility. It therefore does not resolve the conflict between the broader Megami Tensei Wiki P4G chart and the narrower ibunroku P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "mtwildwood-p4g-persona-profiles",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "not_applicable",
        "lastChecked": "2026-11-29",
        "note": "Fixed special fusion; no Shuffle Time pool listed in the P4G location references."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "mtwildwood-p4g-persona-profiles",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "not_applicable",
        "lastChecked": "2026-11-29",
        "note": "Fixed special fusion; no Shuffle Time pool listed."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "The advanced 4–6 fusion menu is listed for July 10; this specific recipe is listed for July 20. The two dates describe separate milestones."
      }
    },
    "specialIngredients": [
      "ara-mitama",
      "kusi-mitama",
      "nigi-mitama",
      "saki-mitama"
    ],
    "specialRecipeProvenance": {
      "sources": [
        "arcanafuse-persona-profile",
        "megaten-fusion-tool-golden-special-recipes"
      ],
      "verification": "single_source_shared_upstream_not_independent"
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [],
      "sourceStatus": "source_disagreement",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Neko Shogun",
    "aliases": [],
    "baseStats": {
      "Strength": 26,
      "Magic": 20,
      "Endurance": 19,
      "Agility": 23,
      "Luck": 15
    },
    "affinities": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "repel",
      "Wind": "weak",
      "Light": "null",
      "Dark": "null"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "support",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "source_disagreement",
    "inheritanceNote": "ibunroku's P4G chart lists a narrower Support inheritance set; the Megami Tensei Wiki P4G chart treats Support and Almighty as the same all-category type. The independent P4G Fusion Simulator corroborates the Support type label but does not publish category eligibility, so the category disagreement remains unresolved.",
    "inheritanceAlternatives": [
      {
        "sourceId": "ibunroku-p4g-inheritance",
        "eligibleCategories": [
          "Support",
          "Recovery",
          "Passive"
        ],
        "note": "ibunroku's P4G chart lists a narrower Support inheritance set; the Megami Tensei Wiki P4G chart treats Support and Almighty as the same all-category type."
      }
    ],
    "startingSkills": [
      {
        "skillId": "zionga",
        "skill": "Zionga"
      },
      {
        "skillId": "elec-boost",
        "skill": "Elec Boost"
      },
      {
        "skillId": "black-spot",
        "skill": "Black Spot"
      }
    ],
    "skillProgression": [
      {
        "skillId": "zionga",
        "skill": "Zionga",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "elec-boost",
        "skill": "Elec Boost",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "black-spot",
        "skill": "Black Spot",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mediarama",
        "skill": "Mediarama",
        "level": 34,
        "learnedAt": 34,
        "starting": false
      },
      {
        "skillId": "matarukaja",
        "skill": "Matarukaja",
        "level": 35,
        "learnedAt": 35,
        "starting": false
      },
      {
        "skillId": "evade-wind",
        "skill": "Evade Wind",
        "level": 36,
        "learnedAt": 36,
        "starting": false
      },
      {
        "skillId": "divine-grace",
        "skill": "Divine Grace",
        "level": 37,
        "learnedAt": 37,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "special_only",
    "normalFusionRecipeCount": 0,
    "fusionRecipeCount": 0,
    "specialFusionRecipe": {
      "resultId": "neko-shogun",
      "ingredients": [
        "ara-mitama",
        "kusi-mitama",
        "nigi-mitama",
        "saki-mitama"
      ],
      "minimumProtagonistLevel": 32,
      "type": "fixed_special",
      "sourceIds": [
        "arcanafuse-p4g-fusion-calculator"
      ],
      "lastChecked": "2026-11-29"
    },
    "protagonistLevelGate": 32,
    "minProtagonistLevel": 32,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "not_applicable_special_fusion",
    "acquisitionMethods": [
      "fixed_special_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [
      {
        "id": "cross-spread-unlocked",
        "type": "special_fusion",
        "spread": "Cross Spread",
        "mandatory": true,
        "menuUnlockDate": "2011-07-10",
        "recipeAvailabilityDate": "2011-07-20",
        "timingStatus": "separate_milestones",
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "note": "The advanced 4–6 Persona fusion menu opens July 10; this specific fixed special-fusion recipe is listed as available July 20. These are separate milestones, not a source disagreement. Check the Velvet Room in-game."
      }
    ],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/neko-shogun/",
    "profileUrl": "https://persona.mtwildwood.net/personas/neko-shogun/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "inheritanceEligibleCategories",
        "status": "source_disagreement",
        "note": "ibunroku's P4G chart lists a narrower Support inheritance set; the Megami Tensei Wiki P4G chart treats Support and Almighty as the same all-category type."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Special fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 32,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "special_spread_unlock_is_recorded_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "source_reviewed",
    "unlockConditionsNote": "Requires Cross Spread. The advanced fusion menu and this specific recipe become available on separate dates; check the Velvet Room in-game.",
    "shuffleTimeNote": "Not applicable: fixed special-fusion result. The consulted P4G Persona list and individual profile do not list a Shuffle Time pool."
  },
  {
    "id": "andras",
    "name": "Andras",
    "level": 20,
    "arcana": "Moon",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      14,
      16,
      13,
      12,
      12
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Media",
        "learnedAt": "Innate",
        "skillId": "media"
      },
      {
        "skill": "Mazio",
        "learnedAt": "Innate",
        "skillId": "mazio"
      },
      {
        "skill": "Sukukaja",
        "learnedAt": "Innate",
        "skillId": "sukukaja"
      },
      {
        "skill": "Blue Wall",
        "learnedAt": 22,
        "skillId": "blue-wall"
      },
      {
        "skill": "Regenerate 2",
        "learnedAt": 23,
        "skillId": "regenerate-2"
      },
      {
        "skill": "Zionga",
        "learnedAt": 24,
        "skillId": "zionga"
      },
      {
        "skill": "Dodge Wind",
        "learnedAt": 25,
        "skillId": "dodge-wind"
      }
    ],
    "inheritanceType": "Recovery",
    "location": "Steamy Bathhouse; Marukyu Striptease",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Dark"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Andras",
    "aliases": [
      "Andras",
      "Andra"
    ],
    "baseStats": {
      "Strength": 14,
      "Magic": 16,
      "Endurance": 13,
      "Agility": 12,
      "Luck": 12
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "recovery",
    "inheritanceEligibleCategories": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "media",
        "skill": "Media"
      },
      {
        "skillId": "mazio",
        "skill": "Mazio"
      },
      {
        "skillId": "sukukaja",
        "skill": "Sukukaja"
      }
    ],
    "skillProgression": [
      {
        "skillId": "media",
        "skill": "Media",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mazio",
        "skill": "Mazio",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "sukukaja",
        "skill": "Sukukaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "blue-wall",
        "skill": "Blue Wall",
        "level": 22,
        "learnedAt": 22,
        "starting": false
      },
      {
        "skillId": "regenerate-2",
        "skill": "Regenerate 2",
        "level": 23,
        "learnedAt": 23,
        "starting": false
      },
      {
        "skillId": "zionga",
        "skill": "Zionga",
        "level": 24,
        "learnedAt": 24,
        "starting": false
      },
      {
        "skillId": "dodge-wind",
        "skill": "Dodge Wind",
        "level": 25,
        "learnedAt": 25,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 85,
    "fusionRecipeCount": 85,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 20,
    "minProtagonistLevel": 20,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse",
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/andra/",
    "profileUrl": "https://persona.mtwildwood.net/personas/andra/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "canonicalName",
        "status": "name_variant",
        "note": "Canonical index spelling is Andra; alternate source spelling(s) retained as aliases."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse",
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 20,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "nozuchi",
    "name": "Nozuchi",
    "level": 27,
    "arcana": "Moon",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      26,
      13,
      19,
      15,
      15
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "repel",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Poison Mist",
        "learnedAt": "Innate",
        "skillId": "poison-mist"
      },
      {
        "skill": "Enervation",
        "learnedAt": "Innate",
        "skillId": "enervation"
      },
      {
        "skill": "Ailment Boost",
        "learnedAt": "Innate",
        "skillId": "ailment-boost"
      },
      {
        "skill": "Zionga",
        "learnedAt": 29,
        "skillId": "zionga"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": 30,
        "skillId": "rakukaja"
      },
      {
        "skill": "Null Poison",
        "learnedAt": 31,
        "skillId": "null-poison"
      },
      {
        "skill": "Null Enervate",
        "learnedAt": 32,
        "skillId": "null-enervate"
      }
    ],
    "inheritanceType": "Ailment",
    "location": "Marukyu Striptease; Void Quest",
    "editorialNote": "Strength-focused; repels Electric but is weak to Ice.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance",
          "persona-fusion-simulator-p4g"
        ],
        "status": "provisional_single_source",
        "lastChecked": "2026-11-29",
        "note": "The P4G Fusion Simulator independently corroborates the Ailment inheritance-type label. Exact eligible-category membership remains provisional because the simulator does not expose a category matrix and the main P4G chart omits the Ailment row."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark"
      ],
      "sourceStatus": "provisional_single_source",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Nozuchi",
    "aliases": [],
    "baseStats": {
      "Strength": 26,
      "Magic": 13,
      "Endurance": 19,
      "Agility": 15,
      "Luck": 15
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "repel",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ailment",
    "inheritanceEligibleCategories": [
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "provisional_single_source",
    "inheritanceNote": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; the eligible-category set is provisional from the dedicated ibunroku P4G chart. The independent P4G Fusion Simulator also labels this inheritance type Ailment, but does not publish the category matrix, so it does not resolve the remaining category uncertainty.",
    "inheritanceAlternatives": [
      {
        "sourceId": "ibunroku-p4g-inheritance",
        "eligibleCategories": [
          "Ailment",
          "Recovery",
          "Support",
          "Passive"
        ],
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "startingSkills": [
      {
        "skillId": "poison-mist",
        "skill": "Poison Mist"
      },
      {
        "skillId": "enervation",
        "skill": "Enervation"
      },
      {
        "skillId": "ailment-boost",
        "skill": "Ailment Boost"
      }
    ],
    "skillProgression": [
      {
        "skillId": "poison-mist",
        "skill": "Poison Mist",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "enervation",
        "skill": "Enervation",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "ailment-boost",
        "skill": "Ailment Boost",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "zionga",
        "skill": "Zionga",
        "level": 29,
        "learnedAt": 29,
        "starting": false
      },
      {
        "skillId": "rakukaja",
        "skill": "Rakukaja",
        "level": 30,
        "learnedAt": 30,
        "starting": false
      },
      {
        "skillId": "null-poison",
        "skill": "Null Poison",
        "level": 31,
        "learnedAt": 31,
        "starting": false
      },
      {
        "skillId": "null-enervate",
        "skill": "Null Enervate",
        "level": 32,
        "learnedAt": 32,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 98,
    "fusionRecipeCount": 98,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 27,
    "minProtagonistLevel": 27,
    "shuffleTimeDungeons": [
      "Marukyu Striptease",
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Marukyu Striptease",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Strength-focused; repels Electric but is weak to Ice.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/nozuchi/",
    "profileUrl": "https://persona.mtwildwood.net/personas/nozuchi/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "inheritanceEligibleCategories",
        "status": "provisional_single_source",
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Marukyu Striptease",
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 27,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "yamata-no-orochi",
    "name": "Yamata-no-Orochi",
    "level": 34,
    "arcana": "Moon",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      29,
      21,
      26,
      18,
      15
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Mabufula",
        "learnedAt": "Innate",
        "skillId": "mabufula"
      },
      {
        "skill": "Garula",
        "learnedAt": "Innate",
        "skillId": "garula"
      },
      {
        "skill": "Red Wall",
        "learnedAt": "Innate",
        "skillId": "red-wall"
      },
      {
        "skill": "Green Wall",
        "learnedAt": 36,
        "skillId": "green-wall"
      },
      {
        "skill": "Resist Enervate",
        "learnedAt": 38,
        "skillId": "resist-enervate"
      },
      {
        "skill": "Ice Boost",
        "learnedAt": 39,
        "skillId": "ice-boost"
      }
    ],
    "inheritanceType": "Ice",
    "location": "Void Quest; Secret Laboratory",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Yamata-no-Orochi",
    "aliases": [
      "Yamata no Orochi",
      "Yamata-no-Orochi",
      "Yamatano-Orochi"
    ],
    "baseStats": {
      "Strength": 29,
      "Magic": 21,
      "Endurance": 26,
      "Agility": 18,
      "Luck": 15
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "null",
      "Electric": "null",
      "Wind": "weak",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ice",
    "inheritanceEligibleCategories": [
      "Physical",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mabufula",
        "skill": "Mabufula"
      },
      {
        "skillId": "garula",
        "skill": "Garula"
      },
      {
        "skillId": "red-wall",
        "skill": "Red Wall"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mabufula",
        "skill": "Mabufula",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "garula",
        "skill": "Garula",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "red-wall",
        "skill": "Red Wall",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "green-wall",
        "skill": "Green Wall",
        "level": 36,
        "learnedAt": 36,
        "starting": false
      },
      {
        "skillId": "resist-enervate",
        "skill": "Resist Enervate",
        "level": 38,
        "learnedAt": 38,
        "starting": false
      },
      {
        "skillId": "ice-boost",
        "skill": "Ice Boost",
        "level": 39,
        "learnedAt": 39,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 138,
    "fusionRecipeCount": 138,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 34,
    "minProtagonistLevel": 34,
    "shuffleTimeDungeons": [
      "Void Quest",
      "Secret Laboratory"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/yamatano-orochi/",
    "profileUrl": "https://persona.mtwildwood.net/personas/yamatano-orochi/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "canonicalName",
        "status": "name_variant",
        "note": "Canonical index spelling is Yamatano-Orochi; alternate source spelling(s) retained as aliases."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest",
        "Secret Laboratory"
      ],
      "fusionMinimumProtagonistLevel": 34,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "cu-sith",
    "name": "Cu Sith",
    "level": 10,
    "arcana": "Sun",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      10,
      5,
      6,
      9,
      7
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Garu",
        "learnedAt": "Innate",
        "skillId": "garu"
      },
      {
        "skill": "Pulinpa",
        "learnedAt": "Innate",
        "skillId": "pulinpa"
      },
      {
        "skill": "Rakukaja",
        "learnedAt": "Innate",
        "skillId": "rakukaja"
      },
      {
        "skill": "Growth 1",
        "learnedAt": 11,
        "skillId": "growth-1"
      },
      {
        "skill": "Magaru",
        "learnedAt": 13,
        "skillId": "magaru"
      },
      {
        "skill": "White Wall",
        "learnedAt": 14,
        "skillId": "white-wall"
      },
      {
        "skill": "Traesto",
        "learnedAt": 15,
        "skillId": "traesto"
      }
    ],
    "inheritanceType": "Wind",
    "location": "Yukiko's Castle; Steamy Bathhouse",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Electric"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Cu Sith",
    "aliases": [],
    "baseStats": {
      "Strength": 10,
      "Magic": 5,
      "Endurance": 6,
      "Agility": 9,
      "Luck": 7
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "wind",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "garu",
        "skill": "Garu"
      },
      {
        "skillId": "pulinpa",
        "skill": "Pulinpa"
      },
      {
        "skillId": "rakukaja",
        "skill": "Rakukaja"
      }
    ],
    "skillProgression": [
      {
        "skillId": "garu",
        "skill": "Garu",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "pulinpa",
        "skill": "Pulinpa",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "rakukaja",
        "skill": "Rakukaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "growth-1",
        "skill": "Growth 1",
        "level": 11,
        "learnedAt": 11,
        "starting": false
      },
      {
        "skillId": "magaru",
        "skill": "Magaru",
        "level": 13,
        "learnedAt": 13,
        "starting": false
      },
      {
        "skillId": "white-wall",
        "skill": "White Wall",
        "level": 14,
        "learnedAt": 14,
        "starting": false
      },
      {
        "skillId": "traesto",
        "skill": "Traesto",
        "level": 15,
        "learnedAt": 15,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 30,
    "fusionRecipeCount": 30,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 10,
    "minProtagonistLevel": 10,
    "shuffleTimeDungeons": [
      "Yukiko's Castle",
      "Steamy Bathhouse"
    ],
    "earliestShuffleDungeon": "Yukiko's Castle",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/cu-sith/",
    "profileUrl": "https://persona.mtwildwood.net/personas/cu-sith/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Yukiko's Castle",
        "Steamy Bathhouse"
      ],
      "fusionMinimumProtagonistLevel": 10,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "phoenix",
    "name": "Phoenix",
    "level": 20,
    "arcana": "Sun",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      9,
      15,
      9,
      20,
      14
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Garula",
        "learnedAt": "Innate",
        "skillId": "garula"
      },
      {
        "skill": "Maragi",
        "learnedAt": "Innate",
        "skillId": "maragi"
      },
      {
        "skill": "Twin Shot",
        "learnedAt": 22,
        "skillId": "twin-shot"
      },
      {
        "skill": "Growth 1",
        "learnedAt": 23,
        "skillId": "growth-1"
      },
      {
        "skill": "Dodge Ice",
        "learnedAt": 25,
        "skillId": "dodge-ice"
      },
      {
        "skill": "Fire Boost",
        "learnedAt": 26,
        "skillId": "fire-boost"
      },
      {
        "skill": "Maragion",
        "learnedAt": 27,
        "skillId": "maragion"
      }
    ],
    "inheritanceType": "Wind",
    "location": "Fusion",
    "editorialNote": "Consider this profile for its fast utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Electric"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Phoenix",
    "aliases": [],
    "baseStats": {
      "Strength": 9,
      "Magic": 15,
      "Endurance": 9,
      "Agility": 20,
      "Luck": 14
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "wind",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "garula",
        "skill": "Garula"
      },
      {
        "skillId": "maragi",
        "skill": "Maragi"
      }
    ],
    "skillProgression": [
      {
        "skillId": "garula",
        "skill": "Garula",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "maragi",
        "skill": "Maragi",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "twin-shot",
        "skill": "Twin Shot",
        "level": 22,
        "learnedAt": 22,
        "starting": false
      },
      {
        "skillId": "growth-1",
        "skill": "Growth 1",
        "level": 23,
        "learnedAt": 23,
        "starting": false
      },
      {
        "skillId": "dodge-ice",
        "skill": "Dodge Ice",
        "level": 25,
        "learnedAt": 25,
        "starting": false
      },
      {
        "skillId": "fire-boost",
        "skill": "Fire Boost",
        "level": 26,
        "learnedAt": 26,
        "starting": false
      },
      {
        "skillId": "maragion",
        "skill": "Maragion",
        "level": 27,
        "learnedAt": 27,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 104,
    "fusionRecipeCount": 104,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 20,
    "minProtagonistLevel": 20,
    "shuffleTimeDungeons": [
      "Steamy Bathhouse",
      "Marukyu Striptease"
    ],
    "earliestShuffleDungeon": "Steamy Bathhouse",
    "shuffleTimeStatus": "source_disagreement",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Fast utility",
    "editorial": {
      "role": "Fast utility",
      "recommendation": "Consider this profile for its fast utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/phoenix/",
    "profileUrl": "https://persona.mtwildwood.net/personas/phoenix/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart",
      "megatenwiki-p4g-persona-list",
      "persona-mtwildwood-p4g-persona-profiles",
      "gameriv-p4g-persona-list"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "shuffleTimeLocations",
        "status": "source_disagreement",
        "note": "GameFAQs P4G dungeon-pool tables list candidate pools in Steamy Bathhouse and Marukyu Striptease, while the Megami Tensei Wiki P4G aggregate classifies this profile as Fusion-only. The Persona Wiki profile provides profile and fusion information but no Shuffle Time location; GameRiv has no matching acquisition row. Retain both claims and do not treat the candidate pools as settled.",
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "persona-mtwildwood-p4g-persona-profiles",
          "gameriv-p4g-persona-list"
        ]
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Steamy Bathhouse",
        "Marukyu Striptease"
      ],
      "fusionMinimumProtagonistLevel": 20,
      "status": "source_disagreement",
      "notes": "GameFAQs P4G dungeon-pool tables list candidate pools in Steamy Bathhouse and Marukyu Striptease, while the Megami Tensei Wiki P4G aggregate classifies this profile as Fusion-only. The Persona Wiki profile provides profile and fusion information but no Shuffle Time location; GameRiv has no matching acquisition row. Retain both claims and do not treat the candidate pools as settled."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "gdon",
    "name": "Gdon",
    "level": 31,
    "arcana": "Sun",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      27,
      10,
      23,
      22,
      18
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "drain",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Agilao",
        "learnedAt": "Innate",
        "skillId": "agilao"
      },
      {
        "skill": "Maragi",
        "learnedAt": "Innate",
        "skillId": "maragi"
      },
      {
        "skill": "Fire Break",
        "learnedAt": "Innate",
        "skillId": "fire-break"
      },
      {
        "skill": "Growth 2",
        "learnedAt": 33,
        "skillId": "growth-2"
      },
      {
        "skill": "Maragion",
        "learnedAt": 34,
        "skillId": "maragion"
      },
      {
        "skill": "Fire Boost",
        "learnedAt": 35,
        "skillId": "fire-boost"
      },
      {
        "skill": "Evade Ice",
        "learnedAt": 36,
        "skillId": "evade-ice"
      }
    ],
    "inheritanceType": "Fire",
    "location": "Void Quest",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Ice"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Gdon",
    "aliases": [],
    "baseStats": {
      "Strength": 27,
      "Magic": 10,
      "Endurance": 23,
      "Agility": 22,
      "Luck": 18
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "drain",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "fire",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "agilao",
        "skill": "Agilao"
      },
      {
        "skillId": "maragi",
        "skill": "Maragi"
      },
      {
        "skillId": "fire-break",
        "skill": "Fire Break"
      }
    ],
    "skillProgression": [
      {
        "skillId": "agilao",
        "skill": "Agilao",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "maragi",
        "skill": "Maragi",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "fire-break",
        "skill": "Fire Break",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "growth-2",
        "skill": "Growth 2",
        "level": 33,
        "learnedAt": 33,
        "starting": false
      },
      {
        "skillId": "maragion",
        "skill": "Maragion",
        "level": 34,
        "learnedAt": 34,
        "starting": false
      },
      {
        "skillId": "fire-boost",
        "skill": "Fire Boost",
        "level": 35,
        "learnedAt": 35,
        "starting": false
      },
      {
        "skillId": "evade-ice",
        "skill": "Evade Ice",
        "level": 36,
        "learnedAt": 36,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 194,
    "fusionRecipeCount": 194,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 31,
    "minProtagonistLevel": 31,
    "shuffleTimeDungeons": [
      "Void Quest"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/gdon/",
    "profileUrl": "https://persona.mtwildwood.net/personas/gdon/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest"
      ],
      "fusionMinimumProtagonistLevel": 31,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "yatagarasu",
    "name": "Yatagarasu",
    "level": 40,
    "arcana": "Sun",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      28,
      27,
      22,
      31,
      19
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "null",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Masukukaja",
        "learnedAt": "Innate",
        "skillId": "masukukaja"
      },
      {
        "skill": "Nervundi",
        "learnedAt": "Innate",
        "skillId": "nervundi"
      },
      {
        "skill": "Agilao",
        "learnedAt": "Innate",
        "skillId": "agilao"
      },
      {
        "skill": "Null Fear",
        "learnedAt": 43,
        "skillId": "null-fear"
      },
      {
        "skill": "Growth 2",
        "learnedAt": 44,
        "skillId": "growth-2"
      },
      {
        "skill": "Diarahan",
        "learnedAt": 45,
        "skillId": "diarahan"
      },
      {
        "skill": "Cool Breeze",
        "learnedAt": 46,
        "skillId": "cool-breeze"
      }
    ],
    "inheritanceType": "Support",
    "location": "Void Quest; Secret Laboratory",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance",
          "persona-fusion-simulator-p4g"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "The P4G Fusion Simulator independently corroborates the Support inheritance-type label but does not expose category eligibility. It therefore does not resolve the conflict between the broader Megami Tensei Wiki P4G chart and the narrower ibunroku P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "gamefaqs-p4g-dungeons",
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [],
      "sourceStatus": "source_disagreement",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Yatagarasu",
    "aliases": [],
    "baseStats": {
      "Strength": 28,
      "Magic": 27,
      "Endurance": 22,
      "Agility": 31,
      "Luck": 19
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "null",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "support",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "source_disagreement",
    "inheritanceNote": "ibunroku's P4G chart lists a narrower Support inheritance set; the Megami Tensei Wiki P4G chart treats Support and Almighty as the same all-category type. The independent P4G Fusion Simulator corroborates the Support type label but does not publish category eligibility, so the category disagreement remains unresolved.",
    "inheritanceAlternatives": [
      {
        "sourceId": "ibunroku-p4g-inheritance",
        "eligibleCategories": [
          "Support",
          "Recovery",
          "Passive"
        ],
        "note": "ibunroku's P4G chart lists a narrower Support inheritance set; the Megami Tensei Wiki P4G chart treats Support and Almighty as the same all-category type."
      }
    ],
    "startingSkills": [
      {
        "skillId": "masukukaja",
        "skill": "Masukukaja"
      },
      {
        "skillId": "nervundi",
        "skill": "Nervundi"
      },
      {
        "skillId": "agilao",
        "skill": "Agilao"
      }
    ],
    "skillProgression": [
      {
        "skillId": "masukukaja",
        "skill": "Masukukaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "nervundi",
        "skill": "Nervundi",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "agilao",
        "skill": "Agilao",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "null-fear",
        "skill": "Null Fear",
        "level": 43,
        "learnedAt": 43,
        "starting": false
      },
      {
        "skillId": "growth-2",
        "skill": "Growth 2",
        "level": 44,
        "learnedAt": 44,
        "starting": false
      },
      {
        "skillId": "diarahan",
        "skill": "Diarahan",
        "level": 45,
        "learnedAt": 45,
        "starting": false
      },
      {
        "skillId": "cool-breeze",
        "skill": "Cool Breeze",
        "level": 46,
        "learnedAt": 46,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "normal_two_persona",
    "normalFusionRecipeCount": 213,
    "fusionRecipeCount": 213,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 40,
    "minProtagonistLevel": 40,
    "shuffleTimeDungeons": [
      "Void Quest",
      "Secret Laboratory"
    ],
    "earliestShuffleDungeon": "Void Quest",
    "shuffleTimeStatus": "listed_in_gamefaqs_dungeon_pool",
    "acquisitionMethods": [
      "normal_fusion",
      "shuffle_time"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/yatagarasu/",
    "profileUrl": "https://persona.mtwildwood.net/personas/yatagarasu/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [],
    "disagreements": [
      {
        "field": "inheritanceEligibleCategories",
        "status": "source_disagreement",
        "note": "ibunroku's P4G chart lists a narrower Support inheritance set; the Megami Tensei Wiki P4G chart treats Support and Almighty as the same all-category type."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion",
        "Shuffle Time"
      ],
      "shuffleTimeLocations": [
        "Void Quest",
        "Secret Laboratory"
      ],
      "fusionMinimumProtagonistLevel": 40,
      "status": "listed_in_gamefaqs_dungeon_pool",
      "notes": "No individual maximum-Social-Link fusion unlock is recorded for this base-level band in the consulted Golden unlock table."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "dungeon_access_is_story_dependent_and_tracked_separately",
    "storyPrerequisitesNote": "Dungeon and ingredient access can depend on story progression; these route conditions are not a separate Persona-specific story prerequisite.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": null
  },
  {
    "id": "ame-no-uzume",
    "name": "Ame-no-Uzume",
    "level": 18,
    "arcana": "Aeon",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      9,
      15,
      12,
      10,
      15
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "null",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Media",
        "learnedAt": "Innate",
        "skillId": "media"
      },
      {
        "skill": "Magaru",
        "learnedAt": "Innate",
        "skillId": "magaru"
      },
      {
        "skill": "Hama",
        "learnedAt": "Innate",
        "skillId": "hama"
      },
      {
        "skill": "Invigorate 1",
        "learnedAt": 20,
        "skillId": "invigorate-1"
      },
      {
        "skill": "Re Patra",
        "learnedAt": 21,
        "skillId": "re-patra"
      },
      {
        "skill": "Auto-Rakukaja",
        "learnedAt": 23,
        "skillId": "auto-rakukaja"
      },
      {
        "skill": "Trafuri",
        "learnedAt": 24,
        "skillId": "trafuri"
      }
    ],
    "inheritanceType": "Recovery",
    "location": "Fusion",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "P4G sources disagree on whether this profile has a Shuffle Time acquisition route; no specific dungeon pool is confirmed."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "Megami Tensei Wiki and GameFAQs dungeon tables omit a specific pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Dark"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Ame-no-Uzume",
    "aliases": [
      "Ame no Uzume"
    ],
    "baseStats": {
      "Strength": 9,
      "Magic": 15,
      "Endurance": 12,
      "Agility": 10,
      "Luck": 15
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "weak",
      "Wind": "null",
      "Light": "null",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "recovery",
    "inheritanceEligibleCategories": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "media",
        "skill": "Media"
      },
      {
        "skillId": "magaru",
        "skill": "Magaru"
      },
      {
        "skillId": "hama",
        "skill": "Hama"
      }
    ],
    "skillProgression": [
      {
        "skillId": "media",
        "skill": "Media",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "magaru",
        "skill": "Magaru",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "hama",
        "skill": "Hama",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "invigorate-1",
        "skill": "Invigorate 1",
        "level": 20,
        "learnedAt": 20,
        "starting": false
      },
      {
        "skillId": "re-patra",
        "skill": "Re Patra",
        "level": 21,
        "learnedAt": 21,
        "starting": false
      },
      {
        "skillId": "auto-rakukaja",
        "skill": "Auto-Rakukaja",
        "level": 23,
        "learnedAt": 23,
        "starting": false
      },
      {
        "skillId": "trafuri",
        "skill": "Trafuri",
        "level": 24,
        "learnedAt": 24,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 1,
    "fusionRecipeCount": 1,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 18,
    "minProtagonistLevel": 18,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "source_disagreement",
    "acquisitionMethods": [
      "normal_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/ame-no-uzume/",
    "profileUrl": "https://persona.mtwildwood.net/personas/ame-no-uzume/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [
      {
        "field": "shuffleTimeDungeons",
        "status": "source_disagreement",
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "note": "Megami Tensei Wiki P4G location/profile references show fusion-only or no Shuffle Time pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse. GameFAQs dungeon tables do not identify a specific dungeon. No pool is added pending independent confirmation."
      }
    ],
    "disagreements": [
      {
        "field": "canonicalName",
        "status": "name_variant",
        "note": "Canonical index spelling is Ame-no-Uzume; alternate source spelling(s) retained as aliases."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 18,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "ingredient_access_is_route_dependent_no_persona_specific_story_gate_found",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": "Source disagreement: the Megami Tensei Wiki P4G Persona list and individual profile fields indicate fusion-only or no Shuffle Time pool, while hXcHector's aggregate method table lists Shuffle or Shuffle/Fuse. The consulted GameFAQs dungeon tables do not identify a specific dungeon pool. Keep Shuffle Time unconfirmed; do not invent a dungeon."
  },
  {
    "id": "narcissus",
    "name": "Narcissus",
    "level": 24,
    "arcana": "Aeon",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      13,
      18,
      11,
      16,
      21
    ],
    "aff": {
      "Physical": "weak",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "resist",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Foolish Whisper",
        "learnedAt": "Innate",
        "skillId": "foolish-whisper"
      },
      {
        "skill": "Tentarafoo",
        "learnedAt": "Innate",
        "skillId": "tentarafoo"
      },
      {
        "skill": "Magaru",
        "learnedAt": "Innate",
        "skillId": "magaru"
      },
      {
        "skill": "Old One",
        "learnedAt": 25,
        "skillId": "old-one"
      },
      {
        "skill": "Resist Fire",
        "learnedAt": 26,
        "skillId": "resist-fire"
      },
      {
        "skill": "Anima Freeze",
        "learnedAt": 27,
        "skillId": "anima-freeze"
      },
      {
        "skill": "Ailment Boost",
        "learnedAt": 30,
        "skillId": "ailment-boost"
      }
    ],
    "inheritanceType": "Ailment",
    "location": "Fusion",
    "editorialNote": "Consider this profile for its ailment / control role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance",
          "persona-fusion-simulator-p4g"
        ],
        "status": "provisional_single_source",
        "lastChecked": "2026-11-29",
        "note": "The P4G Fusion Simulator independently corroborates the Ailment inheritance-type label. Exact eligible-category membership remains provisional because the simulator does not expose a category matrix and the main P4G chart omits the Ailment row."
      },
      "acquisition": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "P4G sources disagree on whether this profile has a Shuffle Time acquisition route; no specific dungeon pool is confirmed."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "Megami Tensei Wiki and GameFAQs dungeon tables omit a specific pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark"
      ],
      "sourceStatus": "provisional_single_source",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Narcissus",
    "aliases": [],
    "baseStats": {
      "Strength": 13,
      "Magic": 18,
      "Endurance": 11,
      "Agility": 16,
      "Luck": 21
    },
    "affinities": {
      "Physical": "weak",
      "Fire": "normal",
      "Ice": "resist",
      "Electric": "resist",
      "Wind": "resist",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "ailment",
    "inheritanceEligibleCategories": [
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "provisional_single_source",
    "inheritanceNote": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; the eligible-category set is provisional from the dedicated ibunroku P4G chart. The independent P4G Fusion Simulator also labels this inheritance type Ailment, but does not publish the category matrix, so it does not resolve the remaining category uncertainty.",
    "inheritanceAlternatives": [
      {
        "sourceId": "ibunroku-p4g-inheritance",
        "eligibleCategories": [
          "Ailment",
          "Recovery",
          "Support",
          "Passive"
        ],
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "startingSkills": [
      {
        "skillId": "foolish-whisper",
        "skill": "Foolish Whisper"
      },
      {
        "skillId": "tentarafoo",
        "skill": "Tentarafoo"
      },
      {
        "skillId": "magaru",
        "skill": "Magaru"
      }
    ],
    "skillProgression": [
      {
        "skillId": "foolish-whisper",
        "skill": "Foolish Whisper",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "tentarafoo",
        "skill": "Tentarafoo",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "magaru",
        "skill": "Magaru",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "old-one",
        "skill": "Old One",
        "level": 25,
        "learnedAt": 25,
        "starting": false
      },
      {
        "skillId": "resist-fire",
        "skill": "Resist Fire",
        "level": 26,
        "learnedAt": 26,
        "starting": false
      },
      {
        "skillId": "anima-freeze",
        "skill": "Anima Freeze",
        "level": 27,
        "learnedAt": 27,
        "starting": false
      },
      {
        "skillId": "ailment-boost",
        "skill": "Ailment Boost",
        "level": 30,
        "learnedAt": 30,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 3,
    "fusionRecipeCount": 3,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 24,
    "minProtagonistLevel": 24,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "source_disagreement",
    "acquisitionMethods": [
      "normal_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Ailment / control",
    "editorial": {
      "role": "Ailment / control",
      "recommendation": "Consider this profile for its ailment / control role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/narcissus/",
    "profileUrl": "https://persona.mtwildwood.net/personas/narcissus/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [
      {
        "field": "shuffleTimeDungeons",
        "status": "source_disagreement",
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "note": "Megami Tensei Wiki P4G location/profile references show fusion-only or no Shuffle Time pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse. GameFAQs dungeon tables do not identify a specific dungeon. No pool is added pending independent confirmation."
      }
    ],
    "disagreements": [
      {
        "field": "inheritanceEligibleCategories",
        "status": "provisional_single_source",
        "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
      }
    ],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 24,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "ingredient_access_is_route_dependent_no_persona_specific_story_gate_found",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": "Source disagreement: the Megami Tensei Wiki P4G Persona list and individual profile fields indicate fusion-only or no Shuffle Time pool, while hXcHector's aggregate method table lists Shuffle or Shuffle/Fuse. The consulted GameFAQs dungeon tables do not identify a specific dungeon pool. Keep Shuffle Time unconfirmed; do not invent a dungeon."
  },
  {
    "id": "sati",
    "name": "Sati",
    "level": 31,
    "arcana": "Aeon",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      19,
      27,
      20,
      17,
      17
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Maragi",
        "learnedAt": "Innate",
        "skillId": "maragi"
      },
      {
        "skill": "Agilao",
        "learnedAt": "Innate",
        "skillId": "agilao"
      },
      {
        "skill": "Energy Shower",
        "learnedAt": "Innate",
        "skillId": "energy-shower"
      },
      {
        "skill": "Diarama",
        "learnedAt": 33,
        "skillId": "diarama"
      },
      {
        "skill": "Trafuri",
        "learnedAt": 34,
        "skillId": "trafuri"
      },
      {
        "skill": "Maragion",
        "learnedAt": 36,
        "skillId": "maragion"
      }
    ],
    "inheritanceType": "Fire",
    "location": "Fusion",
    "editorialNote": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "P4G sources disagree on whether this profile has a Shuffle Time acquisition route; no specific dungeon pool is confirmed."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "Megami Tensei Wiki and GameFAQs dungeon tables omit a specific pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Electric",
        "Wind",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Ice"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Sati",
    "aliases": [],
    "baseStats": {
      "Strength": 19,
      "Magic": 27,
      "Endurance": 20,
      "Agility": 17,
      "Luck": 17
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "null",
      "Ice": "weak",
      "Electric": "normal",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "fire",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Electric",
      "Wind",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "maragi",
        "skill": "Maragi"
      },
      {
        "skillId": "agilao",
        "skill": "Agilao"
      },
      {
        "skillId": "energy-shower",
        "skill": "Energy Shower"
      }
    ],
    "skillProgression": [
      {
        "skillId": "maragi",
        "skill": "Maragi",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "agilao",
        "skill": "Agilao",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "energy-shower",
        "skill": "Energy Shower",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "diarama",
        "skill": "Diarama",
        "level": 33,
        "learnedAt": 33,
        "starting": false
      },
      {
        "skillId": "trafuri",
        "skill": "Trafuri",
        "level": 34,
        "learnedAt": 34,
        "starting": false
      },
      {
        "skillId": "maragion",
        "skill": "Maragion",
        "level": 36,
        "learnedAt": 36,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 5,
    "fusionRecipeCount": 5,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 31,
    "minProtagonistLevel": 31,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "source_disagreement",
    "acquisitionMethods": [
      "normal_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Recovery / support",
    "editorial": {
      "role": "Recovery / support",
      "recommendation": "Consider this profile for its recovery / support role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/sati/",
    "profileUrl": "https://persona.mtwildwood.net/personas/sati/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [
      {
        "field": "shuffleTimeDungeons",
        "status": "source_disagreement",
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "note": "Megami Tensei Wiki P4G location/profile references show fusion-only or no Shuffle Time pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse. GameFAQs dungeon tables do not identify a specific dungeon. No pool is added pending independent confirmation."
      }
    ],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 31,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "ingredient_access_is_route_dependent_no_persona_specific_story_gate_found",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": "Source disagreement: the Megami Tensei Wiki P4G Persona list and individual profile fields indicate fusion-only or no Shuffle Time pool, while hXcHector's aggregate method table lists Shuffle or Shuffle/Fuse. The consulted GameFAQs dungeon tables do not identify a specific dungeon pool. Keep Shuffle Time unconfirmed; do not invent a dungeon."
  },
  {
    "id": "raja-naga",
    "name": "Raja Naga",
    "level": 37,
    "arcana": "Aeon",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      25,
      26,
      24,
      22,
      21
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "learnset": [
      {
        "skill": "Fatal End",
        "learnedAt": "Innate",
        "skillId": "fatal-end"
      },
      {
        "skill": "Tentarafoo",
        "learnedAt": "Innate",
        "skillId": "tentarafoo"
      },
      {
        "skill": "Matarukaja",
        "learnedAt": 38,
        "skillId": "matarukaja"
      },
      {
        "skill": "Torrent Shot",
        "learnedAt": 39,
        "skillId": "torrent-shot"
      },
      {
        "skill": "Null Confuse",
        "learnedAt": 40,
        "skillId": "null-confuse"
      },
      {
        "skill": "Mazionga",
        "learnedAt": 42,
        "skillId": "mazionga"
      },
      {
        "skill": "Confuse Boost",
        "learnedAt": 43,
        "skillId": "confuse-boost"
      }
    ],
    "inheritanceType": "Electric",
    "location": "Fusion",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "P4G sources disagree on whether this profile has a Shuffle Time acquisition route; no specific dungeon pool is confirmed."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "Megami Tensei Wiki and GameFAQs dungeon tables omit a specific pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Wind"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Raja Naga",
    "aliases": [],
    "baseStats": {
      "Strength": 25,
      "Magic": 26,
      "Endurance": 24,
      "Agility": 22,
      "Luck": 21
    },
    "affinities": {
      "Physical": "resist",
      "Fire": "weak",
      "Ice": "normal",
      "Electric": "null",
      "Wind": "normal",
      "Light": "normal",
      "Dark": "normal"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "elec",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "fatal-end",
        "skill": "Fatal End"
      },
      {
        "skillId": "tentarafoo",
        "skill": "Tentarafoo"
      }
    ],
    "skillProgression": [
      {
        "skillId": "fatal-end",
        "skill": "Fatal End",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "tentarafoo",
        "skill": "Tentarafoo",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "matarukaja",
        "skill": "Matarukaja",
        "level": 38,
        "learnedAt": 38,
        "starting": false
      },
      {
        "skillId": "torrent-shot",
        "skill": "Torrent Shot",
        "level": 39,
        "learnedAt": 39,
        "starting": false
      },
      {
        "skillId": "null-confuse",
        "skill": "Null Confuse",
        "level": 40,
        "learnedAt": 40,
        "starting": false
      },
      {
        "skillId": "mazionga",
        "skill": "Mazionga",
        "level": 42,
        "learnedAt": 42,
        "starting": false
      },
      {
        "skillId": "confuse-boost",
        "skill": "Confuse Boost",
        "level": 43,
        "learnedAt": 43,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 7,
    "fusionRecipeCount": 7,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 37,
    "minProtagonistLevel": 37,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "source_disagreement",
    "acquisitionMethods": [
      "normal_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/raja-naga/",
    "profileUrl": "https://persona.mtwildwood.net/personas/raja-naga/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [
      {
        "field": "shuffleTimeDungeons",
        "status": "source_disagreement",
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "note": "Megami Tensei Wiki P4G location/profile references show fusion-only or no Shuffle Time pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse. GameFAQs dungeon tables do not identify a specific dungeon. No pool is added pending independent confirmation."
      }
    ],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 37,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "ingredient_access_is_route_dependent_no_persona_specific_story_gate_found",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": "Source disagreement: the Megami Tensei Wiki P4G Persona list and individual profile fields indicate fusion-only or no Shuffle Time pool, while hXcHector's aggregate method table lists Shuffle or Shuffle/Fuse. The consulted GameFAQs dungeon tables do not identify a specific dungeon pool. Keep Shuffle Time unconfirmed; do not invent a dungeon."
  },
  {
    "id": "gurr",
    "name": "Gurr",
    "level": 20,
    "arcana": "Jester",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      16,
      11,
      14,
      15,
      11
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "weak",
      "Dark": "resist"
    },
    "learnset": [
      {
        "skill": "Muzzle Shot",
        "learnedAt": "Innate",
        "skillId": "muzzle-shot"
      },
      {
        "skill": "Auto-Tarukaja",
        "learnedAt": "Innate",
        "skillId": "auto-tarukaja"
      },
      {
        "skill": "Growth 1",
        "learnedAt": 21,
        "skillId": "growth-1"
      },
      {
        "skill": "Swift Strike",
        "learnedAt": 22,
        "skillId": "swift-strike"
      },
      {
        "skill": "Poison Mist",
        "learnedAt": 23,
        "skillId": "poison-mist"
      },
      {
        "skill": "Poison Boost",
        "learnedAt": 25,
        "skillId": "poison-boost"
      },
      {
        "skill": "Resist Physical",
        "learnedAt": 27,
        "skillId": "resist-physical"
      }
    ],
    "inheritanceType": "Physical",
    "location": "Fusion",
    "editorialNote": "Consider this profile for its ailment / control role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "P4G sources disagree on whether this profile has a Shuffle Time acquisition route; no specific dungeon pool is confirmed."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "Megami Tensei Wiki and GameFAQs dungeon tables omit a specific pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Almighty",
        "Light",
        "Dark",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Ailment"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Gurr",
    "aliases": [],
    "baseStats": {
      "Strength": 16,
      "Magic": 11,
      "Endurance": 14,
      "Agility": 15,
      "Luck": 11
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "weak",
      "Dark": "resist"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "phys",
    "inheritanceEligibleCategories": [
      "Physical",
      "Almighty",
      "Light",
      "Dark",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "muzzle-shot",
        "skill": "Muzzle Shot"
      },
      {
        "skillId": "auto-tarukaja",
        "skill": "Auto-Tarukaja"
      }
    ],
    "skillProgression": [
      {
        "skillId": "muzzle-shot",
        "skill": "Muzzle Shot",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "auto-tarukaja",
        "skill": "Auto-Tarukaja",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "growth-1",
        "skill": "Growth 1",
        "level": 21,
        "learnedAt": 21,
        "starting": false
      },
      {
        "skillId": "swift-strike",
        "skill": "Swift Strike",
        "level": 22,
        "learnedAt": 22,
        "starting": false
      },
      {
        "skillId": "poison-mist",
        "skill": "Poison Mist",
        "level": 23,
        "learnedAt": 23,
        "starting": false
      },
      {
        "skillId": "poison-boost",
        "skill": "Poison Boost",
        "level": 25,
        "learnedAt": 25,
        "starting": false
      },
      {
        "skillId": "resist-physical",
        "skill": "Resist Physical",
        "level": 27,
        "learnedAt": 27,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 1,
    "fusionRecipeCount": 1,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 20,
    "minProtagonistLevel": 20,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "source_disagreement",
    "acquisitionMethods": [
      "normal_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Ailment / control",
    "editorial": {
      "role": "Ailment / control",
      "recommendation": "Consider this profile for its ailment / control role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/gurr/",
    "profileUrl": "https://persona.mtwildwood.net/personas/gurr/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [
      {
        "field": "shuffleTimeDungeons",
        "status": "source_disagreement",
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "note": "Megami Tensei Wiki P4G location/profile references show fusion-only or no Shuffle Time pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse. GameFAQs dungeon tables do not identify a specific dungeon. No pool is added pending independent confirmation."
      }
    ],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 20,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "ingredient_access_is_route_dependent_no_persona_specific_story_gate_found",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": "Source disagreement: the Megami Tensei Wiki P4G Persona list and individual profile fields indicate fusion-only or no Shuffle Time pool, while hXcHector's aggregate method table lists Shuffle or Shuffle/Fuse. The consulted GameFAQs dungeon tables do not identify a specific dungeon pool. Keep Shuffle Time unconfirmed; do not invent a dungeon."
  },
  {
    "id": "take-minakata",
    "name": "Take-Minakata",
    "level": 27,
    "arcana": "Jester",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      20,
      20,
      22,
      14,
      12
    ],
    "aff": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "weak"
    },
    "learnset": [
      {
        "skill": "Mazio",
        "learnedAt": "Innate",
        "skillId": "mazio"
      },
      {
        "skill": "Zionga",
        "learnedAt": "Innate",
        "skillId": "zionga"
      },
      {
        "skill": "Survive Light",
        "learnedAt": 29,
        "skillId": "survive-light"
      },
      {
        "skill": "Auto-Rakukaja",
        "learnedAt": 30,
        "skillId": "auto-rakukaja"
      },
      {
        "skill": "Dekaja",
        "learnedAt": 31,
        "skillId": "dekaja"
      },
      {
        "skill": "Dodge Physical",
        "learnedAt": 33,
        "skillId": "dodge-physical"
      }
    ],
    "inheritanceType": "Electric",
    "location": "Fusion",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "P4G sources disagree on whether this profile has a Shuffle Time acquisition route; no specific dungeon pool is confirmed."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "Megami Tensei Wiki and GameFAQs dungeon tables omit a specific pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Almighty",
        "Light",
        "Dark",
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Wind"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Take-Minakata",
    "aliases": [],
    "baseStats": {
      "Strength": 20,
      "Magic": 20,
      "Endurance": 22,
      "Agility": 14,
      "Luck": 12
    },
    "affinities": {
      "Physical": "resist",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "resist",
      "Wind": "normal",
      "Light": "weak",
      "Dark": "weak"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "elec",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Light",
      "Dark",
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mazio",
        "skill": "Mazio"
      },
      {
        "skillId": "zionga",
        "skill": "Zionga"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mazio",
        "skill": "Mazio",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "zionga",
        "skill": "Zionga",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "survive-light",
        "skill": "Survive Light",
        "level": 29,
        "learnedAt": 29,
        "starting": false
      },
      {
        "skillId": "auto-rakukaja",
        "skill": "Auto-Rakukaja",
        "level": 30,
        "learnedAt": 30,
        "starting": false
      },
      {
        "skillId": "dekaja",
        "skill": "Dekaja",
        "level": 31,
        "learnedAt": 31,
        "starting": false
      },
      {
        "skillId": "dodge-physical",
        "skill": "Dodge Physical",
        "level": 33,
        "learnedAt": 33,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 3,
    "fusionRecipeCount": 3,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 27,
    "minProtagonistLevel": 27,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "source_disagreement",
    "acquisitionMethods": [
      "normal_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/take-minakata/",
    "profileUrl": "https://persona.mtwildwood.net/personas/take-minakata/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [
      {
        "field": "shuffleTimeDungeons",
        "status": "source_disagreement",
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "note": "Megami Tensei Wiki P4G location/profile references show fusion-only or no Shuffle Time pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse. GameFAQs dungeon tables do not identify a specific dungeon. No pool is added pending independent confirmation."
      }
    ],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 27,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "ingredient_access_is_route_dependent_no_persona_specific_story_gate_found",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": "Source disagreement: the Megami Tensei Wiki P4G Persona list and individual profile fields indicate fusion-only or no Shuffle Time pool, while hXcHector's aggregate method table lists Shuffle or Shuffle/Fuse. The consulted GameFAQs dungeon tables do not identify a specific dungeon pool. Keep Shuffle Time unconfirmed; do not invent a dungeon."
  },
  {
    "id": "pale-rider",
    "name": "Pale Rider",
    "level": 34,
    "arcana": "Jester",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      25,
      24,
      21,
      24,
      15
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "weak",
      "Dark": "null"
    },
    "learnset": [
      {
        "skill": "Mamudo",
        "learnedAt": "Innate",
        "skillId": "mamudo"
      },
      {
        "skill": "Mind Slice",
        "learnedAt": "Innate",
        "skillId": "mind-slice"
      },
      {
        "skill": "Garula",
        "learnedAt": "Innate",
        "skillId": "garula"
      },
      {
        "skill": "Counterstrike",
        "learnedAt": 35,
        "skillId": "counterstrike"
      },
      {
        "skill": "Mudoon",
        "learnedAt": 37,
        "skillId": "mudoon"
      },
      {
        "skill": "Survive Light",
        "learnedAt": 39,
        "skillId": "survive-light"
      }
    ],
    "inheritanceType": "Dark",
    "location": "Fusion",
    "editorialNote": "Consider this profile for its physical offense role; compare its Strength and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "P4G sources disagree on whether this profile has a Shuffle Time acquisition route; no specific dungeon pool is confirmed."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "Megami Tensei Wiki and GameFAQs dungeon tables omit a specific pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Dark",
        "Ailment",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Light",
        "Recovery"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Pale Rider",
    "aliases": [],
    "baseStats": {
      "Strength": 25,
      "Magic": 24,
      "Endurance": 21,
      "Agility": 24,
      "Luck": 15
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "weak",
      "Dark": "null"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "dark",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Dark",
      "Ailment",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mamudo",
        "skill": "Mamudo"
      },
      {
        "skillId": "mind-slice",
        "skill": "Mind Slice"
      },
      {
        "skillId": "garula",
        "skill": "Garula"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mamudo",
        "skill": "Mamudo",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "mind-slice",
        "skill": "Mind Slice",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "garula",
        "skill": "Garula",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "counterstrike",
        "skill": "Counterstrike",
        "level": 35,
        "learnedAt": 35,
        "starting": false
      },
      {
        "skillId": "mudoon",
        "skill": "Mudoon",
        "level": 37,
        "learnedAt": 37,
        "starting": false
      },
      {
        "skillId": "survive-light",
        "skill": "Survive Light",
        "level": 39,
        "learnedAt": 39,
        "starting": false
      }
    ],
    "naturalSkillCount": 6,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 5,
    "fusionRecipeCount": 5,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 34,
    "minProtagonistLevel": 34,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "source_disagreement",
    "acquisitionMethods": [
      "normal_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Physical offense",
    "editorial": {
      "role": "Physical offense",
      "recommendation": "Consider this profile for its physical offense role; compare its Strength and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/pale-rider/",
    "profileUrl": "https://persona.mtwildwood.net/personas/pale-rider/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [
      {
        "field": "shuffleTimeDungeons",
        "status": "source_disagreement",
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "note": "Megami Tensei Wiki P4G location/profile references show fusion-only or no Shuffle Time pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse. GameFAQs dungeon tables do not identify a specific dungeon. No pool is added pending independent confirmation."
      }
    ],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 34,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "ingredient_access_is_route_dependent_no_persona_specific_story_gate_found",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": "Source disagreement: the Megami Tensei Wiki P4G Persona list and individual profile fields indicate fusion-only or no Shuffle Time pool, while hXcHector's aggregate method table lists Shuffle or Shuffle/Fuse. The consulted GameFAQs dungeon tables do not identify a specific dungeon pool. Keep Shuffle Time unconfirmed; do not invent a dungeon."
  },
  {
    "id": "loa",
    "name": "Loa",
    "level": 40,
    "arcana": "Jester",
    "normalFusionEligible": true,
    "specialFusionOnly": false,
    "stats": [
      25,
      30,
      28,
      23,
      21
    ],
    "aff": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "weak",
      "Dark": "resist"
    },
    "learnset": [
      {
        "skill": "Mudoon",
        "learnedAt": "Innate",
        "skillId": "mudoon"
      },
      {
        "skill": "Life Drain",
        "learnedAt": "Innate",
        "skillId": "life-drain"
      },
      {
        "skill": "Matarunda",
        "learnedAt": "Innate",
        "skillId": "matarunda"
      },
      {
        "skill": "Survive Light",
        "learnedAt": 42,
        "skillId": "survive-light"
      },
      {
        "skill": "Ziodyne",
        "learnedAt": 43,
        "skillId": "ziodyne"
      },
      {
        "skill": "Mudo Boost",
        "learnedAt": 45,
        "skillId": "mudo-boost"
      },
      {
        "skill": "Tetraja",
        "learnedAt": 46,
        "skillId": "tetraja"
      }
    ],
    "inheritanceType": "Dark",
    "location": "Fusion",
    "editorialNote": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
    "tier": "future",
    "provenance": {
      "identity": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "baseLevelArcana": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "arcanafuse-p4g-persona-index"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "statsAffinities": {
        "sourceIds": [
          "arcanafuse-p4g-persona-index",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "naturalSkills": {
        "sourceIds": [
          "mtwildwood-p4g-persona-profiles",
          "megaten-fusion-tool-p4g-skill-data"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29"
      },
      "skillMechanics": {
        "sourceIds": [
          "megaten-fusion-tool-p4g-skill-data",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29"
      },
      "inheritance": {
        "sourceIds": [
          "megatenwiki-p4g-inheritance",
          "ibunroku-p4g-inheritance"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart."
      },
      "acquisition": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "P4G sources disagree on whether this profile has a Shuffle Time acquisition route; no specific dungeon pool is confirmed."
      },
      "fusion": {
        "sourceIds": [
          "arcanafuse-p4g-fusion-chart",
          "arcanafuse-p4g-fusion-calculator",
          "mtwildwood-p4g-fusion-calculator"
        ],
        "status": "formula_validated",
        "lastChecked": "2026-11-29"
      },
      "availability": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "status": "source_disagreement",
        "lastChecked": "2026-11-29",
        "note": "Megami Tensei Wiki and GameFAQs dungeon tables omit a specific pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse."
      },
      "socialLinkRequirement": {
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide"
        ],
        "status": "cross_checked",
        "lastChecked": "2026-11-29",
        "note": "No max-Social-Link-only result occurs in the base-level 1–40 profile set."
      },
      "storyPrerequisites": {
        "sourceIds": [
          "megatenwiki-p4g-persona-list",
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-dungeons"
        ],
        "status": "source_reviewed",
        "lastChecked": "2026-11-29",
        "note": "No individual story prerequisite was identified for the Persona result; dungeon access and story progress remain route conditions."
      },
      "unlockConditions": {
        "sourceIds": [
          "hxc-p4g-persona-guide",
          "gamefaqs-p4g-special-fusion",
          "rpgsite-p4g-special-fusion",
          "mtwildwood-p4g-persona-profiles"
        ],
        "status": "none_identified",
        "lastChecked": "2026-11-29",
        "note": "No additional individual unlock condition identified for this acquisition method."
      }
    },
    "inheritanceMatrix": {
      "nonzeroCategories": [
        "Physical",
        "Fire",
        "Ice",
        "Electric",
        "Wind",
        "Almighty",
        "Dark",
        "Ailment",
        "Support",
        "Passive"
      ],
      "zeroWeightCategories": [
        "Light",
        "Recovery"
      ],
      "sourceStatus": "cross_checked",
      "sourceIds": [
        "megatenwiki-p4g-inheritance",
        "ibunroku-p4g-inheritance"
      ]
    },
    "canonicalName": "Loa",
    "aliases": [],
    "baseStats": {
      "Strength": 25,
      "Magic": 30,
      "Endurance": 28,
      "Agility": 23,
      "Luck": 21
    },
    "affinities": {
      "Physical": "normal",
      "Fire": "normal",
      "Ice": "normal",
      "Electric": "normal",
      "Wind": "resist",
      "Light": "weak",
      "Dark": "resist"
    },
    "almightyAffinity": "normal",
    "inheritanceTypeCode": "dark",
    "inheritanceEligibleCategories": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Dark",
      "Ailment",
      "Support",
      "Passive"
    ],
    "inheritanceStatus": "cross_checked",
    "inheritanceNote": "P4G manual-inheritance category compatibility from the Megami Tensei Wiki P4G chart.",
    "inheritanceAlternatives": [],
    "startingSkills": [
      {
        "skillId": "mudoon",
        "skill": "Mudoon"
      },
      {
        "skillId": "life-drain",
        "skill": "Life Drain"
      },
      {
        "skillId": "matarunda",
        "skill": "Matarunda"
      }
    ],
    "skillProgression": [
      {
        "skillId": "mudoon",
        "skill": "Mudoon",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "life-drain",
        "skill": "Life Drain",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "matarunda",
        "skill": "Matarunda",
        "level": null,
        "learnedAt": "Innate",
        "starting": true
      },
      {
        "skillId": "survive-light",
        "skill": "Survive Light",
        "level": 42,
        "learnedAt": 42,
        "starting": false
      },
      {
        "skillId": "ziodyne",
        "skill": "Ziodyne",
        "level": 43,
        "learnedAt": 43,
        "starting": false
      },
      {
        "skillId": "mudo-boost",
        "skill": "Mudo Boost",
        "level": 45,
        "learnedAt": 45,
        "starting": false
      },
      {
        "skillId": "tetraja",
        "skill": "Tetraja",
        "level": 46,
        "learnedAt": 46,
        "starting": false
      }
    ],
    "naturalSkillCount": 7,
    "skillDefinitionsComplete": true,
    "normalFusionMode": "same_arcana_only",
    "normalFusionRecipeCount": 7,
    "fusionRecipeCount": 7,
    "specialIngredients": [],
    "specialFusionRecipe": null,
    "protagonistLevelGate": 40,
    "minProtagonistLevel": 40,
    "shuffleTimeDungeons": [],
    "earliestShuffleDungeon": null,
    "shuffleTimeStatus": "source_disagreement",
    "acquisitionMethods": [
      "normal_fusion"
    ],
    "socialLinkRequirement": null,
    "storyPrerequisites": [],
    "unlockConditions": [],
    "storyGateNote": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included.",
    "spoilerTier": "future",
    "displayEligibility": "identity_confirmed_or_explicit_reveal; unconfirmed names remain masked",
    "role": "Setup / utility",
    "editorial": {
      "role": "Setup / utility",
      "recommendation": "Consider this profile for its setup / utility role; compare its Magic and defensive affinities against the skills you need.",
      "basis": "Editorial guidance derived from base stats and natural skill categories; not an official ranking or game mechanic."
    },
    "skillUrl": "https://persona.mtwildwood.net/personas/loa/",
    "profileUrl": "https://persona.mtwildwood.net/personas/loa/",
    "sources": [
      "mtwildwood-p4g-persona-index",
      "arcanafuse-p4g-persona-index",
      "mtwildwood-p4g-persona-profiles",
      "megaten-fusion-tool-p4g-skill-data",
      "megatenwiki-p4g-inheritance",
      "gamefaqs-p4g-dungeons",
      "arcanafuse-p4g-fusion-chart"
    ],
    "sourceConflicts": [
      {
        "field": "shuffleTimeDungeons",
        "status": "source_disagreement",
        "sourceIds": [
          "mtwildwood-p4g-persona-index",
          "megatenwiki-p4g-persona-list",
          "gamefaqs-p4g-dungeons",
          "hxc-p4g-persona-guide"
        ],
        "note": "Megami Tensei Wiki P4G location/profile references show fusion-only or no Shuffle Time pool; hXcHector's aggregate table lists Shuffle or Shuffle/Fuse. GameFAQs dungeon tables do not identify a specific dungeon. No pool is added pending independent confirmation."
      }
    ],
    "disagreements": [],
    "lastChecked": "2026-11-29",
    "acquisition": {
      "methods": [
        "Normal fusion"
      ],
      "shuffleTimeLocations": [],
      "fusionMinimumProtagonistLevel": 40,
      "status": "not_listed_in_consulted_dungeon_tables",
      "notes": "Same-Arcana-only two-Persona results in the 1–40 band; initial ingredient access may be story/Arcana dependent. Triangle Spread is not included."
    },
    "socialLinkRequirementStatus": "no_persona_specific_social_link_gate_found_in_consulted_sources",
    "socialLinkRequirementNote": "Cross-checked: no base-level 1–40 profile is a max-Social-Link fusion reward. The strongest Persona unlocked by maxing an Arcana sits above this level band.",
    "storyPrerequisitesStatus": "ingredient_access_is_route_dependent_no_persona_specific_story_gate_found",
    "storyPrerequisitesNote": "Same-Arcana-only normal fusion applies; ingredient access may depend on the available Arcana and story route. Triangle Spread is not included.",
    "unlockConditionsStatus": "none_identified",
    "unlockConditionsNote": "No additional individual unlock condition identified beyond the documented acquisition method and protagonist level gate.",
    "shuffleTimeNote": "Source disagreement: the Megami Tensei Wiki P4G Persona list and individual profile fields indicate fusion-only or no Shuffle Time pool, while hXcHector's aggregate method table lists Shuffle or Shuffle/Fuse. The consulted GameFAQs dungeon tables do not identify a specific dungeon pool. Keep Shuffle Time unconfirmed; do not invent a dungeon."
  }
];
