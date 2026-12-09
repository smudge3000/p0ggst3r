// P4G skill definitions used by natural skill progressions in Persona base levels 1–40.
const personaSkillCatalog = [
  {
    "id": "agi",
    "name": "Agi",
    "category": "Fire",
    "element": "fir",
    "target": "1 foe",
    "cost": {
      "raw": 1004,
      "value": 4,
      "unit": "SP",
      "display": "4 SP"
    },
    "effect": {
      "description": null,
      "summary": "40 base power; 1 hit; 98% accuracy",
      "basePower": 40,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 98,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "1",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "agidyne",
    "name": "Agidyne",
    "category": "Fire",
    "element": "fir",
    "target": "1 foe",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": null,
      "summary": "160 base power; 1 hit; 98% accuracy",
      "basePower": 160,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 98,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 5.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "3",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "agilao",
    "name": "Agilao",
    "category": "Fire",
    "element": "fir",
    "target": "1 foe",
    "cost": {
      "raw": 1008,
      "value": 8,
      "unit": "SP",
      "display": "8 SP"
    },
    "effect": {
      "description": null,
      "summary": "100 base power; 1 hit; 98% accuracy",
      "basePower": 100,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 98,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "2",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "ailment-boost",
    "name": "Ailment Boost",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "ailment affliction rate x1.25",
      "summary": "ailment affliction rate x1.25",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1125,
      "condition": "FMTAilmentBoost",
      "statusEffect": "ailment"
    },
    "rank": 6,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "574",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "alertness",
    "name": "Alertness",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Lowers chances of being ambushed",
      "summary": "Lowers chances of being ambushed",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "Lowers chances of being ambushed",
      "statusEffect": "-"
    },
    "rank": 2,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "549",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "anima-freeze",
    "name": "Anima Freeze",
    "category": "Ailment",
    "element": "ail",
    "target": "All foes",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": "50% Exhaustion",
      "summary": "1 hit; 100% accuracy; 50% Exhaustion",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 50,
      "condition": "FMTExact",
      "statusEffect": "Exhaustion"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "93",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "apt-pupil",
    "name": "Apt Pupil",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "crit rate x2",
      "summary": "crit rate x2",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1200,
      "condition": "FMTTimes",
      "statusEffect": "crit rate"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "551",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "arm-chopper",
    "name": "Arm Chopper",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 9,
      "value": 9,
      "unit": "% HP",
      "display": "9% HP"
    },
    "effect": {
      "description": "35% Fear",
      "summary": "45 base power; 2 hits; 90% accuracy; 35% Fear",
      "basePower": 45,
      "hits": {
        "min": 2,
        "max": 2
      },
      "accuracy": 90,
      "criticalRate": null,
      "modifier": 35,
      "condition": "FMTExact",
      "statusEffect": "Fear"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "161",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "assault-dive",
    "name": "Assault Dive",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 10,
      "value": 10,
      "unit": "% HP",
      "display": "10% HP"
    },
    "effect": {
      "description": null,
      "summary": "100 base power; 1 hit; 90% accuracy; 20% critical",
      "basePower": 100,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 90,
      "criticalRate": 20,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "122",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "atom-smasher",
    "name": "Atom Smasher",
    "category": "Physical",
    "element": "phy",
    "target": "All foes",
    "cost": {
      "raw": 16,
      "value": 16,
      "unit": "% HP",
      "display": "16% HP"
    },
    "effect": {
      "description": "25% Fear",
      "summary": "50 base power; 1–2 hits; 90% accuracy; 25% Fear",
      "basePower": 50,
      "hits": {
        "min": 1,
        "max": 2
      },
      "accuracy": 90,
      "criticalRate": null,
      "modifier": 25,
      "condition": "FMTExact",
      "statusEffect": "Fear"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "162",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "auto-maraku",
    "name": "Auto-Maraku",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "begins battle with Marakukaja",
      "summary": "begins battle with Marakukaja",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTAutoSkill",
      "statusEffect": "Marakukaja"
    },
    "rank": 6,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "563",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "auto-rakukaja",
    "name": "Auto-Rakukaja",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "begins battle with Rakukaja",
      "summary": "begins battle with Rakukaja",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTAutoSkill",
      "statusEffect": "Rakukaja"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "547",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "auto-sukukaja",
    "name": "Auto-Sukukaja",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "begins battle with Sukukaja",
      "summary": "begins battle with Sukukaja",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTAutoSkill",
      "statusEffect": "Sukukaja"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "548",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "auto-tarukaja",
    "name": "Auto-Tarukaja",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "begins battle with Tarukaja",
      "summary": "begins battle with Tarukaja",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTAutoSkill",
      "statusEffect": "Tarukaja"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "546",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "balzac",
    "name": "Balzac",
    "category": "Ailment",
    "element": "ail",
    "target": "1 foe",
    "cost": {
      "raw": 1005,
      "value": 5,
      "unit": "SP",
      "display": "5 SP"
    },
    "effect": {
      "description": "70% Rage",
      "summary": "1 hit; 100% accuracy; 70% Rage",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 70,
      "condition": "FMTExact",
      "statusEffect": "Rage"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "88",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "bash",
    "name": "Bash",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 6,
      "value": 6,
      "unit": "% HP",
      "display": "6% HP"
    },
    "effect": {
      "description": null,
      "summary": "60 base power; 1 hit; 90% accuracy; 20% critical",
      "basePower": 60,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 90,
      "criticalRate": 20,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "120",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "black-spot",
    "name": "Black Spot",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 16,
      "value": 16,
      "unit": "% HP",
      "display": "16% HP"
    },
    "effect": {
      "description": null,
      "summary": "130 base power; 1 hit; 85% accuracy; 35% critical",
      "basePower": 130,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 85,
      "criticalRate": 35,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "168",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "blue-wall",
    "name": "Blue Wall",
    "category": "Support",
    "element": "sup",
    "target": "1 ally",
    "cost": {
      "raw": 1018,
      "value": 18,
      "unit": "SP",
      "display": "18 SP"
    },
    "effect": {
      "description": "adds Elec resistance for 3 turns",
      "summary": "1 hit; 100% accuracy; adds Elec resistance for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTElemWall",
      "statusEffect": "Elec"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "242",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "brain-shake",
    "name": "Brain Shake",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 12,
      "value": 12,
      "unit": "% HP",
      "display": "12% HP"
    },
    "effect": {
      "description": "35% Exhaustion",
      "summary": "50 base power; 1–3 hits; 90% accuracy; 35% Exhaustion",
      "basePower": 50,
      "hits": {
        "min": 1,
        "max": 3
      },
      "accuracy": 90,
      "criticalRate": null,
      "modifier": 35,
      "condition": "FMTExact",
      "statusEffect": "Exhaustion"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "165",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "bufu",
    "name": "Bufu",
    "category": "Ice",
    "element": "ice",
    "target": "1 foe",
    "cost": {
      "raw": 1004,
      "value": 4,
      "unit": "SP",
      "display": "4 SP"
    },
    "effect": {
      "description": null,
      "summary": "40 base power; 1 hit; 98% accuracy",
      "basePower": 40,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 98,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "26",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "bufula",
    "name": "Bufula",
    "category": "Ice",
    "element": "ice",
    "target": "1 foe",
    "cost": {
      "raw": 1008,
      "value": 8,
      "unit": "SP",
      "display": "8 SP"
    },
    "effect": {
      "description": null,
      "summary": "100 base power; 1 hit; 98% accuracy",
      "basePower": 100,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 98,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "27",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "cell-breaker",
    "name": "Cell Breaker",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 10,
      "value": 10,
      "unit": "% HP",
      "display": "10% HP"
    },
    "effect": {
      "description": "35% Enervation",
      "summary": "80 base power; 1 hit; 90% accuracy; 35% Enervation",
      "basePower": 80,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 90,
      "criticalRate": null,
      "modifier": 35,
      "condition": "FMTExact",
      "statusEffect": "Enervation"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "163",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "cleave",
    "name": "Cleave",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 5,
      "value": 5,
      "unit": "% HP",
      "display": "5% HP"
    },
    "effect": {
      "description": null,
      "summary": "65 base power; 1 hit; 90% accuracy; 20% critical",
      "basePower": 65,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 90,
      "criticalRate": 20,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "121",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "confuse-boost",
    "name": "Confuse Boost",
    "sourceNameVariants": ["Panic Boost"],
    "terminologyStatus": "source_disagreement",
    "terminologyNote": "ArcanaFuse uses Panic Boost; other P4G references use Confuse Boost for the same learned level and effect. Retain Confuse Boost as the canonical P4G English label and preserve Panic Boost as a source variant.",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Confusion affliction rate x1.25",
      "summary": "Confusion affliction rate x1.25",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1125,
      "condition": "FMTAilmentBoost",
      "statusEffect": "Confusion"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "566",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "arcanafuse-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "cool-breeze",
    "name": "Cool Breeze",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "8% max HP + SP restore after battle",
      "summary": "8% max HP + SP restore after battle",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 8,
      "condition": "FMTLifeAidN",
      "statusEffect": "HP + SP restore"
    },
    "rank": 5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "579",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "counter",
    "name": "Counter",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "10% chance to repel phys dmg taken",
      "summary": "10% chance to repel phys dmg taken",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 10,
      "condition": "FMTPersonaCounterN",
      "statusEffect": "phys"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "534",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "counterstrike",
    "name": "Counterstrike",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "15% chance to repel phys dmg taken",
      "summary": "15% chance to repel phys dmg taken",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 15,
      "condition": "FMTPersonaCounterN",
      "statusEffect": "phys"
    },
    "rank": 4.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "535",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "crazy-chain",
    "name": "Crazy Chain",
    "category": "Physical",
    "element": "phy",
    "target": "All foes",
    "cost": {
      "raw": 14,
      "value": 14,
      "unit": "% HP",
      "display": "14% HP"
    },
    "effect": {
      "description": "25% Rage",
      "summary": "90 base power; 1 hit; 80% accuracy; 25% Rage",
      "basePower": 90,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 80,
      "criticalRate": null,
      "modifier": 25,
      "condition": "FMTExact",
      "statusEffect": "Rage"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "158",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "cruel-attack",
    "name": "Cruel Attack",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 14,
      "value": 14,
      "unit": "% HP",
      "display": "14% HP"
    },
    "effect": {
      "description": "dmg dealt x1.5 on Downed foes",
      "summary": "120 base power; 1 hit; 90% accuracy; dmg dealt x1.5 on Downed foes",
      "basePower": 120,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 90,
      "criticalRate": null,
      "modifier": 1150,
      "condition": "dmg dealt x$1 $2",
      "statusEffect": "on Downed foes"
    },
    "rank": 4.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "174",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "dekaja",
    "name": "Dekaja",
    "category": "Support",
    "element": "sup",
    "target": "All foes",
    "cost": {
      "raw": 1010,
      "value": 10,
      "unit": "SP",
      "display": "10 SP"
    },
    "effect": {
      "description": "removes -kaja effects",
      "summary": "1 hit; 100% accuracy; removes -kaja effects",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTCureAilment",
      "statusEffect": "-kaja effects"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "224",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "dekunda",
    "name": "Dekunda",
    "category": "Support",
    "element": "sup",
    "target": "All allies",
    "cost": {
      "raw": 1010,
      "value": 10,
      "unit": "SP",
      "display": "10 SP"
    },
    "effect": {
      "description": "removes -kunda effects",
      "summary": "1 hit; 100% accuracy; removes -kunda effects",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTCureAilment",
      "statusEffect": "-kunda effects"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "217",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "dia",
    "name": "Dia",
    "category": "Recovery",
    "element": "rec",
    "target": "1 ally",
    "cost": {
      "raw": 1003,
      "value": 3,
      "unit": "SP",
      "display": "3 SP"
    },
    "effect": {
      "description": "HP restore",
      "summary": "50 base power; 1 hit; 100% accuracy; HP restore",
      "basePower": 50,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTBase",
      "statusEffect": "HP restore"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "192",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "diarahan",
    "name": "Diarahan",
    "category": "Recovery",
    "element": "rec",
    "target": "1 ally",
    "cost": {
      "raw": 1018,
      "value": 18,
      "unit": "SP",
      "display": "18 SP"
    },
    "effect": {
      "description": "100% HP restore",
      "summary": "1 hit; 100% accuracy; 100% HP restore",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 100,
      "condition": "FMTExact",
      "statusEffect": "HP restore"
    },
    "rank": 5.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "194",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "diarama",
    "name": "Diarama",
    "category": "Recovery",
    "element": "rec",
    "target": "1 ally",
    "cost": {
      "raw": 1006,
      "value": 6,
      "unit": "SP",
      "display": "6 SP"
    },
    "effect": {
      "description": "HP restore",
      "summary": "160 base power; 1 hit; 100% accuracy; HP restore",
      "basePower": 160,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTBase",
      "statusEffect": "HP restore"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "193",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "divine-grace",
    "name": "Divine Grace",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "HP restore skill pwr x1.5",
      "summary": "HP restore skill pwr x1.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1150,
      "condition": "FMTHealBoost",
      "statusEffect": "HP restore"
    },
    "rank": 6,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "558",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "dodge-elec",
    "name": "Dodge Elec",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Elec evasion x1.15",
      "summary": "Elec evasion x1.15",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1115,
      "condition": "FMTDodgeElem",
      "statusEffect": "Elec"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "516",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "dodge-fire",
    "name": "Dodge Fire",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Fire evasion x1.15",
      "summary": "Fire evasion x1.15",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1115,
      "condition": "FMTDodgeElem",
      "statusEffect": "Fire"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "510",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "dodge-ice",
    "name": "Dodge Ice",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Ice evasion x1.15",
      "summary": "Ice evasion x1.15",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1115,
      "condition": "FMTDodgeElem",
      "statusEffect": "Ice"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "512",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "dodge-physical",
    "name": "Dodge Physical",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Phys evasion x1.15",
      "summary": "Phys evasion x1.15",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1115,
      "condition": "FMTDodgeElem",
      "statusEffect": "Phys"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "508",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "dodge-wind",
    "name": "Dodge Wind",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Wind evasion x1.15",
      "summary": "Wind evasion x1.15",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1115,
      "condition": "FMTDodgeElem",
      "statusEffect": "Wind"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "514",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "double-fangs",
    "name": "Double Fangs",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 8,
      "value": 8,
      "unit": "% HP",
      "display": "8% HP"
    },
    "effect": {
      "description": null,
      "summary": "40 base power; 2 hits; 90% accuracy; 15% critical",
      "basePower": 40,
      "hits": {
        "min": 2,
        "max": 2
      },
      "accuracy": 90,
      "criticalRate": 15,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "124",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "elec-boost",
    "name": "Elec Boost",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Elec dmg dealt x1.25",
      "summary": "Elec dmg dealt x1.25",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1125,
      "condition": "FMTElemBoost",
      "statusEffect": "Elec"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "523",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "elec-break",
    "name": "Elec Break",
    "category": "Support",
    "element": "sup",
    "target": "1 foe",
    "cost": {
      "raw": 1015,
      "value": 15,
      "unit": "SP",
      "display": "15 SP"
    },
    "effect": {
      "description": "removes Elec resistance for 3 turns",
      "summary": "1 hit; 100% accuracy; removes Elec resistance for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTElemBreak",
      "statusEffect": "Elec"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "239",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "endure",
    "name": "Endure",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "survive with 1 HP after a mortal blow once per battle",
      "summary": "survive with 1 HP after a mortal blow once per battle",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1,
      "condition": "FMTEndure",
      "statusEffect": "survive"
    },
    "rank": 5.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "559",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "energy-shower",
    "name": "Energy Shower",
    "category": "Recovery",
    "element": "rec",
    "target": "All allies",
    "cost": {
      "raw": 1018,
      "value": 18,
      "unit": "SP",
      "display": "18 SP"
    },
    "effect": {
      "description": "removes Exhaustion, Enervation",
      "summary": "1 hit; 100% accuracy; removes Exhaustion, Enervation",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTCureAilment",
      "statusEffect": "Exhaustion, Enervation"
    },
    "rank": 2,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "207",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "enervate-boost",
    "name": "Enervate Boost",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Enervation affliction rate x1.25",
      "summary": "Enervation affliction rate x1.25",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1125,
      "condition": "FMTAilmentBoost",
      "statusEffect": "Enervation"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "573",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "enervation",
    "name": "Enervation",
    "category": "Ailment",
    "element": "ail",
    "target": "1 foe",
    "cost": {
      "raw": 1005,
      "value": 5,
      "unit": "SP",
      "display": "5 SP"
    },
    "effect": {
      "description": "70% Enervation",
      "summary": "1 hit; 100% accuracy; 70% Enervation",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 70,
      "condition": "FMTExact",
      "statusEffect": "Enervation"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "94",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "evade-elec",
    "name": "Evade Elec",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Elec evasion x1.4",
      "summary": "Elec evasion x1.4",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1140,
      "condition": "FMTDodgeElem",
      "statusEffect": "Elec"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "517",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "evade-fire",
    "name": "Evade Fire",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Fire evasion x1.4",
      "summary": "Fire evasion x1.4",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1140,
      "condition": "FMTDodgeElem",
      "statusEffect": "Fire"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "511",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "evade-ice",
    "name": "Evade Ice",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Ice evasion x1.4",
      "summary": "Ice evasion x1.4",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1140,
      "condition": "FMTDodgeElem",
      "statusEffect": "Ice"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "513",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "evade-wind",
    "name": "Evade Wind",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Wind evasion x1.4",
      "summary": "Wind evasion x1.4",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1140,
      "condition": "FMTDodgeElem",
      "statusEffect": "Wind"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "515",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "evil-smile",
    "name": "Evil Smile",
    "category": "Ailment",
    "element": "ail",
    "target": "All foes",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": "40% Fear",
      "summary": "1 hit; 100% accuracy; 40% Fear",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 40,
      "condition": "FMTExact",
      "statusEffect": "Fear"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "86",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "evil-touch",
    "name": "Evil Touch",
    "category": "Ailment",
    "element": "ail",
    "target": "1 foe",
    "cost": {
      "raw": 1005,
      "value": 5,
      "unit": "SP",
      "display": "5 SP"
    },
    "effect": {
      "description": "70% Fear",
      "summary": "1 hit; 100% accuracy; 70% Fear",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 70,
      "condition": "FMTExact",
      "statusEffect": "Fear"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "85",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "exhaust-boost",
    "name": "Exhaust Boost",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Exhaustion affliction rate x1.25",
      "summary": "Exhaustion affliction rate x1.25",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1125,
      "condition": "FMTAilmentBoost",
      "statusEffect": "Exhaustion"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "568",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "fatal-end",
    "name": "Fatal End",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 14,
      "value": 14,
      "unit": "% HP",
      "display": "14% HP"
    },
    "effect": {
      "description": null,
      "summary": "125 base power; 1 hit; 90% accuracy; 20% critical",
      "basePower": 125,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 90,
      "criticalRate": 20,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 4.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "128",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "fear-boost",
    "name": "Fear Boost",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Fear affliction rate x1.25",
      "summary": "Fear affliction rate x1.25",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1125,
      "condition": "FMTAilmentBoost",
      "statusEffect": "Fear"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "570",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "fire-amp",
    "name": "Fire Amp",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Fire dmg dealt x1.5",
      "summary": "Fire dmg dealt x1.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1150,
      "condition": "FMTElemBoost",
      "statusEffect": "Fire"
    },
    "rank": 5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "520",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "fire-boost",
    "name": "Fire Boost",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Fire dmg dealt x1.25",
      "summary": "Fire dmg dealt x1.25",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1125,
      "condition": "FMTElemBoost",
      "statusEffect": "Fire"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "519",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "fire-break",
    "name": "Fire Break",
    "category": "Support",
    "element": "sup",
    "target": "1 foe",
    "cost": {
      "raw": 1015,
      "value": 15,
      "unit": "SP",
      "display": "15 SP"
    },
    "effect": {
      "description": "removes Fire resistance for 3 turns",
      "summary": "1 hit; 100% accuracy; removes Fire resistance for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTElemBreak",
      "statusEffect": "Fire"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "236",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "foolish-whisper",
    "name": "Foolish Whisper",
    "category": "Ailment",
    "element": "ail",
    "target": "All foes",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": "40% Silence",
      "summary": "1 hit; 100% accuracy; 40% Silence",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 40,
      "condition": "FMTExact",
      "statusEffect": "Silence"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "98",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "foul-breath",
    "name": "Foul Breath",
    "category": "Almighty",
    "element": "alm",
    "target": "1 foe",
    "cost": {
      "raw": 1008,
      "value": 8,
      "unit": "SP",
      "display": "8 SP"
    },
    "effect": {
      "description": "raises ailment susceptibility for 3 turns",
      "summary": "1 hit; 100% accuracy; raises ailment susceptibility for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 50,
      "condition": "FMTFoulBreathN",
      "statusEffect": "ailment"
    },
    "rank": 2,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "99",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "gale-slash",
    "name": "Gale Slash",
    "category": "Physical",
    "element": "phy",
    "target": "All foes",
    "cost": {
      "raw": 12,
      "value": 12,
      "unit": "% HP",
      "display": "12% HP"
    },
    "effect": {
      "description": null,
      "summary": "80 base power; 1 hit; 85% accuracy",
      "basePower": 80,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 85,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "145",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "garu",
    "name": "Garu",
    "category": "Wind",
    "element": "win",
    "target": "1 foe",
    "cost": {
      "raw": 1004,
      "value": 4,
      "unit": "SP",
      "display": "4 SP"
    },
    "effect": {
      "description": null,
      "summary": "40 base power; 1 hit; 98% accuracy",
      "basePower": 40,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 98,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "14",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "garula",
    "name": "Garula",
    "category": "Wind",
    "element": "win",
    "target": "1 foe",
    "cost": {
      "raw": 1008,
      "value": 8,
      "unit": "SP",
      "display": "8 SP"
    },
    "effect": {
      "description": null,
      "summary": "100 base power; 1 hit; 98% accuracy",
      "basePower": 100,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 98,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "15",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "ghastly-wail",
    "name": "Ghastly Wail",
    "category": "Dark",
    "element": "dar",
    "target": "All foes",
    "cost": {
      "raw": 1028,
      "value": 28,
      "unit": "SP",
      "display": "28 SP"
    },
    "effect": {
      "description": "100% instakill when Fear",
      "summary": "1 hit; 100% accuracy; 100% instakill when Fear",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 100,
      "condition": "FMTInstakillWhen",
      "statusEffect": "Fear"
    },
    "rank": 6,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "87",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "green-wall",
    "name": "Green Wall",
    "category": "Support",
    "element": "sup",
    "target": "1 ally",
    "cost": {
      "raw": 1018,
      "value": 18,
      "unit": "SP",
      "display": "18 SP"
    },
    "effect": {
      "description": "adds Wind resistance for 3 turns",
      "summary": "1 hit; 100% accuracy; adds Wind resistance for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTElemWall",
      "statusEffect": "Wind"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "243",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "growth-1",
    "name": "Growth 1",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "25% exp gained when not active",
      "summary": "25% exp gained when not active",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 25,
      "condition": "FMTGrowthN",
      "statusEffect": "exp"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "543",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "growth-2",
    "name": "Growth 2",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "50% exp gained when not active",
      "summary": "50% exp gained when not active",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 50,
      "condition": "FMTGrowthN",
      "statusEffect": "exp"
    },
    "rank": 4.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "544",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "hama",
    "name": "Hama",
    "category": "Light",
    "element": "lig",
    "target": "1 foe",
    "cost": {
      "raw": 1008,
      "value": 8,
      "unit": "SP",
      "display": "8 SP"
    },
    "effect": {
      "description": "25% instakill",
      "summary": "1 hit; 100% accuracy; 25% instakill",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 25,
      "condition": "FMTExact",
      "statusEffect": "instakill"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "61",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "hama-boost",
    "name": "Hama Boost",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Light instakill affliction rate x1.25",
      "summary": "Light instakill affliction rate x1.25",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1125,
      "condition": "FMTAilmentBoost",
      "statusEffect": "Light instakill"
    },
    "rank": 5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "575",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "hamaon",
    "name": "Hamaon",
    "category": "Light",
    "element": "lig",
    "target": "1 foe",
    "cost": {
      "raw": 1015,
      "value": 15,
      "unit": "SP",
      "display": "15 SP"
    },
    "effect": {
      "description": "60% instakill",
      "summary": "1 hit; 100% accuracy; 60% instakill",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 60,
      "condition": "FMTExact",
      "statusEffect": "instakill"
    },
    "rank": 5.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "62",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "herculean-strike",
    "name": "Herculean Strike",
    "category": "Physical",
    "element": "phy",
    "target": "All foes",
    "cost": {
      "raw": 16,
      "value": 16,
      "unit": "% HP",
      "display": "16% HP"
    },
    "effect": {
      "description": null,
      "summary": "90 base power; 1 hit; 80% accuracy",
      "basePower": 90,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 80,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 4.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "147",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "hysterical-slap",
    "name": "Hysterical Slap",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 9,
      "value": 9,
      "unit": "% HP",
      "display": "9% HP"
    },
    "effect": {
      "description": "35% Rage",
      "summary": "50 base power; 2 hits; 90% accuracy; 35% Rage",
      "basePower": 50,
      "hits": {
        "min": 2,
        "max": 2
      },
      "accuracy": 90,
      "criticalRate": null,
      "modifier": 35,
      "condition": "FMTExact",
      "statusEffect": "Rage"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "157",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "ice-boost",
    "name": "Ice Boost",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Ice dmg dealt x1.25",
      "summary": "Ice dmg dealt x1.25",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1125,
      "condition": "FMTElemBoost",
      "statusEffect": "Ice"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "521",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "ice-break",
    "name": "Ice Break",
    "category": "Support",
    "element": "sup",
    "target": "1 foe",
    "cost": {
      "raw": 1015,
      "value": 15,
      "unit": "SP",
      "display": "15 SP"
    },
    "effect": {
      "description": "removes Ice resistance for 3 turns",
      "summary": "1 hit; 100% accuracy; removes Ice resistance for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTElemBreak",
      "statusEffect": "Ice"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "237",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "invigorate-1",
    "name": "Invigorate 1",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "3 SP restore each turn",
      "summary": "3 SP restore each turn",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 3,
      "condition": "FMTInvigorateN",
      "statusEffect": "SP restore"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "540",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "invigorate-2",
    "name": "Invigorate 2",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "5 SP restore each turn",
      "summary": "5 SP restore each turn",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 5,
      "condition": "FMTInvigorateN",
      "statusEffect": "SP restore"
    },
    "rank": 5.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "541",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "kill-rush",
    "name": "Kill Rush",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 10,
      "value": 10,
      "unit": "% HP",
      "display": "10% HP"
    },
    "effect": {
      "description": null,
      "summary": "50 base power; 1–3 hits; 90% accuracy; 10% critical",
      "basePower": 50,
      "hits": {
        "min": 1,
        "max": 3
      },
      "accuracy": 90,
      "criticalRate": 10,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "125",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "life-drain",
    "name": "Life Drain",
    "category": "Almighty",
    "element": "alm",
    "target": "1 foe",
    "cost": {
      "raw": 1003,
      "value": 3,
      "unit": "SP",
      "display": "3 SP"
    },
    "effect": {
      "description": "30 dmg dealt, HP restore",
      "summary": "1 hit; 100% accuracy; 30 dmg dealt, HP restore",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 30,
      "condition": "FMTPersonaLifeDrainN",
      "statusEffect": "HP restore"
    },
    "rank": 2,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "101",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "mabufu",
    "name": "Mabufu",
    "category": "Ice",
    "element": "ice",
    "target": "All foes",
    "cost": {
      "raw": 1010,
      "value": 10,
      "unit": "SP",
      "display": "10 SP"
    },
    "effect": {
      "description": null,
      "summary": "40 base power; 1 hit; 95% accuracy",
      "basePower": 40,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 95,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 2,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "29",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "mabufula",
    "name": "Mabufula",
    "category": "Ice",
    "element": "ice",
    "target": "All foes",
    "cost": {
      "raw": 1016,
      "value": 16,
      "unit": "SP",
      "display": "16 SP"
    },
    "effect": {
      "description": null,
      "summary": "100 base power; 1 hit; 95% accuracy",
      "basePower": 100,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 95,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "30",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "magaru",
    "name": "Magaru",
    "category": "Wind",
    "element": "win",
    "target": "All foes",
    "cost": {
      "raw": 1010,
      "value": 10,
      "unit": "SP",
      "display": "10 SP"
    },
    "effect": {
      "description": null,
      "summary": "40 base power; 1 hit; 95% accuracy",
      "basePower": 40,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 95,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 2,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "17",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "magarula",
    "name": "Magarula",
    "category": "Wind",
    "element": "win",
    "target": "All foes",
    "cost": {
      "raw": 1016,
      "value": 16,
      "unit": "SP",
      "display": "16 SP"
    },
    "effect": {
      "description": null,
      "summary": "100 base power; 1 hit; 95% accuracy",
      "basePower": 100,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 95,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "18",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "mahama",
    "name": "Mahama",
    "category": "Light",
    "element": "lig",
    "target": "All foes",
    "cost": {
      "raw": 1018,
      "value": 18,
      "unit": "SP",
      "display": "18 SP"
    },
    "effect": {
      "description": "30% instakill",
      "summary": "1 hit; 100% accuracy; 30% instakill",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 30,
      "condition": "FMTExact",
      "statusEffect": "instakill"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "63",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "makajam",
    "name": "Makajam",
    "category": "Ailment",
    "element": "ail",
    "target": "1 foe",
    "cost": {
      "raw": 1005,
      "value": 5,
      "unit": "SP",
      "display": "5 SP"
    },
    "effect": {
      "description": "70% Silence",
      "summary": "1 hit; 100% accuracy; 70% Silence",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 70,
      "condition": "FMTExact",
      "statusEffect": "Silence"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "97",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "makara-break",
    "name": "Makara Break",
    "category": "Support",
    "element": "sup",
    "target": "All foes",
    "cost": {
      "raw": 1018,
      "value": 18,
      "unit": "SP",
      "display": "18 SP"
    },
    "effect": {
      "description": "removes Makarakarn",
      "summary": "1 hit; 100% accuracy; removes Makarakarn",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTCureAilment",
      "statusEffect": "Makarakarn"
    },
    "rank": 7,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "232",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "mamudo",
    "name": "Mamudo",
    "category": "Dark",
    "element": "dar",
    "target": "All foes",
    "cost": {
      "raw": 1018,
      "value": 18,
      "unit": "SP",
      "display": "18 SP"
    },
    "effect": {
      "description": "30% instakill",
      "summary": "1 hit; 100% accuracy; 30% instakill",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 30,
      "condition": "FMTExact",
      "statusEffect": "instakill"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "74",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "maragi",
    "name": "Maragi",
    "category": "Fire",
    "element": "fir",
    "target": "All foes",
    "cost": {
      "raw": 1010,
      "value": 10,
      "unit": "SP",
      "display": "10 SP"
    },
    "effect": {
      "description": null,
      "summary": "40 base power; 1 hit; 95% accuracy",
      "basePower": 40,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 95,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 2,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "4",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "maragion",
    "name": "Maragion",
    "category": "Fire",
    "element": "fir",
    "target": "All foes",
    "cost": {
      "raw": 1016,
      "value": 16,
      "unit": "SP",
      "display": "16 SP"
    },
    "effect": {
      "description": null,
      "summary": "100 base power; 1 hit; 95% accuracy",
      "basePower": 100,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 95,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "5",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "marakukaja",
    "name": "Marakukaja",
    "category": "Support",
    "element": "sup",
    "target": "All allies",
    "cost": {
      "raw": 1024,
      "value": 24,
      "unit": "SP",
      "display": "24 SP"
    },
    "effect": {
      "description": "defense x1.33 for 3 turns",
      "summary": "1 hit; 100% accuracy; defense x1.33 for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 1133,
      "condition": "FMTPersonaKaja",
      "statusEffect": "defense"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "223",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "masukukaja",
    "name": "Masukukaja",
    "category": "Support",
    "element": "sup",
    "target": "All allies",
    "cost": {
      "raw": 1024,
      "value": 24,
      "unit": "SP",
      "display": "24 SP"
    },
    "effect": {
      "description": "hit and evasion x1.33 for 3 turns",
      "summary": "1 hit; 100% accuracy; hit and evasion x1.33 for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 1133,
      "condition": "FMTPersonaKaja",
      "statusEffect": "hit and evasion"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "221",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "masukunda",
    "name": "Masukunda",
    "category": "Support",
    "element": "sup",
    "target": "All foes",
    "cost": {
      "raw": 1024,
      "value": 24,
      "unit": "SP",
      "display": "24 SP"
    },
    "effect": {
      "description": "hit and evasion x0.66 for 3 turns",
      "summary": "1 hit; 100% accuracy; hit and evasion x0.66 for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 1066,
      "condition": "FMTPersonaKaja",
      "statusEffect": "hit and evasion"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "214",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "matarukaja",
    "name": "Matarukaja",
    "category": "Support",
    "element": "sup",
    "target": "All allies",
    "cost": {
      "raw": 1024,
      "value": 24,
      "unit": "SP",
      "display": "24 SP"
    },
    "effect": {
      "description": "attack x1.33 for 3 turns",
      "summary": "1 hit; 100% accuracy; attack x1.33 for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 1133,
      "condition": "FMTPersonaKaja",
      "statusEffect": "attack"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "219",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "matarunda",
    "name": "Matarunda",
    "category": "Support",
    "element": "sup",
    "target": "All foes",
    "cost": {
      "raw": 1024,
      "value": 24,
      "unit": "SP",
      "display": "24 SP"
    },
    "effect": {
      "description": "attack x0.66 for 3 turns",
      "summary": "1 hit; 100% accuracy; attack x0.66 for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 1066,
      "condition": "FMTPersonaKaja",
      "statusEffect": "attack"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "212",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "mazio",
    "name": "Mazio",
    "category": "Electric",
    "element": "ele",
    "target": "All foes",
    "cost": {
      "raw": 1010,
      "value": 10,
      "unit": "SP",
      "display": "10 SP"
    },
    "effect": {
      "description": null,
      "summary": "40 base power; 1 hit; 95% accuracy",
      "basePower": 40,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 95,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 2,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "42",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "mazionga",
    "name": "Mazionga",
    "category": "Electric",
    "element": "ele",
    "target": "All foes",
    "cost": {
      "raw": 1016,
      "value": 16,
      "unit": "SP",
      "display": "16 SP"
    },
    "effect": {
      "description": null,
      "summary": "100 base power; 1 hit; 95% accuracy",
      "basePower": 100,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 95,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "43",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "me-patra",
    "name": "Me Patra",
    "category": "Recovery",
    "element": "rec",
    "target": "All allies",
    "cost": {
      "raw": 1006,
      "value": 6,
      "unit": "SP",
      "display": "6 SP"
    },
    "effect": {
      "description": "removes Rage, Fear, Confusion",
      "summary": "1 hit; 100% accuracy; removes Rage, Fear, Confusion",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTCureAilment",
      "statusEffect": "Rage, Fear, Confusion"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "200",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "media",
    "name": "Media",
    "category": "Recovery",
    "element": "rec",
    "target": "All allies",
    "cost": {
      "raw": 1007,
      "value": 7,
      "unit": "SP",
      "display": "7 SP"
    },
    "effect": {
      "description": "HP restore",
      "summary": "40 base power; 1 hit; 100% accuracy; HP restore",
      "basePower": 40,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTBase",
      "statusEffect": "HP restore"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "195",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "mediarama",
    "name": "Mediarama",
    "category": "Recovery",
    "element": "rec",
    "target": "All allies",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": "HP restore",
      "summary": "140 base power; 1 hit; 100% accuracy; HP restore",
      "basePower": 140,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTBase",
      "statusEffect": "HP restore"
    },
    "rank": 5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "196",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "megido",
    "name": "Megido",
    "category": "Almighty",
    "element": "alm",
    "target": "All foes",
    "cost": {
      "raw": 1015,
      "value": 15,
      "unit": "SP",
      "display": "15 SP"
    },
    "effect": {
      "description": null,
      "summary": "120 base power; 1 hit; 95% accuracy",
      "basePower": 120,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 95,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "51",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "mind-charge",
    "name": "Mind Charge",
    "category": "Support",
    "element": "sup",
    "target": "-",
    "cost": {
      "raw": 1015,
      "value": 15,
      "unit": "SP",
      "display": "15 SP"
    },
    "effect": {
      "description": "dmg dealt by next magic attack x2.5",
      "summary": "1 hit; 100% accuracy; dmg dealt by next magic attack x2.5",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 1250,
      "condition": "FMTElemCharge",
      "statusEffect": "magic"
    },
    "rank": 6,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "228",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "mind-slice",
    "name": "Mind Slice",
    "category": "Physical",
    "element": "phy",
    "target": "All foes",
    "cost": {
      "raw": 14,
      "value": 14,
      "unit": "% HP",
      "display": "14% HP"
    },
    "effect": {
      "description": "25% Confusion",
      "summary": "90 base power; 1 hit; 80% accuracy; 25% Confusion",
      "basePower": 90,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 80,
      "criticalRate": null,
      "modifier": 25,
      "condition": "FMTExact",
      "statusEffect": "Confusion"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "156",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "mudo",
    "name": "Mudo",
    "category": "Dark",
    "element": "dar",
    "target": "1 foe",
    "cost": {
      "raw": 1008,
      "value": 8,
      "unit": "SP",
      "display": "8 SP"
    },
    "effect": {
      "description": "25% instakill",
      "summary": "1 hit; 100% accuracy; 25% instakill",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 25,
      "condition": "FMTExact",
      "statusEffect": "instakill"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "72",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "mudo-boost",
    "name": "Mudo Boost",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Dark instakill affliction rate x1.25",
      "summary": "Dark instakill affliction rate x1.25",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1125,
      "condition": "FMTAilmentBoost",
      "statusEffect": "Dark instakill"
    },
    "rank": 5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "576",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "mudoon",
    "name": "Mudoon",
    "category": "Dark",
    "element": "dar",
    "target": "1 foe",
    "cost": {
      "raw": 1015,
      "value": 15,
      "unit": "SP",
      "display": "15 SP"
    },
    "effect": {
      "description": "60% instakill",
      "summary": "1 hit; 100% accuracy; 60% instakill",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 60,
      "condition": "FMTExact",
      "statusEffect": "instakill"
    },
    "rank": 5.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "73",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "muzzle-shot",
    "name": "Muzzle Shot",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 9,
      "value": 9,
      "unit": "% HP",
      "display": "9% HP"
    },
    "effect": {
      "description": "35% Silence",
      "summary": "60 base power; 1 hit; 90% accuracy; 35% Silence",
      "basePower": 60,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 90,
      "criticalRate": null,
      "modifier": 35,
      "condition": "FMTExact",
      "statusEffect": "Silence"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "159",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "navas-nebula",
    "name": "Navas Nebula",
    "category": "Physical",
    "element": "phy",
    "target": "All foes",
    "cost": {
      "raw": 18,
      "value": 18,
      "unit": "% HP",
      "display": "18% HP"
    },
    "effect": {
      "description": "25% Exhaustion",
      "summary": "110 base power; 1 hit; 80% accuracy; 25% Exhaustion",
      "basePower": 110,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 80,
      "criticalRate": null,
      "modifier": 25,
      "condition": "FMTExact",
      "statusEffect": "Exhaustion"
    },
    "rank": 5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "166",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "nervundi",
    "name": "Nervundi",
    "category": "Recovery",
    "element": "rec",
    "target": "1 ally",
    "cost": {
      "raw": 1003,
      "value": 3,
      "unit": "SP",
      "display": "3 SP"
    },
    "effect": {
      "description": "removes Exhaustion, Enervation",
      "summary": "1 hit; 100% accuracy; removes Exhaustion, Enervation",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTCureAilment",
      "statusEffect": "Exhaustion, Enervation"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "206",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "null-confuse",
    "name": "Null Confuse",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "prevents Confusion",
      "summary": "prevents Confusion",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTNullAilment",
      "statusEffect": "Confusion"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "498",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "null-dark",
    "name": "Null Dark",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "nullifies Dark dmg taken",
      "summary": "nullifies Dark dmg taken",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTNullElem",
      "statusEffect": "Dark"
    },
    "rank": 6,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "496",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "null-enervate",
    "name": "Null Enervate",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "prevents Enervation",
      "summary": "prevents Enervation",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTNullAilment",
      "statusEffect": "Enervation"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "505",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "null-fear",
    "name": "Null Fear",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "prevents Fear",
      "summary": "prevents Fear",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTNullAilment",
      "statusEffect": "Fear"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "501",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "null-fire",
    "name": "Null Fire",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "nullifies Fire dmg taken",
      "summary": "nullifies Fire dmg taken",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTNullElem",
      "statusEffect": "Fire"
    },
    "rank": 6,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "477",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "null-ice",
    "name": "Null Ice",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "nullifies Ice dmg taken",
      "summary": "nullifies Ice dmg taken",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTNullElem",
      "statusEffect": "Ice"
    },
    "rank": 6,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "481",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "null-mute",
    "name": "Null Mute",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "prevents Silence",
      "summary": "prevents Silence",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTNullAilment",
      "statusEffect": "Silence"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "500",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "null-poison",
    "name": "Null Poison",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "prevents Poison",
      "summary": "prevents Poison",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTNullAilment",
      "statusEffect": "Poison"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "503",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "null-rage",
    "name": "Null Rage",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "prevents Rage",
      "summary": "prevents Rage",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTNullAilment",
      "statusEffect": "Rage"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "502",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "null-wind",
    "name": "Null Wind",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "nullifies Wind dmg taken",
      "summary": "nullifies Wind dmg taken",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTNullElem",
      "statusEffect": "Wind"
    },
    "rank": 6,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "489",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "old-one",
    "name": "Old One",
    "category": "Ailment",
    "element": "ail",
    "target": "All foes",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": "50% Enervation",
      "summary": "1 hit; 100% accuracy; 50% Enervation",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 50,
      "condition": "FMTExact",
      "statusEffect": "Enervation"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "95",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "patra",
    "name": "Patra",
    "category": "Recovery",
    "element": "rec",
    "target": "1 ally",
    "cost": {
      "raw": 1003,
      "value": 3,
      "unit": "SP",
      "display": "3 SP"
    },
    "effect": {
      "description": "removes Rage, Fear, Confusion",
      "summary": "1 hit; 100% accuracy; removes Rage, Fear, Confusion",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTCureAilment",
      "statusEffect": "Rage, Fear, Confusion"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "199",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "poisma",
    "name": "Poisma",
    "category": "Ailment",
    "element": "ail",
    "target": "1 foe",
    "cost": {
      "raw": 1005,
      "value": 5,
      "unit": "SP",
      "display": "5 SP"
    },
    "effect": {
      "description": "70% Poison",
      "summary": "1 hit; 100% accuracy; 70% Poison",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 70,
      "condition": "FMTExact",
      "statusEffect": "Poison"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "90",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "poison-boost",
    "name": "Poison Boost",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Poison affliction rate x1.25",
      "summary": "Poison affliction rate x1.25",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1125,
      "condition": "FMTAilmentBoost",
      "statusEffect": "Poison"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "567",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "poison-mist",
    "name": "Poison Mist",
    "category": "Ailment",
    "element": "ail",
    "target": "All foes",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": "50% Poison",
      "summary": "1 hit; 100% accuracy; 50% Poison",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 50,
      "condition": "FMTExact",
      "statusEffect": "Poison"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "91",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "poison-skewer",
    "name": "Poison Skewer",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 9,
      "value": 9,
      "unit": "% HP",
      "display": "9% HP"
    },
    "effect": {
      "description": "35% Poison",
      "summary": "60 base power; 1 hit; 90% accuracy; 35% Poison",
      "basePower": 60,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 90,
      "criticalRate": null,
      "modifier": 35,
      "condition": "FMTExact",
      "statusEffect": "Poison"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "151",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "posumudi",
    "name": "Posumudi",
    "category": "Recovery",
    "element": "rec",
    "target": "1 ally",
    "cost": {
      "raw": 1003,
      "value": 3,
      "unit": "SP",
      "display": "3 SP"
    },
    "effect": {
      "description": "removes Poison",
      "summary": "1 hit; 100% accuracy; removes Poison",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTCureAilment",
      "statusEffect": "Poison"
    },
    "rank": 2,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "202",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "power-charge",
    "name": "Power Charge",
    "category": "Support",
    "element": "sup",
    "target": "-",
    "cost": {
      "raw": 1015,
      "value": 15,
      "unit": "SP",
      "display": "15 SP"
    },
    "effect": {
      "description": "dmg dealt by next phys attack x2.5",
      "summary": "1 hit; 100% accuracy; dmg dealt by next phys attack x2.5",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 1250,
      "condition": "FMTElemCharge",
      "statusEffect": "phys"
    },
    "rank": 6,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "227",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "power-slash",
    "name": "Power Slash",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 14,
      "value": 14,
      "unit": "% HP",
      "display": "14% HP"
    },
    "effect": {
      "description": null,
      "summary": "120 base power; 1 hit; 80% accuracy; 25% critical",
      "basePower": 120,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 80,
      "criticalRate": 25,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 4.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "144",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "pulinpa",
    "name": "Pulinpa",
    "category": "Ailment",
    "element": "ail",
    "target": "1 foe",
    "cost": {
      "raw": 1005,
      "value": 5,
      "unit": "SP",
      "display": "5 SP"
    },
    "effect": {
      "description": "70% Confusion",
      "summary": "1 hit; 100% accuracy; 70% Confusion",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 70,
      "condition": "FMTExact",
      "statusEffect": "Confusion"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "83",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "rage-boost",
    "name": "Rage Boost",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Rage affliction rate x1.25",
      "summary": "Rage affliction rate x1.25",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1125,
      "condition": "FMTAilmentBoost",
      "statusEffect": "Rage"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "571",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "rakukaja",
    "name": "Rakukaja",
    "category": "Support",
    "element": "sup",
    "target": "1 ally",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": "defense x1.33 for 3 turns",
      "summary": "1 hit; 100% accuracy; defense x1.33 for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 1133,
      "condition": "FMTPersonaKaja",
      "statusEffect": "defense"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "222",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "rakunda",
    "name": "Rakunda",
    "category": "Support",
    "element": "sup",
    "target": "1 foe",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": "defense x0.66 for 3 turns",
      "summary": "1 hit; 100% accuracy; defense x0.66 for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 1066,
      "condition": "FMTPersonaKaja",
      "statusEffect": "defense"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "215",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "rampage",
    "name": "Rampage",
    "category": "Physical",
    "element": "phy",
    "target": "All foes",
    "cost": {
      "raw": 12,
      "value": 12,
      "unit": "% HP",
      "display": "12% HP"
    },
    "effect": {
      "description": null,
      "summary": "40 base power; 1–3 hits; 75% accuracy",
      "basePower": 40,
      "hits": {
        "min": 1,
        "max": 3
      },
      "accuracy": 75,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "171",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "re-patra",
    "name": "Re Patra",
    "category": "Recovery",
    "element": "rec",
    "target": "1 ally",
    "cost": {
      "raw": 1003,
      "value": 3,
      "unit": "SP",
      "display": "3 SP"
    },
    "effect": {
      "description": "removes Down, Dizzy",
      "summary": "1 hit; 100% accuracy; removes Down, Dizzy",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTCureAilment",
      "statusEffect": "Down, Dizzy"
    },
    "rank": 2,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "201",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "recarm",
    "name": "Recarm",
    "category": "Recovery",
    "element": "rec",
    "target": "1 ally",
    "cost": {
      "raw": 1008,
      "value": 8,
      "unit": "SP",
      "display": "8 SP"
    },
    "effect": {
      "description": "50% HP restore after reviving",
      "summary": "1 hit; 100% accuracy; 50% HP restore after reviving",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 50,
      "condition": "FMTRecarm",
      "statusEffect": "HP restore"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "209",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "red-wall",
    "name": "Red Wall",
    "category": "Support",
    "element": "sup",
    "target": "1 ally",
    "cost": {
      "raw": 1018,
      "value": 18,
      "unit": "SP",
      "display": "18 SP"
    },
    "effect": {
      "description": "adds Fire resistance for 3 turns",
      "summary": "1 hit; 100% accuracy; adds Fire resistance for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTElemWall",
      "statusEffect": "Fire"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "240",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "regenerate-1",
    "name": "Regenerate 1",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "2% HP restore each turn",
      "summary": "2% HP restore each turn",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 2,
      "condition": "FMTRegenerateN",
      "statusEffect": "HP restore"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "537",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "regenerate-2",
    "name": "Regenerate 2",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "4% HP restore each turn",
      "summary": "4% HP restore each turn",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 4,
      "condition": "FMTRegenerateN",
      "statusEffect": "HP restore"
    },
    "rank": 5.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "538",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-confuse",
    "name": "Resist Confuse",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Confusion susceptibility x0.5",
      "summary": "Confusion susceptibility x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistAilment",
      "statusEffect": "Confusion"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "582",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-dark",
    "name": "Resist Dark",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Dark susceptibility x0.5",
      "summary": "Dark susceptibility x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistAilment",
      "statusEffect": "Dark"
    },
    "rank": 5.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "495",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-dizzy",
    "name": "Resist Dizzy",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Dizzy susceptibility x0.5",
      "summary": "Dizzy susceptibility x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistAilment",
      "statusEffect": "Dizzy"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "587",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-elec",
    "name": "Resist Elec",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Elec dmg taken x0.5",
      "summary": "Elec dmg taken x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistElem",
      "statusEffect": "Elec"
    },
    "rank": 4.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "484",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-enervate",
    "name": "Resist Enervate",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Enervation susceptibility x0.5",
      "summary": "Enervation susceptibility x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistAilment",
      "statusEffect": "Enervation"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "585",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-exhaust",
    "name": "Resist Exhaust",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Exhaustion susceptibility x0.5",
      "summary": "Exhaustion susceptibility x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistAilment",
      "statusEffect": "Exhaustion"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "584",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-fear",
    "name": "Resist Fear",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Fear susceptibility x0.5",
      "summary": "Fear susceptibility x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistAilment",
      "statusEffect": "Fear"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "583",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-fire",
    "name": "Resist Fire",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Fire dmg taken x0.5",
      "summary": "Fire dmg taken x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistElem",
      "statusEffect": "Fire"
    },
    "rank": 4.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "476",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-ice",
    "name": "Resist Ice",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Ice dmg taken x0.5",
      "summary": "Ice dmg taken x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistElem",
      "statusEffect": "Ice"
    },
    "rank": 4.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "480",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-light",
    "name": "Resist Light",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Light susceptibility x0.5",
      "summary": "Light susceptibility x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistAilment",
      "statusEffect": "Light"
    },
    "rank": 5.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "492",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-mute",
    "name": "Resist Mute",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Silence susceptibility x0.5",
      "summary": "Silence susceptibility x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistAilment",
      "statusEffect": "Silence"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "588",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-physical",
    "name": "Resist Physical",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Phys dmg taken x0.5",
      "summary": "Phys dmg taken x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistElem",
      "statusEffect": "Phys"
    },
    "rank": 4.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "472",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-poison",
    "name": "Resist Poison",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Poison susceptibility x0.5",
      "summary": "Poison susceptibility x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistAilment",
      "statusEffect": "Poison"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "581",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-rage",
    "name": "Resist Rage",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Rage susceptibility x0.5",
      "summary": "Rage susceptibility x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistAilment",
      "statusEffect": "Rage"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "586",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "resist-wind",
    "name": "Resist Wind",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Wind dmg taken x0.5",
      "summary": "Wind dmg taken x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTResistElem",
      "statusEffect": "Wind"
    },
    "rank": 4.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "488",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "seal-bomb",
    "name": "Seal Bomb",
    "category": "Physical",
    "element": "phy",
    "target": "All foes",
    "cost": {
      "raw": 14,
      "value": 14,
      "unit": "% HP",
      "display": "14% HP"
    },
    "effect": {
      "description": "25% Silence",
      "summary": "90 base power; 1 hit; 80% accuracy; 25% Silence",
      "basePower": 90,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 80,
      "criticalRate": null,
      "modifier": 25,
      "condition": "FMTExact",
      "statusEffect": "Silence"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "160",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "sharp-student",
    "name": "Sharp Student",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "incoming crit rate x0.5",
      "summary": "incoming crit rate x0.5",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1050,
      "condition": "FMTTimes",
      "statusEffect": "incoming crit rate"
    },
    "rank": 1,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "550",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "silence-boost",
    "name": "Silence Boost",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Silence affliction rate x1.25",
      "summary": "Silence affliction rate x1.25",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1125,
      "condition": "FMTAilmentBoost",
      "statusEffect": "Silence"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "569",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "single-shot",
    "name": "Single Shot",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 8,
      "value": 8,
      "unit": "% HP",
      "display": "8% HP"
    },
    "effect": {
      "description": null,
      "summary": "85 base power; 1 hit; 98% accuracy; 20% critical",
      "basePower": 85,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 98,
      "criticalRate": 20,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "149",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "skewer",
    "name": "Skewer",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 5,
      "value": 5,
      "unit": "% HP",
      "display": "5% HP"
    },
    "effect": {
      "description": null,
      "summary": "70 base power; 1 hit; 85% accuracy; 20% critical",
      "basePower": 70,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 85,
      "criticalRate": 20,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "150",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "skull-cracker",
    "name": "Skull Cracker",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 9,
      "value": 9,
      "unit": "% HP",
      "display": "9% HP"
    },
    "effect": {
      "description": "35% Confusion",
      "summary": "60 base power; 1 hit; 90% accuracy; 35% Confusion",
      "basePower": 60,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 90,
      "criticalRate": null,
      "modifier": 35,
      "condition": "FMTExact",
      "statusEffect": "Confusion"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "155",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "sonic-punch",
    "name": "Sonic Punch",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 8,
      "value": 8,
      "unit": "% HP",
      "display": "8% HP"
    },
    "effect": {
      "description": null,
      "summary": "75 base power; 1 hit; 90% accuracy; 25% critical",
      "basePower": 75,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 90,
      "criticalRate": 25,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 2.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "123",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "soul-break",
    "name": "Soul Break",
    "category": "Ailment",
    "element": "ail",
    "target": "1 foe",
    "cost": {
      "raw": 1005,
      "value": 5,
      "unit": "SP",
      "display": "5 SP"
    },
    "effect": {
      "description": "70% Exhaustion",
      "summary": "1 hit; 100% accuracy; 70% Exhaustion",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 70,
      "condition": "FMTExact",
      "statusEffect": "Exhaustion"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "92",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "spirit-drain",
    "name": "Spirit Drain",
    "category": "Almighty",
    "element": "alm",
    "target": "1 foe",
    "cost": {
      "raw": 1003,
      "value": 3,
      "unit": "SP",
      "display": "3 SP"
    },
    "effect": {
      "description": "30 dmg dealt, SP restore",
      "summary": "1 hit; 100% accuracy; 30 dmg dealt, SP restore",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 30,
      "condition": "FMTPersonaLifeDrainN",
      "statusEffect": "SP restore"
    },
    "rank": 2,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "102",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "stagnant-air",
    "name": "Stagnant Air",
    "category": "Almighty",
    "element": "alm",
    "target": "Universal",
    "cost": {
      "raw": 1005,
      "value": 5,
      "unit": "SP",
      "display": "5 SP"
    },
    "effect": {
      "description": "raises ailment susceptibility for 3 turns",
      "summary": "1 hit; 100% accuracy; raises ailment susceptibility for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 50,
      "condition": "FMTFoulBreathN",
      "statusEffect": "ailment"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "100",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "sukukaja",
    "name": "Sukukaja",
    "category": "Support",
    "element": "sup",
    "target": "1 ally",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": "hit and evasion x1.33 for 3 turns",
      "summary": "1 hit; 100% accuracy; hit and evasion x1.33 for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 1133,
      "condition": "FMTPersonaKaja",
      "statusEffect": "hit and evasion"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "220",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "sukunda",
    "name": "Sukunda",
    "category": "Support",
    "element": "sup",
    "target": "1 foe",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": "hit and evasion x0.66 for 3 turns",
      "summary": "1 hit; 100% accuracy; hit and evasion x0.66 for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 1066,
      "condition": "FMTPersonaKaja",
      "statusEffect": "hit and evasion"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "213",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "survive-dark",
    "name": "Survive Dark",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "50% chance to endure Dark instakill",
      "summary": "50% chance to endure Dark instakill",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 50,
      "condition": "$1% chance to endure $2",
      "statusEffect": "Dark instakill"
    },
    "rank": 4.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "562",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "survive-light",
    "name": "Survive Light",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "50% chance to endure Light instakill",
      "summary": "50% chance to endure Light instakill",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 50,
      "condition": "$1% chance to endure $2",
      "statusEffect": "Light instakill"
    },
    "rank": 4.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "561",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "swift-strike",
    "name": "Swift Strike",
    "category": "Physical",
    "element": "phy",
    "target": "All foes",
    "cost": {
      "raw": 12,
      "value": 12,
      "unit": "% HP",
      "display": "12% HP"
    },
    "effect": {
      "description": null,
      "summary": "65 base power; 1–2 hits; 80% accuracy",
      "basePower": 65,
      "hits": {
        "min": 1,
        "max": 2
      },
      "accuracy": 80,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "126",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "tarukaja",
    "name": "Tarukaja",
    "category": "Support",
    "element": "sup",
    "target": "1 ally",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": "attack x1.33 for 3 turns",
      "summary": "1 hit; 100% accuracy; attack x1.33 for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 1133,
      "condition": "FMTPersonaKaja",
      "statusEffect": "attack"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "218",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "tarunda",
    "name": "Tarunda",
    "category": "Support",
    "element": "sup",
    "target": "1 foe",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": "attack x0.66 for 3 turns",
      "summary": "1 hit; 100% accuracy; attack x0.66 for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 1066,
      "condition": "FMTPersonaKaja",
      "statusEffect": "attack"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "211",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "tentarafoo",
    "name": "Tentarafoo",
    "category": "Ailment",
    "element": "ail",
    "target": "All foes",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": "40% Confusion",
      "summary": "1 hit; 100% accuracy; 40% Confusion",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 40,
      "condition": "FMTExact",
      "statusEffect": "Confusion"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "84",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "tetra-break",
    "name": "Tetra Break",
    "category": "Support",
    "element": "sup",
    "target": "All foes",
    "cost": {
      "raw": 1018,
      "value": 18,
      "unit": "SP",
      "display": "18 SP"
    },
    "effect": {
      "description": "removes Tetrakarn",
      "summary": "1 hit; 100% accuracy; removes Tetrakarn",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTCureAilment",
      "statusEffect": "Tetrakarn"
    },
    "rank": 7,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "231",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "tetraja",
    "name": "Tetraja",
    "category": "Support",
    "element": "sup",
    "target": "1 ally",
    "cost": {
      "raw": 1024,
      "value": 24,
      "unit": "SP",
      "display": "24 SP"
    },
    "effect": {
      "description": "nullifies next instakill attack",
      "summary": "1 hit; 100% accuracy; nullifies next instakill attack",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTElemBlock",
      "statusEffect": "instakill"
    },
    "rank": 5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "233",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "tetrakarn",
    "name": "Tetrakarn",
    "category": "Support",
    "element": "sup",
    "target": "1 ally",
    "cost": {
      "raw": 1036,
      "value": 36,
      "unit": "SP",
      "display": "36 SP"
    },
    "effect": {
      "description": "repels next phys attack",
      "summary": "1 hit; 100% accuracy; repels next phys attack",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTElemKarn",
      "statusEffect": "phys"
    },
    "rank": 7,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "229",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "torrent-shot",
    "name": "Torrent Shot",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 16,
      "value": 16,
      "unit": "% HP",
      "display": "16% HP"
    },
    "effect": {
      "description": null,
      "summary": "45 base power; 2–4 hits; 90% accuracy; 8% critical",
      "basePower": 45,
      "hits": {
        "min": 2,
        "max": 4
      },
      "accuracy": 90,
      "criticalRate": 8,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 5.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "130",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "traesto",
    "name": "Traesto",
    "category": "Support",
    "element": "sup",
    "target": "All allies",
    "cost": {
      "raw": 1018,
      "value": 18,
      "unit": "SP",
      "display": "18 SP"
    },
    "effect": {
      "description": "Instant escape from dungeon",
      "summary": "1 hit; 100% accuracy; Instant escape from dungeon",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "Instant escape from dungeon",
      "statusEffect": "-"
    },
    "rank": 1,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "246",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "trafuri",
    "name": "Trafuri",
    "category": "Support",
    "element": "sup",
    "target": "All allies",
    "cost": {
      "raw": 1024,
      "value": 24,
      "unit": "SP",
      "display": "24 SP"
    },
    "effect": {
      "description": "Instant escape from battle",
      "summary": "1 hit; 100% accuracy; Instant escape from battle",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "Instant escape from battle",
      "statusEffect": "-"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "244",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "twin-shot",
    "name": "Twin Shot",
    "category": "Physical",
    "element": "phy",
    "target": "1 foe",
    "cost": {
      "raw": 10,
      "value": 10,
      "unit": "% HP",
      "display": "10% HP"
    },
    "effect": {
      "description": null,
      "summary": "55 base power; 2 hits; 90% accuracy; 10% critical",
      "basePower": 55,
      "hits": {
        "min": 2,
        "max": 2
      },
      "accuracy": 90,
      "criticalRate": 10,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "127",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "valiant-dance",
    "name": "Valiant Dance",
    "category": "Ailment",
    "element": "ail",
    "target": "All foes",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": "40% Rage",
      "summary": "1 hit; 100% accuracy; 40% Rage",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 40,
      "condition": "FMTExact",
      "statusEffect": "Rage"
    },
    "rank": 3,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "89",
    "sourceDataset": "P4G Golden skill override",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "white-wall",
    "name": "White Wall",
    "category": "Support",
    "element": "sup",
    "target": "1 ally",
    "cost": {
      "raw": 1018,
      "value": 18,
      "unit": "SP",
      "display": "18 SP"
    },
    "effect": {
      "description": "adds Ice resistance for 3 turns",
      "summary": "1 hit; 100% accuracy; adds Ice resistance for 3 turns",
      "basePower": 0,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 100,
      "criticalRate": null,
      "modifier": 0,
      "condition": "FMTElemWall",
      "statusEffect": "Ice"
    },
    "rank": 4,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "241",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "wind-boost",
    "name": "Wind Boost",
    "category": "Passive",
    "element": "pas",
    "target": "-",
    "cost": {
      "raw": 0,
      "value": 0,
      "unit": "None",
      "display": "No cost"
    },
    "effect": {
      "description": "Wind dmg dealt x1.25",
      "summary": "Wind dmg dealt x1.25",
      "basePower": 0,
      "hits": null,
      "accuracy": null,
      "criticalRate": null,
      "modifier": 1125,
      "condition": "FMTElemBoost",
      "statusEffect": "Wind"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Physical",
      "Fire",
      "Ice",
      "Electric",
      "Wind",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery",
      "Ailment"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "525",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "zio",
    "name": "Zio",
    "category": "Electric",
    "element": "ele",
    "target": "1 foe",
    "cost": {
      "raw": 1004,
      "value": 4,
      "unit": "SP",
      "display": "4 SP"
    },
    "effect": {
      "description": null,
      "summary": "40 base power; 1 hit; 98% accuracy",
      "basePower": 40,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 98,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 1.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "39",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "ziodyne",
    "name": "Ziodyne",
    "category": "Electric",
    "element": "ele",
    "target": "1 foe",
    "cost": {
      "raw": 1012,
      "value": 12,
      "unit": "SP",
      "display": "12 SP"
    },
    "effect": {
      "description": null,
      "summary": "160 base power; 1 hit; 98% accuracy",
      "basePower": 160,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 98,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 5.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "41",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  },
  {
    "id": "zionga",
    "name": "Zionga",
    "category": "Electric",
    "element": "ele",
    "target": "1 foe",
    "cost": {
      "raw": 1008,
      "value": 8,
      "unit": "SP",
      "display": "8 SP"
    },
    "effect": {
      "description": null,
      "summary": "100 base power; 1 hit; 98% accuracy",
      "basePower": 100,
      "hits": {
        "min": 1,
        "max": 1
      },
      "accuracy": 98,
      "criticalRate": null,
      "modifier": 0,
      "condition": "-",
      "statusEffect": "-"
    },
    "rank": 3.5,
    "unique": false,
    "inheritable": true,
    "inheritanceTypesAllowed": [
      "Fire",
      "Ice",
      "Electric",
      "Almighty",
      "Support",
      "Light",
      "Dark",
      "Recovery"
    ],
    "inheritanceRestriction": "Only Persona types with a compatible inheritance category can inherit it.",
    "sourceKey": "40",
    "sourceDataset": "P4 base skill data used by P4G",
    "sourceIds": [
      "megaten-fusion-tool-p4g-skill-data",
      "mtwildwood-p4g-persona-profiles"
    ],
    "verificationStatus": "source_reviewed",
    "lastChecked": "2026-11-29"
  }
];
const personaInheritanceRules = {
  "categories": [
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
  "types": {
    "Physical": [
      "Physical",
      "Almighty",
      "Light",
      "Dark",
      "Recovery",
      "Support",
      "Passive"
    ],
    "Fire": [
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
    "Ice": [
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
    "Electric": [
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
    "Wind": [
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
    "Almighty": [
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
    "Support": [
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
    "Light": [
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
    "Dark": [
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
    "Recovery": [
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
    "Ailment": [
      "Ailment",
      "Recovery",
      "Support",
      "Passive"
    ]
  },
  "alternatives": {
    "support": {
      "sourceId": "ibunroku-p4g-inheritance",
      "eligibleCategories": [
        "Support",
        "Recovery",
        "Passive"
      ],
      "note": "ibunroku's P4G chart lists a narrower Support inheritance set; the Megami Tensei Wiki P4G chart treats Support and Almighty as the same all-category type."
    },
    "ailment": {
      "sourceId": "ibunroku-p4g-inheritance",
      "eligibleCategories": [
        "Ailment",
        "Recovery",
        "Support",
        "Passive"
      ],
      "note": "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; this category set is provisional from the dedicated ibunroku P4G chart."
    }
  },
  "inheritedSkillCount": {
    "0-5": 1,
    "6-8": 2,
    "9-11": 3,
    "12-23": 4,
    "24+": 5
  },
  "notes": [
    "P4G manual skill inheritance selects from compatible categories; do not use Persona 3/Persona 4 random-inheritance odds as P4G eligibility.",
    "The Megami Tensei Wiki P4G chart treats Almighty and Support as the same all-category type; ibunroku lists a narrower Support set. Both are retained for Support-type Persona.",
    "The Megami Tensei Wiki P4G chart omits an Ailment inheritance row; the ibunroku P4G chart supplies a provisional Ailment/Recovery/Support/Passive set.",
    "Unique skills are marked non-inheritable. Triangle Spread is not included in this milestone."
  ],
  "sourceIds": [
    "megatenwiki-p4g-inheritance",
    "ibunroku-p4g-inheritance"
  ],
  "lastChecked": "2026-11-29"
};
