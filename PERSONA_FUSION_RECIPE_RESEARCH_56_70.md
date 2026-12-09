# Inaba Log — Persona Fusion Recipe Research, Levels 56–70

Documentation-only derived recipe research. No canonical data, application code, UI, tests, saves, PRs or deployments were changed.

## Method and source validation

- Targets: 38 normal-fusion profiles from the level-56–70 batch; Trumpeter is recorded separately as a fixed special fusion.
- Ingredient pool: all 204 non-World Personas in the existing 205-Persona ingredient index, including special-fusion-only Personas as ingredients. Special-fusion-only Personas are excluded as normal results.
- Arcana results: the registered ArcanaFuse P4G 24×24 fusion chart, excluding the World row/column (all World pairings are no-result).
- Different Arcana: calculate `floor((ingredient levels sum) / 2) + 1`; select the lowest normal Persona of the result Arcana at or above that level. If none exists, use the strongest normal Persona available. If that result is one of the ingredients, move up to the next Persona; if none remains, there is no result.
- Same Arcana: select the strongest normal Persona of that Arcana at or below the calculated level, skipping both ingredients.
- Excluded the three named two-Persona special overrides: Belial × Nebiros → Alice; Barong × Rangda → Shiva; Shiva × Parvati → Ardha.
- Validation: the same algorithm reproduces all 88 existing in-repo normal recipe sets exactly. For this 56–70 batch, all 38 generated recipe counts match the published VelvetCalc profile counts exactly (5,847 pairs total).

## Source disagreement retained

ArcanaFuse's calculator says a pairing is invalid when no Persona of the result Arcana is in range. VelvetCalc's fusion guide says that when the target level is above every Persona in that Arcana, the strongest available Persona is used. The fallback rule above is used for these derived lists because it matches all 38 published VelvetCalc counts and reproduces the existing 88 in-repo recipe sets. The no-fallback ArcanaFuse interpretation yields different counts for three profiles: White Rider 296 instead of 526; Belial 94 instead of 163; Hachiman 124 instead of 187. IGN was checked as the project tie-breaker but robots.txt blocked access. Keep these three alternate counts visible; do not describe the formula conflict as independently resolved.

## Fixed special fusion

### Trumpeter (Lv. 67, Judgement) — fixed six-Persona recipe

Matador × White Rider × Daisoujou × Pabilsag × Taowu × Taotie

Trumpeter has no normal two-Persona recipe list. The protagonist must meet the target Persona's base-level requirement (Lv. 67) and the six listed ingredients must be available.

## Full normal recipe pairs

Pairs are sorted by combined ingredient base level, then by maximum ingredient level, then alphabetically. The level shown in each heading is the target Persona's base level and minimum protagonist level for creating it.

### Shiki-Ouji — Lv. 56, Fool — 1 normal recipes
VelvetCalc easiest-pair reference: Decarabia + Loki

```text
Decarabia × Loki
```

### Taowu — Lv. 56, Hanged — 391 normal recipes
VelvetCalc easiest-pair reference: Raja Naga + Okuninushi

```text
Raja Naga × Okuninushi
Samael × Hanuman
Taotie × Fuu-Ki
Taotie × Triglav
Setanta × Kushinada-Hime
Neko Shogun × Cu Chulainn
Pyro Jack × Cu Chulainn
Rakshasa × Abaddon
Jack Frost × Mara
Mithra × Girimehkala
Titania × Raphael
Kaiwan × Abaddon
Mokoi × Lakshmi
Sylph × Seth
Yomotsu-Shikome × Michael
Samael × Kushinada-Hime
Taotie × Hokuto Seikun
Ganga × Lachesis
Nozuchi × Raphael
Ares × Abaddon
Hua Po × Abaddon
Nigi Mitama × Sui-Ki
High Pixie × Ananta
King Frost × Kingu
Legion × Anubis
Ara Mitama × Mara
Obariyon × Trumpeter
Senri × Ishtar
Valkyrie × Alice
Sandman × Yoshitsune
Genbu × Alraune
Parvati × Clotho
Yamata-no-Orochi × Seiryu
Undine × Girimehkala
Nozuchi × Suzaku
Rakshasa × White Rider
Eligor × Masakado
Nata Taishi × Yoshitsune
Apsaras × Baal Zebul
Raja Naga × Thoth
Flauros × Cu Chulainn
Taotie × Rangda
Sati × Pabilsag
Queen Mab × Sui-Ki
Matador × Kingu
Narcissus × White Rider
Andras × Byakko
Yaksini × Cybele
Sarasvati × Atropos
Omoikane × Yoshitsune
Pixie × Shiva
Slime × Shiva
Alraune × Leanan Sidhe
Raja Naga × Mot
Fortuna × Kikuri-Hime
Kusi Mitama × Abaddon
Narcissus × Anubis
Shiisaa × Mara
Ame-no-Uzume × Barong
Titan × Masakado
Saki Mitama × Norn
Ghoul × Kaguya
Orobas × Yoshitsune
Valkyrie × Yoshitsune
Yomotsu-Shikome × Satan
Sandman × Mahakala
Unicorn × Abaddon
Andras × Cybele
Xiezhai × Seth
Anzu × Masakado
Izanagi × Metatron
Okuninushi × Kushinada-Hime
Dis × Cu Chulainn
Taotie × Ganesha
Taotie × Kali
Setanta × Quetzalcoatl
Undine × Skadi
Oni × Abaddon
Queen Mab × Mother Harlot
Rakshasa × Mara
Ame-no-Uzume × Trumpeter
Jack Frost × Masakado
Obariyon × Michael
Sandman × Shiva
Leanan Sidhe × Gabriel
Samael × Kali
Kusi Mitama × White Rider
Kaiwan × Mara
Titan × Alice
Oberon × Kaguya
Valkyrie × Mahakala
Nata Taishi × Shiva
Samael × Quetzalcoatl
Taotie × Cerberus
Gorgon × Raphael
Yamata-no-Orochi × Raphael
Neko Shogun × Abaddon
Pyro Jack × Abaddon
Ganga × Ananta
Ares × Mara
Hua Po × Mara
Matador × Siegfried
High Pixie × Atropos
King Frost × Lakshmi
Ara Mitama × Masakado
Eligor × Yoshitsune
Omoikane × Shiva
Hanuman × Cu Chulainn
Hanuman × Mot
Alraune × Seiryu
Genbu × Girimehkala
Parvati × Lachesis
Raja Naga × Pabilsag
Yamata-no-Orochi × Suzaku
Mithra × Sui-Ki
Oni × White Rider
Legion × Trumpeter
Mokoi × Kaguya
Sylph × Baal Zebul
Orobas × Shiva
Valkyrie × Shiva
Apsaras × Sandalphon
Kushinada-Hime × Thoth
Fuu-Ki × Cu Chulainn
Triglav × Cu Chulainn
Taotie × Kin-Ki
Sati × White Rider
Nozuchi × Byakko
Narcissus × Barong
Matador × Lakshmi
Andras × Yurlungur
Yaksini × Ishtar
Sarasvati × Norn
Titan × Yoshitsune
Obariyon × Satan
Kushinada-Hime × Mot
Leanan Sidhe × Girimehkala
Undine × Sui-Ki
Ose × Anubis
Sati × Anubis
Kusi Mitama × Mara
Titania × Cybele
Shiisaa × Masakado
Ame-no-Uzume × Alice
Ame-no-Uzume × Michael
Anzu × Yoshitsune
Yomotsu-Shikome × Metatron
Hokuto Seikun × Cu Chulainn
Flauros × Abaddon
Unicorn × Mara
Nozuchi × Cybele
Narcissus × Trumpeter
Nigi Mitama × Seth
Andras × Ishtar
Jack Frost × Yoshitsune
Izanagi × Ardha
Clotho × Kikuri-Hime
Okuninushi × Quetzalcoatl
Taotie × Garuda
Setanta × Kingu
Oni × Mara
Rakshasa × Masakado
Ame-no-Uzume × Odin
Titan × Mahakala
Eligor × Shiva
Cu Chulainn × Rangda
Undine × Mother Harlot
Queen Mab × Seth
Kaiwan × Masakado
Legion × Michael
Andras × Vishnu
Ara Mitama × Yoshitsune
Xiezhai × Baal Zebul
Leanan Sidhe × Skadi
Alraune × Raphael
Dis × Abaddon
Samael × Kingu
Fortuna × Anubis
Fortuna × Hariti
Neko Shogun × Mara
Pyro Jack × Mara
Ganga × Atropos
Ares × Masakado
Hua Po × Masakado
High Pixie × Norn
Ame-no-Uzume × Satan
Titan × Shiva
Izanagi × Lucifer
Seiryu × Girimehkala
Kushinada-Hime × Pabilsag
Alraune × Suzaku
Parvati × Ananta
Raja Naga × White Rider
Taotie × Daisoujou
Queen Mab × Alilat
Rakshasa × Alice
Anzu × Shiva
Sylph × Sandalphon
Cu Chulainn × Ganesha
Cu Chulainn × Kali
Mot × Kali
Thoth × Quetzalcoatl
Raja Naga × Anubis
Yamata-no-Orochi × Byakko
Sati × Barong
Nozuchi × Yurlungur
Narcissus × Alice
Narcissus × Michael
King Frost × Kaguya
Shiisaa × Yoshitsune
Ame-no-Uzume × Mahakala
Jack Frost × Shiva
Obariyon × Metatron
Mot × Quetzalcoatl
Gabriel × Raphael
Hanuman × Abaddon
Genbu × Sui-Ki
Black Frost × Anubis
Taotie × Jinn
Kusi Mitama × Masakado
Titania × Ishtar
Legion × Satan
Yomotsu-Shikome × Ardha
Cu Chulainn × Cerberus
Fuu-Ki × Abaddon
Triglav × Abaddon
Flauros × Mara
Taotie × Siegfried
Gorgon × Cybele
Yamata-no-Orochi × Cybele
Ose × Trumpeter
Sati × Trumpeter
Unicorn × Masakado
Nozuchi × Ishtar
Matador × Kaguya
Narcissus × Odin
Rakshasa × Yoshitsune
Ara Mitama × Shiva
Kikuri-Hime × Lachesis
Leanan Sidhe × Sui-Ki
Okuninushi × Kingu
Samael × Siegfried
Setanta × Lakshmi
Mithra × Seth
Oni × Masakado
Kaiwan × Yoshitsune
Ghoul × Zaou-Gongen
Cu Chulainn × Kin-Ki
Hokuto Seikun × Abaddon
Hanuman × White Rider
Taotie × Thor
Kusi Mitama × Alice
Nozuchi × Vishnu
Ares × Yoshitsune
Hua Po × Yoshitsune
Narcissus × Satan
Nigi Mitama × Baal Zebul
Xiezhai × Sandalphon
Yomotsu-Shikome × Lucifer
Girimehkala × Raphael
Dis × Mara
Samael × Lakshmi
Undine × Seth
Neko Shogun × Masakado
Pyro Jack × Masakado
Ganga × Norn
Rakshasa × Mahakala
Shiisaa × Shiva
Ame-no-Uzume × Metatron
Pabilsag × Quetzalcoatl
Girimehkala × Suzaku
Rangda × Abaddon
Kushinada-Hime × White Rider
Leanan Sidhe × Mother Harlot
Parvati × Atropos
Raja Naga × Barong
Fortuna × Trumpeter
Taotie × Kartikeya
Oni × Alice
Queen Mab × Baal Zebul
Narcissus × Mahakala
Cu Chulainn × Garuda
Thoth × Kingu
Clotho × Anubis
Kushinada-Hime × Anubis
Clotho × Hariti
Alraune × Byakko
Yamata-no-Orochi × Yurlungur
Undine × Alilat
Sati × Alice
Ose × Michael
Sati × Michael
Kusi Mitama × Yoshitsune
Rakshasa × Shiva
Obariyon × Ardha
Seiryu × Sui-Ki
Mot × Kingu
Hanuman × Mara
Raja Naga × Trumpeter
Taotie × Surt
Unicorn × Yoshitsune
Queen Mab × Isis
Kaiwan × Shiva
Legion × Metatron
Mokoi × Zaou-Gongen
Skadi × Raphael
Ganesha × Abaddon
Kali × Abaddon
Decarabia × Anubis
Fuu-Ki × Mara
Triglav × Mara
Alraune × Cybele
Black Frost × Trumpeter
Flauros × Masakado
Fortuna × Tzitzimitl
Taotie × Hachiman
Gorgon × Ishtar
Yamata-no-Orochi × Ishtar
Sati × Odin
Oni × Yoshitsune
Ares × Shiva
Hua Po × Shiva
Kikuri-Hime × Ananta
Cu Chulainn × Daisoujou
Okuninushi × Lakshmi
Kusi Mitama × Mahakala
Obariyon × Lucifer
Cerberus × Abaddon
Hokuto Seikun × Mara
Taotie × Atavaka
Fortuna × Michael
Yamata-no-Orochi × Vishnu
Neko Shogun × Yoshitsune
Pyro Jack × Yoshitsune
Ose × Satan
Sati × Satan
Narcissus × Metatron
Nigi Mitama × Sandalphon
Kali × White Rider
Cu Chulainn × Jinn
Gabriel × Cybele
Genbu × Seth
Dis × Masakado
Setanta × Kaguya
Mithra × Baal Zebul
Oni × Mahakala
Kusi Mitama × Shiva
Ame-no-Uzume × Ardha
Kin-Ki × Abaddon
Pabilsag × Kingu
Quetzalcoatl × White Rider
Rangda × Mara
Cu Chulainn × Siegfried
Mot × Siegfried
Kushinada-Hime × Barong
Raja Naga × Alice
Raja Naga × Michael
Parvati × Norn
Sati × Mahakala
Unicorn × Shiva
Queen Mab × Sandalphon
Raphael × Sui-Ki
Lachesis × Anubis
Quetzalcoatl × Anubis
Lachesis × Hariti
Girimehkala × Byakko
Thoth × Lakshmi
Leanan Sidhe × Seth
Alraune × Yurlungur
Orthrus × Vasuki
Black Frost × Michael
Samael × Kaguya
Taotie × Saturnus
Undine × Baal Zebul
Oni × Shiva
Suzaku × Sui-Ki
Cu Chulainn × Thor
Mot × Lakshmi
Clotho × Trumpeter
Kushinada-Hime × Trumpeter
Hanuman × Masakado
Raja Naga × Odin
Flauros × Yoshitsune
Fortuna × Satan
Taotie × Kohryu
Legion × Ardha
Ame-no-Uzume × Lucifer
Yatsufusa × Hell Biker
Yatsufusa × Vasuki
Orthrus × Attis
Hell Biker × Vasuki
```

### Garuda — Lv. 57, Star — 128 normal recipes
VelvetCalc easiest-pair reference: Kali + Lachesis

```text
Cu Chulainn × Suzaku
Thoth × Abaddon
Hanuman × Ananta
Leanan Sidhe × Ananta
Leanan Sidhe × White Rider
Alraune × Hariti
Hitokoto-Nushi × Anubis
Black Frost × Mara
Samael × Cybele
Taotie × Barong
Mothman × Trumpeter
Pyro Jack × Seth
Mithra × Masakado
Ose × Masakado
Incubus × Alice
Kusi Mitama × Norn
Queen Mab × Yoshitsune
Ippon-Datara × Metatron
Jack Frost × Sandalphon
Kali × Lachesis
Decarabia × Abaddon
Legion × Shiva
Sarasvati × Sandalphon
Seiryu × Abaddon
Cu Chulainn × Shiki-Ouji
Gabriel × Ananta
Succubus × White Rider
Genbu × Mara
Undine × Masakado
Oni × Norn
Lamia × Satan
Hua Po × Baal Zebul
King Frost × Shiva
Lachesis × Skadi
Alraune × Jinn
Okuninushi × Mara
Setanta × Masakado
Yamata-no-Orochi × Surt
Queen Mab × Mahakala
Nigi Mitama × Shiva
Lachesis × Raphael
Rangda × Sui-Ki
Clotho × Mother Harlot
Leanan Sidhe × Mara
Samael × Belial
Taotie × Yurlungur
Yamata-no-Orochi × Tzitzimitl
Kikuri-Hime × Sui-Ki
Parvati × Seth
Fortuna × Alilat
Undine × Alice
Mothman × Michael
Undine × Norn
Nozuchi × Mada
Queen Mab × Shiva
Matador × Beelzebub
Pabilsag × Abaddon
Fortuna × Ishtar
Taotie × Ishtar
Gorgon × Norn
Mithra × Yoshitsune
Ose × Yoshitsune
Ganga × Baal Zebul
Incubus × Mahakala
Nozuchi × Scathach
High Pixie × Sandalphon
Kurama Tengu × Anubis
Girimehkala × Hariti
Mot × Belphegor
Thoth × Mara
Clotho × Siegfried
Hanuman × Atropos
Leanan Sidhe × Atropos
Dis × Seth
Black Frost × Masakado
Samael × Ishtar
Ippon-Datara × Ardha
Raphael × Abaddon
Kali × Ananta
Cu Chulainn × Byakko
Decarabia × Mara
Clotho × Cybele
Hitokoto-Nushi × Trumpeter
Taotie × Vishnu
Undine × Yoshitsune
Suzaku × Abaddon
Seiryu × Mara
Gabriel × Atropos
Genbu × Masakado
Pazuzu × Alice
Taotie × Odin
Setanta × Yoshitsune
Mothman × Satan
Pyro Jack × Baal Zebul
Lamia × Metatron
Hua Po × Sandalphon
Skadi × Ananta
Girimehkala × Jinn
Cu Chulainn × Cybele
Cu Chulainn × Loki
Mot × Cybele
Alraune × Surt
Okuninushi × Masakado
Ippon-Datara × Lucifer
Abaddon × Shiki-Ouji
Raphael × Ananta
Lilith × White Rider
Raphael × White Rider
Lachesis × Mother Harlot
Cu Chulainn × Barong
Leanan Sidhe × Masakado
Alraune × Tzitzimitl
Undine × Mahakala
Mithra × Shiva
Ose × Shiva
Yamata-no-Orochi × Mada
Pabilsag × Mara
Hitokoto-Nushi × Michael
Black Frost × Yoshitsune
Yamata-no-Orochi × Scathach
Undine × Shiva
Ganga × Sandalphon
Ganesha × Kartikeya
Fuu-Ki × Saturnus
Neko Shogun × Helel
Ganesha × Saturnus
Fuu-Ki × Helel
Kartikeya × Saturnus
```

### Sui-Ki — Lv. 57, Moon — 212 normal recipes
VelvetCalc easiest-pair reference: Narasimha + Ganesha

```text
Hokuto Seikun × Quetzalcoatl
Kushinada-Hime × Cerberus
Fuu-Ki × Tam Lin
Triglav × Lilith
Hitokoto-Nushi × Kumbhanda
Unicorn × Kartikeya
Queen Mab × Vasuki
Shiisaa × Saturnus
Kikuri-Hime × Yatsufusa
Kurama Tengu × Yatsufusa
Narasimha × Ganesha
Mot × Pabilsag
Thoth × Skadi
Hitokoto-Nushi × Taowu
Yatagarasu × Garuda
Raja Naga × Daisoujou
Pale Rider × Nebiros
Makami × Tzitzimitl
Lamia × Vasuki
Berith × Ongyo-Ki
Cu Sith × Helel
Decarabia × Skadi
Thoth × Lilith
Succubus × Kin-Ki
Leanan Sidhe × Taowu
Dis × Hariti
Orthrus × Hariti
Black Frost × Mother Harlot
Gorgon × Loki
Neko Shogun × Melchizedek
Gdon × Kartikeya
Ganga × Surt
Makami × Ishtar
Kaiwan × Sraosha
Matador × Odin
Archangel × Helel
Throne × Ganesha
Okuninushi × White Rider
Parvati × Jinn
Gorgon × Barong
Mothman × Hell Biker
Undine × Hell Biker
Vetala × Futsunushi
Ara Mitama × Beelzebub
Ippon-Datara × Attis
Sarasvati × Attis
Gabriel × Shiki-Ouji
Virtue × Kartikeya
Neko Shogun × Horus
Ganga × Vasuki
Incubus × Atavaka
Makami × Arahabaki
Take-Minakata × Arahabaki
Titania × Odin
Kaiwan × Kohryu
Narcissus × Kohryu
High Pixie × Mada
King Frost × Mahakala
Legion × Isis
Fuu-Ki × Uriel
Okuninushi × Mother Harlot
Samael × Barong
Flauros × Lakshmi
Mothman × Seiten Taisei
Ose × Alilat
Sati × Hachiman
Kaiwan × Suparna
King Frost × Isis
Yomotsu-Ikusa × Scathach
Ganesha × Cerberus
Yatsufusa × Raphael
Baphomet × Niddhoggr
Hokuto Seikun × Garuda
Okuninushi × Belphegor
Orthrus × Nebiros
Pazuzu × Barong
Pazuzu × Thor
Setanta × Belial
Neko Shogun × Hachiman
Pyro Jack × Tzitzimitl
Incubus × Odin
Power × Saturnus
Gurr × Ongyo-Ki
Anzu × Helel
Quetzalcoatl × Cerberus
Pabilsag × Skadi
Ganesha × Tam Lin
Kurama Tengu × Kumbhanda
Hokuto Seikun × Kingu
Thoth × White Rider
Fuu-Ki × Daisoujou
Hitokoto-Nushi × Chernobog
Loa × Nebiros
Orthrus × Cybele
Parvati × Hell Biker
Flauros × Kartikeya
Unicorn × Kaguya
Lamia × Magatsu-Izanagi
King Frost × Beelzebub
Pabilsag × Lilith
Yatsufusa × Niddhoggr
Kikuri-Hime × Taowu
Kurama Tengu × Taowu
Narasimha × Garuda
Kushinada-Hime × Daisoujou
Triglav × Belphegor
Fuu-Ki × Jatayu
Setanta × Alilat
Mothman × Vasuki
Undine × Vasuki
Unicorn × Saturnus
Hua Po × Scathach
High Pixie × Attis
Yomotsu-Ikusa × Ongyo-Ki
Thoth × Mother Harlot
Dominion × Kartikeya
Throne × Garuda
Rangda × Hariti
Decarabia × Mother Harlot
Thoth × Belphegor
Parvati × Surt
Setanta × Alice
Neko Shogun × Sraosha
Gdon × Saturnus
Makami × Scathach
Ares × Beelzebub
Principality × Helel
Lilith × Kin-Ki
Hitokoto-Nushi × Hell Biker
Yatagarasu × Kartikeya
Raja Naga × Hachiman
Pale Rider × Arahabaki
Sati × Kohryu
Ganga × Mada
Queen Mab × Attis
Phoenix × Helel
Skadi × Shiki-Ouji
Ganesha × Uriel
Yatsufusa × Hariti
Gabriel × Loki
Leanan Sidhe × Hell Biker
Black Frost × Alilat
Parvati × Vasuki
Gorgon × Odin
Virtue × Saturnus
Neko Shogun × Kohryu
Incubus × Futsunushi
Lamia × Attis
Shiisaa × Helel
Raphael × Taowu
Cerberus × Garuda
Pabilsag × White Rider
Gabriel × Barong
Succubus × Barong
Succubus × Thor
Fuu-Ki × Melchizedek
Okuninushi × Belial
Hitokoto-Nushi × Seiten Taisei
Dis × Tzitzimitl
Orthrus × Tzitzimitl
Pazuzu × Atavaka
Neko Shogun × Suparna
Makami × Ongyo-Ki
Take-Minakata × Ongyo-Ki
Kumbhanda × Niddhoggr
Tam Lin × Garuda
Cerberus × Kingu
Ganesha × Daisoujou
Kurama Tengu × Chernobog
Kikuri-Hime × Jinn
Baphomet × Nebiros
Hokuto Seikun × Lakshmi
Orthrus × Ishtar
Flauros × Kaguya
Samael × Odin
Mothman × Magatsu-Izanagi
Ose × Isis
Kaiwan × Asura
Niddhoggr × Taowu
Quetzalcoatl × Daisoujou
Pabilsag × Mother Harlot
Ganesha × Jatayu
Mot × Barong
Triglav × Belial
Fuu-Ki × Horus
Okuninushi × Alilat
Pazuzu × Odin
Flauros × Saturnus
Pyro Jack × Scathach
Ganga × Attis
Pabilsag × Belphegor
Yatsufusa × Nebiros
Hokuto Seikun × Kartikeya
Hitokoto-Nushi × Vasuki
Orthrus × Arahabaki
Setanta × Mahakala
Yatsufusa × Cybele
Thoth × Belial
Fuu-Ki × Hachiman
Leanan Sidhe × Vasuki
Okuninushi × Alice
Loa × Arahabaki
Dominion × Saturnus
Raja Naga × Kohryu
Setanta × Isis
Girimehkala × Seth
Alraune × Baal Zebul
Yamata-no-Orochi × Sandalphon
Girimehkala × Baal Zebul
Alraune × Sandalphon
Girimehkala × Sandalphon
Seth × Baal Zebul
```

### Uriel — Lv. 58, Justice — 207 normal recipes
VelvetCalc easiest-pair reference: Girimehkala + Kali

```text
Kurama Tengu × Ganesha
Girimehkala × Kali
Kikuri-Hime × Kali
Baphomet × Pabilsag
Thoth × Raphael
Gabriel × Kin-Ki
Fuu-Ki × Niddhoggr
Triglav × Niddhoggr
Hitokoto-Nushi × Garuda
Parvati × Belphegor
Setanta × Cybele
Undine × Barong
Undine × Lakshmi
Mothman × Thor
Oni × Seth
Incubus × Tzitzimitl
Kusi Mitama × Tzitzimitl
Lamia × Atavaka
Titania × Atavaka
Ares × Arahabaki
Vetala × Scathach
Yaksini × Futsunushi
Ippon-Datara × Beelzebub
Sarasvati × Beelzebub
Titan × Sandalphon
Orobas × Zaou-Gongen
Rangda × Skadi
Succubus × Niddhoggr
Hanuman × Sui-Ki
Dis × Mother Harlot
Flauros × Nebiros
Pale Rider × Barong
Gorgon × Thor
Oni × Surt
Incubus × Vasuki
Queen Mab × Kaguya
Queen Mab × Odin
King Frost × Magatsu-Izanagi
Kurama Tengu × Cerberus
Hokuto Seikun × Niddhoggr
Thoth × Kumbhanda
Succubus × Taowu
Leanan Sidhe × Kingu
Orthrus × Belphegor
Pazuzu × Nebiros
Parvati × Siegfried
Mothman × Kartikeya
Oni × Tzitzimitl
Rakshasa × Baal Zebul
Ara Mitama × Ongyo-Ki
Kikuri-Hime × Lilith
Kurama Tengu × Lilith
Hanuman × Hariti
Hitokoto-Nushi × Daisoujou
Raja Naga × Cybele
Mothman × Belial
Incubus × Arahabaki
Take-Minakata × Odin
Lamia × Saturnus
Rakshasa × Mada
Vetala × Attis
Vetala × Ongyo-Ki
Saki Mitama × Zaou-Gongen
Yatsufusa × Lilith
Kurama Tengu × Kin-Ki
Hitokoto-Nushi × Belphegor
Dis × Siegfried
Setanta × Seiten Taisei
Pyro Jack × Alilat
Sati × Ishtar
Unicorn × Arahabaki
Lamia × Kohryu
Rakshasa × Scathach
Succubus × Hariti
Triglav × Mother Harlot
Okuninushi × Chernobog
Pazuzu × Hell Biker
Gorgon × Surt
Mothman × Hachiman
High Pixie × Beelzebub
Yomotsu-Ikusa × Beelzebub
Shiisaa × Ongyo-Ki
Pabilsag × Raphael
Quetzalcoatl × Raphael
Hanuman × Jinn
Alraune × Siegfried
Titania × Mada
Ares × Isis
Hua Po × Isis
Ippon-Datara × Helel
Ganesha × Niddhoggr
Kurama Tengu × Garuda
Okuninushi × Cybele
Loa × Barong
Parvati × Belial
Setanta × Ishtar
Mothman × Atavaka
Neko Shogun × Arahabaki
Kusi Mitama × Baal Zebul
Skadi × Kin-Ki
Pabilsag × Kumbhanda
Gabriel × Jinn
Fuu-Ki × Nebiros
Triglav × Nebiros
Hitokoto-Nushi × Thor
Gorgon × Atavaka
Kusi Mitama × Mada
Lamia × Futsunushi
Titania × Futsunushi
Kaiwan × Ongyo-Ki
Jack Frost × Zaou-Gongen
Cerberus × Niddhoggr
Kali × Sui-Ki
Rangda × Mother Harlot
Thoth × Chernobog
Succubus × Nebiros
Leanan Sidhe × Barong
Leanan Sidhe × Lakshmi
Orthrus × Belial
Pazuzu × Tzitzimitl
Undine × Kaguya
Undine × Odin
Oni × Baal Zebul
Incubus × Scathach
Kusi Mitama × Scathach
Lamia × Beelzebub
Ares × Ongyo-Ki
Rakshasa × Sandalphon
Sarasvati × Zaou-Gongen
Lilith × Niddhoggr
Kurama Tengu × Daisoujou
Hokuto Seikun × Nebiros
Kushinada-Hime × Cybele
Hitokoto-Nushi × Kartikeya
Raja Naga × Ishtar
Pazuzu × Vasuki
Pale Rider × Odin
Mothman × Saturnus
Oni × Mada
Makami × Beelzebub
Kin-Ki × Niddhoggr
Lilith × Taowu
Kali × Hariti
Kikuri-Hime × Belphegor
Kurama Tengu × Belphegor
Thoth × Cybele
Gabriel × Thor
Hitokoto-Nushi × Belial
Okuninushi × Seiten Taisei
Dis × Alilat
Flauros × Arahabaki
Mothman × Kohryu
Oni × Scathach
Yatsufusa × Belphegor
Rangda × Siegfried
Succubus × Hell Biker
Hanuman × Seth
Pazuzu × Arahabaki
Ganga × Beelzebub
Incubus × Attis
Incubus × Ongyo-Ki
Andras × Zaou-Gongen
Raphael × Kingu
Girimehkala × Siegfried
Kikuri-Hime × Siegfried
Hanuman × Surt
Hitokoto-Nushi × Hachiman
Setanta × Magatsu-Izanagi
Pyro Jack × Isis
Unicorn × Ongyo-Ki
Niddhoggr × Garuda
Lilith × Hariti
Kali × Jinn
Baphomet × Barong
Hanuman × Tzitzimitl
Okuninushi × Ishtar
Gorgon × Mada
Kusi Mitama × Sandalphon
High Pixie × Zaou-Gongen
Pabilsag × Chernobog
Ganesha × Nebiros
Kurama Tengu × Thor
Thoth × Seiten Taisei
Gabriel × Surt
Triglav × Alilat
Hitokoto-Nushi × Atavaka
Mothman × Futsunushi
Lamia × Helel
Kin-Ki × Mother Harlot
Skadi × Jinn
Succubus × Tzitzimitl
Loa × Odin
Gorgon × Futsunushi
Mothman × Beelzebub
Neko Shogun × Ongyo-Ki
Oni × Sandalphon
Niddhoggr × Daisoujou
Cerberus × Nebiros
Pabilsag × Cybele
Quetzalcoatl × Cybele
Throne × Melchizedek
Kurama Tengu × Kartikeya
Kushinada-Hime × Ishtar
Succubus × Vasuki
Hua Po × Zaou-Gongen
Throne × Sraosha
Melchizedek × Sraosha
```

### Ananta — Lv. 58, Fortune — 4 normal recipes
VelvetCalc easiest-pair reference: Lachesis + Atropos

```text
Lachesis × Atropos
Clotho × Norn
Lachesis × Norn
Atropos × Norn
```

### White Rider — Lv. 58, Death — 526 normal recipes
VelvetCalc easiest-pair reference: Baphomet + Seiryu

```text
Triglav × Yatsufusa
Dis × Raphael
Parvati × Niddhoggr
Flauros × Taowu
Mothman × Hariti
Ganga × Nebiros
Makami × Atropos
Makami × Lakshmi
Makami × Thor
Yomotsu-Ikusa × Hachiman
Shiisaa × Ishtar
Shiisaa × Vasuki
Ippon-Datara × Yoshitsune
Obariyon × Scathach
Clotho × Yatsufusa
Kushinada-Hime × Yatsufusa
Orthrus × Kin-Ki
Orthrus × Suzaku
Parvati × Shiki-Ouji
Raja Naga × Shiki-Ouji
Raja Naga × Taowu
Undine × Daisoujou
Mithra × Chernobog
Unicorn × Cybele
Ganga × Loki
Gurr × Vishnu
Xiezhai × Magatsu-Izanagi
Sylph × Attis
Saki Mitama × Ongyo-Ki
Baphomet × Seiryu
Cu Chulainn × Kurama Tengu
Decarabia × Kikuri-Hime
Hokuto Seikun × Yatsufusa
Fuu-Ki × Pabilsag
Leanan Sidhe × Cerberus
Loa × Suzaku
Gorgon × Daisoujou
Queen Mab × Surt
Nigi Mitama × Vasuki
Yomotsu-Ikusa × Atavaka
Yomotsu-Ikusa × Norn
Yaksini × Kohryu
Anzu × Isis
Eligor × Attis
Thoth × Ganesha
Genbu × Kumbhanda
Undine × Jinn
Mothman × Mara
Sati × Loki
Unicorn × Hell Biker
Lamia × Masakado
Queen Mab × Hachiman
Narcissus × Vasuki
High Pixie × Arahabaki
Yomotsu-Ikusa × Vishnu
Legion × Kaguya
Legion × Odin
Berith × Futsunushi
Kikuri-Hime × Kurama Tengu
Seiryu × Yatsufusa
Gabriel × Cerberus
Hitokoto-Nushi × Abaddon
Genbu × Taowu
Black Frost × Kingu
Flauros × Mother Harlot
Pale Rider × Byakko
Pyro Jack × Cybele
Ose × Barong
Ose × Lakshmi
Makami × Yurlungur
Take-Minakata × Yurlungur
Titania × Hachiman
Lamia × Tzitzimitl
Ares × Vasuki
Hua Po × Ishtar
Yomotsu-Ikusa × Kaguya
Ippon-Datara × Scathach
Decarabia × Pabilsag
Decarabia × Quetzalcoatl
Hokuto Seikun × Skadi
Okuninushi × Shiki-Ouji
Orthrus × Ananta
Orthrus × Kingu
Black Frost × Hariti
Neko Shogun × Barong
Mithra × Hell Biker
Sati × Hell Biker
Makami × Hachiman
King Frost × Saturnus
Ippon-Datara × Shiva
Anzu × Attis
Hokuto Seikun × Raphael
Okuninushi × Garuda
Taotie × Nebiros
Setanta × Loki
Kaiwan × Odin
Yomotsu-Ikusa × Kohryu
Xiezhai × Attis
Triglav × Taowu
Orthrus × Daisoujou
Mithra × Seiten Taisei
Unicorn × Alilat
Makami × Atavaka
Makami × Norn
Sarasvati × Ongyo-Ki
Oberon × Helel
Yatsufusa × Lachesis
Yatsufusa × Quetzalcoatl
Rangda × Raphael
Clotho × Taowu
Kushinada-Hime × Shiki-Ouji
Kushinada-Hime × Taowu
Hitokoto-Nushi × Hariti
Parvati × Nebiros
Flauros × Cybele
Unicorn × Ishtar
Unicorn × Vasuki
Makami × Vishnu
Take-Minakata × Vishnu
Nigi Mitama × Magatsu-Izanagi
Shiisaa × Isis
Legion × Scathach
Ame-no-Uzume × Attis
Ara Mitama × Attis
Ganesha × Pabilsag
Yatsufusa × Cerberus
Baphomet × Suzaku
Cu Chulainn × Niddhoggr
Hokuto Seikun × Taowu
Thoth × Shiki-Ouji
Orthrus × Byakko
Parvati × Loki
Raja Naga × Loki
Fortuna × Hell Biker
Setanta × Kartikeya
Ose × Tzitzimitl
Makami × Kaguya
Lamia × Yoshitsune
Queen Mab × Kohryu
Seiryu × Kumbhanda
Thoth × Garuda
Leanan Sidhe × Daisoujou
Loa × Byakko
Genbu × Chernobog
Flauros × Hell Biker
Mothman × Masakado
Undine × Surt
Mithra × Vasuki
Sati × Vasuki
Ganga × Arahabaki
Titania × Kohryu
Yomotsu-Ikusa × Futsunushi
Yatsufusa × Kin-Ki
Yatsufusa × Suzaku
Kurama Tengu × Abaddon
Kikuri-Hime × Niddhoggr
Seiryu × Taowu
Hitokoto-Nushi × Mara
Dis × Cybele
Black Frost × Barong
Black Frost × Lakshmi
Raja Naga × Hell Biker
Pale Rider × Yurlungur
Undine × Hachiman
Mothman × Tzitzimitl
Pyro Jack × Ishtar
Makami × Kohryu
Queen Mab × Mada
Shiisaa × Attis
Cerberus × Skadi
Kikuri-Hime × Shiki-Ouji
Decarabia × Kingu
Gabriel × Daisoujou
Leanan Sidhe × Jinn
Orthrus × Atropos
Orthrus × Lakshmi
Orthrus × Thor
Gorgon × Hachiman
High Pixie × Ongyo-Ki
Cerberus × Raphael
Decarabia × Hariti
Hokuto Seikun × Mother Harlot
Okuninushi × Loki
Ose × Kaguya
Ose × Odin
Lamia × Scathach
Nigi Mitama × Attis
Genbu × Hell Biker
Flauros × Alilat
Fortuna × Vasuki
Neko Shogun × Odin
Lamia × Shiva
Narcissus × Attis
Lachesis × Taowu
Pabilsag × Shiki-Ouji
Quetzalcoatl × Shiki-Ouji
Quetzalcoatl × Taowu
Yatsufusa × Ananta
Yatsufusa × Kingu
Kurama Tengu × Hariti
Flauros × Ishtar
Flauros × Vasuki
Pale Rider × Vishnu
Makami × Futsunushi
Ares × Attis
Cerberus × Taowu
Pabilsag × Garuda
Kushinada-Hime × Loki
Fuu-Ki × Barong
Okuninushi × Kartikeya
Genbu × Seiten Taisei
Orthrus × Yurlungur
Black Frost × Tzitzimitl
Raja Naga × Vasuki
Taotie × Arahabaki
Mothman × Yoshitsune
Mithra × Magatsu-Izanagi
Unicorn × Isis
Suzaku × Kumbhanda
Yatsufusa × Daisoujou
Baphomet × Byakko
Seiryu × Chernobog
Cu Chulainn × Nebiros
Hokuto Seikun × Cybele
Thoth × Loki
Triglav × Hell Biker
Loa × Yurlungur
Orthrus × Hachiman
Setanta × Saturnus
Undine × Kohryu
King Frost × Helel
Abaddon × Niddhoggr
Kin-Ki × Taowu
Suzaku × Taowu
Kurama Tengu × Mara
Clotho × Hell Biker
Kushinada-Hime × Hell Biker
Hitokoto-Nushi × Masakado
Dis × Ishtar
Parvati × Arahabaki
Gorgon × Kohryu
Ose × Scathach
Yatsufusa × Byakko
Kikuri-Hime × Nebiros
Rangda × Cybele
Decarabia × Barong
Decarabia × Lakshmi
Hokuto Seikun × Hell Biker
Leanan Sidhe × Surt
Hitokoto-Nushi × Tzitzimitl
Genbu × Vasuki
Orthrus × Atavaka
Orthrus × Norn
Undine × Mada
Unicorn × Attis
Ganga × Ongyo-Ki
Cerberus × Mother Harlot
Skadi × Daisoujou
Kikuri-Hime × Loki
Thoth × Kartikeya
Leanan Sidhe × Hachiman
Orthrus × Vishnu
Black Frost × Kaguya
Black Frost × Odin
Mothman × Scathach
Raphael × Daisoujou
Seiryu × Hell Biker
Loa × Vishnu
Orthrus × Kaguya
Mothman × Shiva
Mithra × Attis
Sati × Attis
Taowu × Ananta
Shiki-Ouji × Kingu
Taowu × Kingu
Niddhoggr × Hariti
Yatsufusa × Atropos
Yatsufusa × Lakshmi
Yatsufusa × Thor
Gabriel × Hachiman
Triglav × Vasuki
Samael × Mahakala
Shiki-Ouji × Hariti
Raphael × Jinn
Pabilsag × Loki
Quetzalcoatl × Loki
Ganesha × Barong
Seiryu × Seiten Taisei
Hokuto Seikun × Alilat
Clotho × Vasuki
Kushinada-Hime × Vasuki
Orthrus × Kohryu
Flauros × Isis
Taowu × Daisoujou
Suzaku × Chernobog
Cerberus × Cybele
Baphomet × Yurlungur
Decarabia × Tzitzimitl
Hokuto Seikun × Ishtar
Hokuto Seikun × Vasuki
Hitokoto-Nushi × Yoshitsune
Okuninushi × Saturnus
Kumbhanda × Byakko
Niddhoggr × Mara
Lachesis × Hell Biker
Quetzalcoatl × Hell Biker
Kurama Tengu × Masakado
Fuu-Ki × Odin
Genbu × Magatsu-Izanagi
Black Frost × Scathach
Fortuna × Attis
Taotie × Ongyo-Ki
Taowu × Byakko
Abaddon × Nebiros
Cerberus × Hell Biker
Pabilsag × Kartikeya
Yatsufusa × Yurlungur
Kurama Tengu × Tzitzimitl
Rangda × Ishtar
Seiryu × Vasuki
Mot × Alice
Leanan Sidhe × Kohryu
Flauros × Attis
Yatsufusa × Hachiman
Cu Chulainn × Arahabaki
Orthrus × Futsunushi
Raja Naga × Attis
Parvati × Ongyo-Ki
Daisoujou × Mother Harlot
Kin-Ki × Hell Biker
Suzaku × Hell Biker
Baphomet × Vishnu
Decarabia × Kaguya
Decarabia × Odin
Thoth × Saturnus
Gabriel × Kohryu
Leanan Sidhe × Mada
Hitokoto-Nushi × Scathach
Taowu × Atropos
Shiki-Ouji × Barong
Shiki-Ouji × Lakshmi
Taowu × Lakshmi
Taowu × Thor
Yatsufusa × Atavaka
Yatsufusa × Norn
Kikuri-Hime × Arahabaki
Hitokoto-Nushi × Shiva
Setanta × Helel
Hariti × Nebiros
Kingu × Loki
Garuda × Barong
Suzaku × Seiten Taisei
Raphael × Surt
Cerberus × Alilat
Skadi × Hachiman
Lachesis × Vasuki
Quetzalcoatl × Vasuki
Yatsufusa × Vishnu
Genbu × Attis
Hariti × Loki
Raphael × Hachiman
Cerberus × Ishtar
Cerberus × Vasuki
Yatsufusa × Kaguya
Kurama Tengu × Yoshitsune
Byakko × Chernobog
Daisoujou × Cybele
Ananta × Hell Biker
Kingu × Hell Biker
Kumbhanda × Yurlungur
Niddhoggr × Masakado
Ganesha × Odin
Seiryu × Magatsu-Izanagi
Mot × Mahakala
Hokuto Seikun × Isis
Mara × Nebiros
Taowu × Yurlungur
Niddhoggr × Tzitzimitl
Kin-Ki × Vasuki
Suzaku × Vasuki
Yatsufusa × Kohryu
Decarabia × Scathach
Triglav × Attis
Jinn × Cybele
Daisoujou × Hell Biker
Taowu × Hachiman
Shiki-Ouji × Tzitzimitl
Pabilsag × Saturnus
Clotho × Attis
Kushinada-Hime × Attis
Kurama Tengu × Scathach
Hokuto Seikun × Attis
Byakko × Hell Biker
Taowu × Atavaka
Taowu × Norn
Abaddon × Arahabaki
Kumbhanda × Vishnu
Skadi × Kohryu
Kurama Tengu × Shiva
Cu Chulainn × Ongyo-Ki
Okuninushi × Helel
Loki × Barong
Loki × Lakshmi
Ananta × Vasuki
Kingu × Vasuki
Taowu × Vishnu
Raphael × Kohryu
Yatsufusa × Futsunushi
Seiryu × Attis
Byakko × Seiten Taisei
Daisoujou × Alilat
Mother Harlot × Hachiman
Shiki-Ouji × Kaguya
Taowu × Kaguya
Shiki-Ouji × Odin
Niddhoggr × Yoshitsune
Kikuri-Hime × Ongyo-Ki
Atropos × Hell Biker
Lakshmi × Hell Biker
Thor × Hell Biker
Chernobog × Yurlungur
Daisoujou × Ishtar
Daisoujou × Vasuki
Garuda × Odin
Suzaku × Magatsu-Izanagi
Raphael × Mada
Cerberus × Isis
Barong × Kartikeya
Nebiros × Masakado
Hariti × Arahabaki
Taowu × Kohryu
Thoth × Helel
Cybele × Surt
Nebiros × Tzitzimitl
Byakko × Vasuki
Jinn × Ishtar
Lachesis × Attis
Quetzalcoatl × Attis
Cybele × Hachiman
Loki × Tzitzimitl
Niddhoggr × Scathach
Cerberus × Attis
Hell Biker × Yurlungur
Mara × Arahabaki
Chernobog × Vishnu
Shiki-Ouji × Scathach
Niddhoggr × Shiva
Hell Biker × Hachiman
Atropos × Vasuki
Lakshmi × Vasuki
Thor × Vasuki
Mother Harlot × Kohryu
Taowu × Futsunushi
Kin-Ki × Attis
Suzaku × Attis
Seiten Taisei × Yurlungur
Abaddon × Ongyo-Ki
Hell Biker × Atavaka
Hell Biker × Norn
Loki × Kaguya
Loki × Odin
Nebiros × Yoshitsune
Pabilsag × Helel
Hell Biker × Vishnu
Byakko × Magatsu-Izanagi
Daisoujou × Isis
Alilat × Hachiman
Surt × Ishtar
Yurlungur × Vasuki
Hell Biker × Kaguya
Barong × Saturnus
Cybele × Kohryu
Ananta × Attis
Kingu × Attis
Hachiman × Ishtar
Hachiman × Vasuki
Seiten Taisei × Vishnu
Kartikeya × Odin
Hariti × Ongyo-Ki
Masakado × Arahabaki
Hell Biker × Kohryu
Cybele × Mada
Nebiros × Scathach
Daisoujou × Attis
Vasuki × Atavaka
Vasuki × Norn
Tzitzimitl × Arahabaki
Loki × Scathach
Nebiros × Shiva
Vasuki × Vishnu
Byakko × Attis
Mara × Ongyo-Ki
Vasuki × Kaguya
Alilat × Kohryu
Yurlungur × Magatsu-Izanagi
Hell Biker × Futsunushi
Ishtar × Kohryu
Vasuki × Kohryu
Atropos × Attis
Lakshmi × Attis
Thor × Attis
Arahabaki × Yoshitsune
Odin × Saturnus
Ishtar × Mada
Hachiman × Isis
Vishnu × Magatsu-Izanagi
Alice × Mahakala
Vasuki × Futsunushi
Yurlungur × Attis
Masakado × Ongyo-Ki
Arahabaki × Scathach
Hachiman × Attis
Tzitzimitl × Ongyo-Ki
Barong × Helel
Arahabaki × Shiva
Atavaka × Attis
Norn × Attis
Kohryu × Isis
Vishnu × Attis
Kaguya × Attis
Yoshitsune × Ongyo-Ki
Kohryu × Attis
Scathach × Ongyo-Ki
Odin × Helel
Futsunushi × Attis
Shiva × Ongyo-Ki
```

### Kingu — Lv. 58, Aeon — 4 normal recipes
VelvetCalc easiest-pair reference: Quetzalcoatl + Lakshmi

```text
Quetzalcoatl × Lakshmi
Kushinada-Hime × Kaguya
Quetzalcoatl × Kaguya
Lakshmi × Kaguya
```

### Hariti — Lv. 59, Priestess — 294 normal recipes
VelvetCalc easiest-pair reference: Hokuto Seikun + Lachesis

```text
Baphomet × Yatsufusa
Hokuto Seikun × Lachesis
Clotho × Cerberus
Succubus × Skadi
Alraune × Abaddon
Okuninushi × Niddhoggr
Loa × Shiki-Ouji
Loa × Taowu
Orthrus × Sui-Ki
Fortuna × Jatayu
Yamata-no-Orochi × Mara
Gdon × Atropos
Sati × Atropos
Gdon × Lakshmi
Nozuchi × Masakado
Narcissus × Norn
Yomotsu-Ikusa × Sraosha
Mokoi × Attis
Girimehkala × Yatsufusa
Clotho × Tam Lin
Gabriel × Lilith
Gabriel × Tam Lin
Kushinada-Hime × Tam Lin
Alraune × Taowu
Orthrus × Uriel
Orthrus × White Rider
Pazuzu × Mother Harlot
Setanta × Nebiros
Virtue × Cybele
Throne × Yatsufusa
Narasimha × Lachesis
Narasimha × Quetzalcoatl
Yatagarasu × Ananta
Yatagarasu × Kingu
Raja Naga × Jatayu
Pale Rider × Loki
Mothman × Barong
Incubus × Alilat
Power × Ishtar
Nozuchi × Vasuki
Power × Vasuki
Take-Minakata × Vasuki
Titania × Michael
Legion × Magatsu-Izanagi
Andras × Mahakala
Vetala × Isis
Mokoi × Sandalphon
Kurama Tengu × Pabilsag
Narasimha × Skadi
Alraune × White Rider
Virtue × Hell Biker
Undine × Melchizedek
Sati × Horus
Ose × Seiten Taisei
Makami × Alice
Nozuchi × Alice
Queen Mab × Sraosha
Yomotsu-Ikusa × Baal Zebul
Yomotsu-Ikusa × Magatsu-Izanagi
Phoenix × Isis
Yaksini × Beelzebub
Berith × Sandalphon
Senri × Ardha
Thoth × Niddhoggr
Leanan Sidhe × Uriel
Yatagarasu × Mother Harlot
Black Frost × Chernobog
Fortuna × Lakshmi
Pale Rider × Hell Biker
Yamata-no-Orochi × Hell Biker
Lamia × Odin
Yomotsu-Ikusa × Mahakala
Andras × Shiva
Decarabia × Kumbhanda
Orthrus × Chernobog
Flauros × Atropos
Gorgon × Trumpeter
Gdon × Alilat
Unicorn × Norn
Makami × Sraosha
Matador × Baal Zebul
Narcissus × Suparna
Principality × Attis
Yaksini × Metatron
Lachesis × Quetzalcoatl
Throne × Raphael
Mot × Taowu
Kushinada-Hime × Ananta
Clotho × Kingu
Dominion × Cybele
Raja Naga × Atropos
Samael × Hell Biker
Gorgon × Belial
Gorgon × Horus
Nozuchi × Yoshitsune
Titania × Satan
Andras × Attis
Gurr × Attis
Senri × Lucifer
Lachesis × Cerberus
Girimehkala × Abaddon
Baphomet × Shiki-Ouji
Baphomet × Taowu
Cu Chulainn × Sui-Ki
Mot × Sui-Ki
Hokuto Seikun × Ananta
Gabriel × Anubis
Alraune × Mara
Fortuna × Horus
Taotie × Seth
Yamata-no-Orochi × Masakado
Gdon × Norn
Sati × Norn
Titania × Suparna
Lachesis × Tam Lin
Quetzalcoatl × Tam Lin
Yatsufusa × Kumbhanda
Girimehkala × Taowu
Clotho × Daisoujou
Succubus × Mother Harlot
Okuninushi × Nebiros
Loa × Loki
Dominion × Hell Biker
Samael × Seth
Virtue × Ishtar
Virtue × Vasuki
Makami × Baal Zebul
Makami × Magatsu-Izanagi
King Frost × Ongyo-Ki
Ame-no-Uzume × Asura
Yaksini × Asura
Skadi × Lilith
Skadi × Tam Lin
Throne × Taowu
Narasimha × Ananta
Narasimha × Kingu
Gabriel × Belphegor
Clotho × Jatayu
Gabriel × Jatayu
Kushinada-Hime × Jatayu
Yatagarasu × Atropos
Yatagarasu × Lakshmi
Orthrus × Melchizedek
Raja Naga × Horus
Fortuna × Hachiman
Pale Rider × Vasuki
Yamata-no-Orochi × Vasuki
Gdon × Kaguya
Makami × Mahakala
Nozuchi × Mahakala
Pabilsag × Niddhoggr
Yatsufusa × Sui-Ki
Girimehkala × White Rider
Hitokoto-Nushi × Barong
Loa × Hell Biker
Black Frost × Seiten Taisei
Yamata-no-Orochi × Alice
Gorgon × Michael
Matador × Attis
Yomotsu-Ikusa × Sandalphon
Yatsufusa × Uriel
Yatsufusa × White Rider
Narasimha × Mother Harlot
Alraune × Hell Biker
Orthrus × Seiten Taisei
Orthrus × Seth
Pazuzu × Alilat
Samael × Vasuki
Setanta × Arahabaki
Mothman × Odin
Undine × Sraosha
Incubus × Isis
Nozuchi × Shiva
Titania × Beelzebub
Decarabia × Chernobog
Thoth × Nebiros
Leanan Sidhe × Melchizedek
Flauros × Norn
Ose × Magatsu-Izanagi
Sati × Suparna
Matador × Sandalphon
Yaksini × Ardha
Quetzalcoatl × Ananta
Lachesis × Kingu
Kushinada-Hime × Atropos
Clotho × Lakshmi
Dominion × Ishtar
Dominion × Vasuki
Raja Naga × Norn
Fortuna × Kaguya
Yamata-no-Orochi × Yoshitsune
Nozuchi × Attis
Power × Attis
Take-Minakata × Attis
Titania × Metatron
Cerberus × Ananta
Girimehkala × Mara
Hokuto Seikun × Atropos
Alraune × Masakado
Yatagarasu × Alilat
Gorgon × Satan
Gdon × Isis
Narcissus × Asura
Kumbhanda × Shiki-Ouji
Kumbhanda × Taowu
Tam Lin × Ananta
Tam Lin × Kingu
Raphael × Uriel
Skadi × Anubis
Lachesis × Daisoujou
Yatsufusa × Chernobog
Baphomet × Loki
Gabriel × Trumpeter
Loa × Vasuki
Orthrus × Alice
Fortuna × Kohryu
Gorgon × Suparna
Makami × Sandalphon
Yaksini × Lucifer
Abaddon × Sui-Ki
Lachesis × Jatayu
Quetzalcoatl × Jatayu
Narasimha × Atropos
Narasimha × Lakshmi
Mot × Hell Biker
Gabriel × Belial
Clotho × Horus
Gabriel × Horus
Kushinada-Hime × Horus
Alraune × Vasuki
Yatagarasu × Norn
Taotie × Baal Zebul
Fortuna × Suparna
Yamata-no-Orochi × Mahakala
Titania × Asura
Taowu × Sui-Ki
Lilith × Mother Harlot
Tam Lin × Mother Harlot
Skadi × Belphegor
Skadi × Jatayu
Throne × Cybele
Kurama Tengu × Barong
Baphomet × Hell Biker
Alraune × Alice
Orthrus × Sraosha
Samael × Baal Zebul
Taowu × Uriel
Taowu × White Rider
Pabilsag × Nebiros
Girimehkala × Hell Biker
Cu Chulainn × Seth
Decarabia × Seiten Taisei
Mot × Seth
Succubus × Alilat
Clotho × Hachiman
Okuninushi × Arahabaki
Yatagarasu × Kaguya
Raja Naga × Suparna
Yamata-no-Orochi × Shiva
Sui-Ki × White Rider
Throne × Hell Biker
Yatsufusa × Melchizedek
Hitokoto-Nushi × Odin
Black Frost × Magatsu-Izanagi
Gorgon × Beelzebub
Virtue × Attis
Ananta × Kingu
Quetzalcoatl × Atropos
Lachesis × Lakshmi
Gabriel × Michael
Kushinada-Hime × Norn
Leanan Sidhe × Sraosha
Alraune × Yoshitsune
Orthrus × Baal Zebul
Orthrus × Magatsu-Izanagi
Pazuzu × Isis
Parvati × Scathach
Pale Rider × Attis
Yamata-no-Orochi × Attis
Setanta × Ongyo-Ki
Titania × Ardha
Cerberus × Atropos
Yatsufusa × Seiten Taisei
Yatsufusa × Seth
Girimehkala × Masakado
Narasimha × Alilat
Mot × Vasuki
Hokuto Seikun × Norn
Orthrus × Mahakala
Gorgon × Metatron
Sati × Asura
Kikuri-Hime × Tzitzimitl
Kikuri-Hime × Scathach
Tzitzimitl × Scathach
```

### Anubis — Lv. 59, Judgement — 2 normal recipes
VelvetCalc easiest-pair reference: Michael + Satan

```text
Trumpeter × Michael
Michael × Satan
```

### Mother Harlot — Lv. 60, Empress — 195 normal recipes
VelvetCalc easiest-pair reference: Quetzalcoatl + Suzaku

```text
Baphomet × Garuda
Thoth × Hariti
Hanuman × Chernobog
Alraune × Nebiros
Orthrus × Barong
Flauros × Seth
Samael × Horus
Setanta × Hachiman
Yamata-no-Orochi × Hachiman
Setanta × Tzitzimitl
Sati × Vishnu
Lamia × Mada
King Frost × Attis
Quetzalcoatl × Suzaku
Ganesha × Kumbhanda
Kali × Kumbhanda
Kurama Tengu × Sui-Ki
Seiryu × Kingu
Narasimha × White Rider
Thoth × Daisoujou
Fuu-Ki × Chernobog
Genbu × Lakshmi
Black Frost × Kartikeya
Pazuzu × Seth
Setanta × Vasuki
Mothman × Norn
Pyro Jack × Arahabaki
Mithra × Kaguya
Incubus × Baal Zebul
Kusi Mitama × Magatsu-Izanagi
Yomotsu-Ikusa × Metatron
Shiisaa × Sandalphon
Berith × Ardha
Lachesis × Niddhoggr
Ganesha × Shiki-Ouji
Ganesha × Taowu
Yatsufusa × Garuda
Kurama Tengu × Ananta
Kushinada-Hime × Byakko
Leanan Sidhe × Loki
Hitokoto-Nushi × Atropos
Orthrus × Kartikeya
Orthrus × Trumpeter
Raja Naga × Yurlungur
Ose × Saturnus
Unicorn × Baal Zebul
Kaiwan × Attis
Pabilsag × Taowu
Mot × Jatayu
Clotho × Nebiros
Fuu-Ki × Loki
Okuninushi × Hell Biker
Loa × Kartikeya
Yamata-no-Orochi × Arahabaki
Oni × Magatsu-Izanagi
Hua Po × Ongyo-Ki
Gurr × Helel
Yatsufusa × Anubis
Girimehkala × Daisoujou
Fortuna × Arahabaki
Nozuchi × Beelzebub
Legion × Helel
Berith × Lucifer
Raphael × Shiki-Ouji
Cerberus × Sui-Ki
Girimehkala × Belphegor
Fuu-Ki × Hell Biker
Alraune × Belial
Hitokoto-Nushi × Seth
Black Frost × Ishtar
Pale Rider × Saturnus
Neko Shogun × Magatsu-Izanagi
Gdon × Mahakala
Nozuchi × Ongyo-Ki
Yomotsu-Ikusa × Helel
Lilith × Sui-Ki
Pabilsag × Hariti
Kurama Tengu × Jinn
Baphomet × Siegfried
Rangda × Nebiros
Decarabia × Cybele
Hokuto Seikun × Barong
Hanuman × Seiten Taisei
Hitokoto-Nushi × Surt
Raja Naga × Vishnu
Flauros × Odin
Setanta × Kohryu
Yamata-no-Orochi × Kohryu
Mothman × Baal Zebul
Makami × Metatron
Lamia × Sandalphon
Matador × Asura
Gurr × Zaou-Gongen
Tam Lin × White Rider
Pabilsag × Daisoujou
Girimehkala × Nebiros
Thoth × Hell Biker
Fuu-Ki × Seiten Taisei
Alraune × Hachiman
Okuninushi × Hachiman
Okuninushi × Tzitzimitl
Orthrus × Michael
Parvati × Odin
Mothman × Mada
Kumbhanda × Garuda
Niddhoggr × Sui-Ki
Suzaku × Kingu
Ganesha × Chernobog
Kali × Chernobog
Seiryu × Lakshmi
Succubus × Seth
Okuninushi × Vasuki
Yatagarasu × Alice
Dis × Arahabaki
Incubus × Sandalphon
Yomotsu-Ikusa × Ardha
Shiki-Ouji × Garuda
Taowu × Garuda
Niddhoggr × Ananta
Quetzalcoatl × Byakko
Kurama Tengu × Atropos
Kikuri-Hime × Barong
Decarabia × Kartikeya
Hokuto Seikun × Seth
Kushinada-Hime × Yurlungur
Hitokoto-Nushi × Norn
Orthrus × Odin
Black Frost × Saturnus
Flauros × Baal Zebul
Samael × Suparna
Setanta × Scathach
Unicorn × Sandalphon
Lachesis × Nebiros
Ganesha × Loki
Yatsufusa × Barong
Baphomet × Kartikeya
Mot × Horus
Fuu-Ki × Vasuki
Alraune × Arahabaki
Genbu × Kaguya
Orthrus × Saturnus
Pazuzu × Baal Zebul
Neko Shogun × Attis
Pyro Jack × Ongyo-Ki
Makami × Helel
Take-Minakata × Helel
Taowu × Anubis
Thoth × Hachiman
Thoth × Tzitzimitl
Loa × Saturnus
Orthrus × Satan
Yamata-no-Orochi × Beelzebub
Yomotsu-Ikusa × Lucifer
Ganesha × Hell Biker
Yatsufusa × Kartikeya
Yatsufusa × Trumpeter
Girimehkala × Belial
Kurama Tengu × Seth
Thoth × Vasuki
Setanta × Attis
Yamata-no-Orochi × Ongyo-Ki
Sui-Ki × Daisoujou
Niddhoggr × Jinn
Raphael × Loki
Cerberus × Barong
Pabilsag × Hell Biker
Kurama Tengu × Surt
Decarabia × Ishtar
Clotho × Arahabaki
Kushinada-Hime × Vishnu
Alraune × Kohryu
Okuninushi × Kohryu
Fortuna × Ongyo-Ki
Mothman × Sandalphon
Makami × Ardha
Take-Minakata × Zaou-Gongen
Sui-Ki × Belphegor
Kumbhanda × Siegfried
Ganesha × Seiten Taisei
Kali × Seiten Taisei
Girimehkala × Hachiman
Hitokoto-Nushi × Baal Zebul
Yatagarasu × Mahakala
Ose × Helel
White Rider × Jatayu
Garuda × Chernobog
Suzaku × Lakshmi
Narasimha × Alice
Hokuto Seikun × Odin
Hanuman × Magatsu-Izanagi
Hitokoto-Nushi × Mada
Skadi × Alilat
Gabriel × Isis
Skadi × Isis
Alilat × Isis
```

### Daisoujou — Lv. 60, Hierophant — 162 normal recipes
VelvetCalc easiest-pair reference: Lilith + Raphael

```text
Ganesha × Kin-Ki
Ganesha × Suzaku
Seiryu × Garuda
Leanan Sidhe × Byakko
Hitokoto-Nushi × Siegfried
Genbu × Cybele
Genbu × Loki
Neko Shogun × Atavaka
Ose × Vishnu
Ares × Scathach
Kaiwan × Futsunushi
Kali × Niddhoggr
Succubus × Jatayu
Fuu-Ki × Byakko
Hanuman × Nebiros
Pazuzu × Horus
Raja Naga × Seth
Undine × Atavaka
Neko Shogun × Vishnu
Incubus × Suparna
Take-Minakata × Mada
Queen Mab × Futsunushi
Rakshasa × Attis
Rakshasa × Ongyo-Ki
Vetala × Asura
Ara Mitama × Helel
Berith × Zaou-Gongen
Lilith × Raphael
Lilith × Tam Lin
Kali × Taowu
Girimehkala × Kingu
Seiryu × Hariti
Alraune × Lakshmi
Parvati × Yurlungur
Undine × Vishnu
Mithra × Saturnus
Queen Mab × Beelzebub
Raphael × Kin-Ki
Raphael × Suzaku
Gabriel × Siegfried
Triglav × Cybele
Leanan Sidhe × Thor
Genbu × Kartikeya
Dis × Seiten Taisei
Black Frost × Yurlungur
Kusi Mitama × Isis
Ippon-Datara × Zaou-Gongen
Quetzalcoatl × Sui-Ki
Narasimha × Belphegor
Decarabia × Byakko
Succubus × Cybele
Fuu-Ki × Thor
Hanuman × Hell Biker
Yatagarasu × Belial
Pazuzu × Ishtar
Yamata-no-Orochi × Kaguya
Sati × Baal Zebul
Narcissus × Sandalphon
Yaksini × Zaou-Gongen
Baphomet × Jinn
Rangda × Chernobog
Loa × Surt
Parvati × Atavaka
Pyro Jack × Magatsu-Izanagi
Oni × Isis
Ganga × Futsunushi
Suzaku × Shiki-Ouji
Kali × Mother Harlot
Kikuri-Hime × Byakko
Triglav × Kartikeya
Leanan Sidhe × Belial
Genbu × Tzitzimitl
Parvati × Vishnu
Mithra × Scathach
Kusi Mitama × Attis
Kusi Mitama × Ongyo-Ki
Nigi Mitama × Helel
Kin-Ki × Garuda
Suzaku × Garuda
Kurama Tengu × Siegfried
Seiryu × Cybele
Seiryu × Loki
Leanan Sidhe × Yurlungur
Genbu × Ishtar
Black Frost × Vishnu
Ganesha × Byakko
Yatsufusa × Siegfried
Succubus × Horus
Kushinada-Hime × Seth
Fuu-Ki × Yurlungur
Hanuman × Alilat
Pale Rider × Mada
Neko Shogun × Futsunushi
Gdon × Beelzebub
Oni × Attis
Oni × Ongyo-Ki
Ares × Helel
Yomotsu-Ikusa × Zaou-Gongen
Kin-Ki × Hariti
Suzaku × Hariti
Kali × Nebiros
Girimehkala × Lakshmi
Kikuri-Hime × Thor
Triglav × Tzitzimitl
Hanuman × Vasuki
Undine × Futsunushi
Raphael × Belphegor
Tam Lin × Belphegor
Lilith × Jatayu
Seiryu × Kartikeya
Triglav × Ishtar
Leanan Sidhe × Atavaka
Raja Naga × Baal Zebul
Pazuzu × Suparna
Undine × Beelzebub
Incubus × Asura
Sui-Ki × Kingu
Raphael × Byakko
Skadi × Siegfried
Ganesha × Thor
Narasimha × Belial
Rangda × Seiten Taisei
Decarabia × Yurlungur
Succubus × Ishtar
Fuu-Ki × Atavaka
Hanuman × Arahabaki
Leanan Sidhe × Vishnu
Alraune × Kaguya
Genbu × Saturnus
Sati × Sandalphon
Kali × Hell Biker
Baphomet × Surt
Fuu-Ki × Vishnu
Dis × Magatsu-Izanagi
Lamia × Zaou-Gongen
Titania × Zaou-Gongen
Kumbhanda × Jinn
Lilith × Cybele
Kikuri-Hime × Yurlungur
Seiryu × Tzitzimitl
Parvati × Futsunushi
Makami × Zaou-Gongen
Shiki-Ouji × Byakko
Niddhoggr × Siegfried
Kin-Ki × Cybele
Suzaku × Cybele
Suzaku × Loki
Raphael × Thor
Seiryu × Ishtar
Triglav × Saturnus
Loa × Mada
Mithra × Helel
Garuda × Byakko
Taowu × Siegfried
Quetzalcoatl × Seth
Ganesha × Yurlungur
Decarabia × Vishnu
Genbu × Scathach
Hokuto Seikun × Kohryu
Cerberus × Hachiman
Cerberus × Kohryu
Hachiman × Kohryu
```

### Belphegor — Lv. 61, Devil — 159 normal recipes
VelvetCalc easiest-pair reference: Skadi + Suzaku

```text
Raphael × Tam Lin
Skadi × Suzaku
Lachesis × Kumbhanda
Quetzalcoatl × Kumbhanda
Baphomet × Hariti
Narasimha × Hariti
Mot × Daisoujou
Clotho × Byakko
Gabriel × Byakko
Clotho × Chernobog
Kushinada-Hime × Chernobog
Yatagarasu × Hell Biker
Black Frost × Horus
Samael × Hachiman
Pale Rider × Norn
Ganga × Magatsu-Izanagi
Ganga × Suparna
Take-Minakata × Scathach
Rangda × Daisoujou
Seiryu × Mother Harlot
Decarabia × Jatayu
Hokuto Seikun × Jinn
Okuninushi × Melchizedek
Orthrus × Horus
Fortuna × Atavaka
Gorgon × Vishnu
Virtue × Odin
Unicorn × Mada
Unicorn × Mahakala
Legion × Asura
Triglav × Atropos
Flauros × Alice
Fortuna × Vishnu
Pale Rider × Kaguya
Setanta × Sraosha
Pyro Jack × Kohryu
Sati × Magatsu-Izanagi
Ose × Suparna
High Pixie × Asura
Yomotsu-Ikusa × Asura
Tam Lin × Shiki-Ouji
Tam Lin × Taowu
Pabilsag × Uriel
Kikuri-Hime × Jatayu
Clotho × Thor
Dis × Hachiman
Cerberus × White Rider
Yatsufusa × Jatayu
Kikuri-Hime × Chernobog
Leanan Sidhe × Horus
Genbu × Alilat
Loa × Tzitzimitl
Yatagarasu × Tzitzimitl
Undine × Suparna
Gdon × Scathach
Mithra × Isis
Narasimha × Cybele
Narasimha × Loki
Thoth × Melchizedek
Yatagarasu × Ishtar
Yatagarasu × Vasuki
Queen Mab × Asura
Kin-Ki × Ananta
Suzaku × Ananta
Tam Lin × Hariti
Baphomet × Atropos
Seiryu × Atropos
Baphomet × Lakshmi
Clotho × Seiten Taisei
Kushinada-Hime × Seiten Taisei
Genbu × Norn
Loa × Norn
Dominion × Odin
Samael × Kohryu
Fortuna × Magatsu-Izanagi
Kumbhanda × Ananta
Kumbhanda × Kingu
Lachesis × Byakko
Lachesis × Chernobog
Quetzalcoatl × Chernobog
Narasimha × Hell Biker
Clotho × Yurlungur
Gabriel × Yurlungur
Pale Rider × Scathach
Gdon × Attis
Makami × Asura
Kumbhanda × Hariti
Suzaku × Mother Harlot
Raphael × Jatayu
Skadi × Byakko
Cerberus × Jinn
Throne × Barong
Decarabia × Horus
Hokuto Seikun × Surt
Loa × Kaguya
Parvati × Magatsu-Izanagi
Raja Naga × Magatsu-Izanagi
Parvati × Suparna
Flauros × Mada
Flauros × Mahakala
Triglav × Norn
Okuninushi × Sraosha
Dis × Kohryu
Black Frost × Suparna
Fortuna × Futsunushi
Ganga × Asura
Lachesis × Thor
Kikuri-Hime × Horus
Kikuri-Hime × Seiten Taisei
Mot × Hachiman
Clotho × Atavaka
Orthrus × Suparna
Shiki-Ouji × Jatayu
Taowu × Jatayu
Tam Lin × Cybele
Tam Lin × Loki
Pabilsag × Melchizedek
Yatsufusa × Horus
Seiryu × Alilat
Baphomet × Tzitzimitl
Rangda × Hachiman
Narasimha × Tzitzimitl
Hokuto Seikun × Alice
Clotho × Vishnu
Gabriel × Vishnu
Ose × Asura
White Rider × Daisoujou
Narasimha × Ishtar
Narasimha × Vasuki
Kin-Ki × Atropos
Suzaku × Atropos
Tam Lin × Hell Biker
Lachesis × Seiten Taisei
Quetzalcoatl × Seiten Taisei
Baphomet × Norn
Seiryu × Norn
Thoth × Sraosha
Leanan Sidhe × Suparna
Genbu × Isis
Loa × Scathach
Yatagarasu × Scathach
Undine × Asura
Hariti × Jatayu
Ananta × Byakko
Ananta × Chernobog
Kingu × Chernobog
Kumbhanda × Atropos
Kumbhanda × Lakshmi
Lachesis × Yurlungur
Hariti × Chernobog
Lilith × Belial
Raphael × Horus
Cerberus × Surt
Skadi × Yurlungur
Baphomet × Kaguya
Clotho × Magatsu-Izanagi
Kushinada-Hime × Magatsu-Izanagi
Succubus × Beelzebub
Belial × Beelzebub
```

### Jatayu — Lv. 61, Sun — 281 normal recipes
VelvetCalc easiest-pair reference: Mot + Kurama Tengu

```text
Mot × Kurama Tengu
Hanuman × Cerberus
Mithra × Siegfried
Ganga × Lakshmi
Unicorn × Thor
Narcissus × Tzitzimitl
High Pixie × Michael
Ara Mitama × Kohryu
Anzu × Scathach
Saki Mitama × Metatron
Apsaras × Zaou-Gongen
Hokuto Seikun × Kali
Triglav × Cerberus
Alraune × Kin-Ki
Okuninushi × Suzaku
Dis × Taowu
Parvati × Kingu
Flauros × Hariti
Undine × Chernobog
Ares × Hachiman
King Frost × Vishnu
Ara Mitama × Baal Zebul
Ippon-Datara × Mahakala
Anzu × Futsunushi
Rangda × Yatsufusa
Hanuman × Suzaku
Parvati × Anubis
Raja Naga × Hariti
Setanta × Byakko
Mithra × Barong
Ose × Thor
Ganga × Trumpeter
Makami × Surt
Hua Po × Vasuki
Rakshasa × Vishnu
High Pixie × Kaguya
Mokoi × Ongyo-Ki
Eligor × Sandalphon
Seiryu × Kali
Leanan Sidhe × Kumbhanda
Parvati × Daisoujou
Incubus × Surt
Kusi Mitama × Yurlungur
Matador × Arahabaki
Nigi Mitama × Odin
Vetala × Mada
Ame-no-Uzume × Scathach
Jack Frost × Beelzebub
Omoikane × Zaou-Gongen
Seiryu × Pabilsag
Pale Rider × Cybele
Pyro Jack × Hell Biker
Kusi Mitama × Hachiman
Take-Minakata × Ishtar
Lamia × Alice
High Pixie × Kohryu
High Pixie × Satan
Jack Frost × Attis
Kikuri-Hime × Quetzalcoatl
Hokuto Seikun × Kin-Ki
Thoth × Suzaku
Triglav × Shiki-Ouji
Hitokoto-Nushi × White Rider
Pazuzu × Jinn
Flauros × Siegfried
Samael × Nebiros
Yamata-no-Orochi × Thor
Oni × Yurlungur
Ganga × Hachiman
Unicorn × Tzitzimitl
Nozuchi × Atavaka
Rakshasa × Kohryu
Kikuri-Hime × Cerberus
Baphomet × Raphael
Rangda × Lilith
Decarabia × Kin-Ki
Triglav × Sui-Ki
Dis × Belphegor
Pyro Jack × Belial
Oni × Hachiman
Yomotsu-Ikusa × Mada
Shiisaa × Scathach
Andras × Futsunushi
Sarasvati × Metatron
Mot × Niddhoggr
Orthrus × Jinn
Flauros × Thor
Undine × Seiten Taisei
Sati × Tzitzimitl
Unicorn × Atavaka
Ganga × Michael
Kusi Mitama × Vishnu
Ares × Kohryu
Legion × Futsunushi
Shiisaa × Futsunushi
Saki Mitama × Ardha
Sylph × Zaou-Gongen
Kali × Cerberus
Girimehkala × Kin-Ki
Hanuman × Daisoujou
Parvati × Lakshmi
Ares × Baal Zebul
Queen Mab × Magatsu-Izanagi
Ara Mitama × Sandalphon
Rangda × Taowu
Kushinada-Hime × Hariti
Triglav × Daisoujou
Okuninushi × Byakko
Genbu × Siegfried
Black Frost × Thor
Setanta × Yurlungur
Pyro Jack × Vasuki
Ose × Atavaka
Oni × Vishnu
Ganga × Kaguya
Narcissus × Scathach
Kali × Suzaku
Hokuto Seikun × Hariti
Hanuman × Byakko
Leanan Sidhe × Chernobog
Loa × Cybele
Parvati × Trumpeter
Kusi Mitama × Kohryu
Lamia × Mahakala
Saki Mitama × Lucifer
Pabilsag × Suzaku
Genbu × Barong
Dis × Hell Biker
Pale Rider × Ishtar
Mothman × Alice
Mithra × Odin
Ganga × Kohryu
Ganga × Satan
Makami × Mada
High Pixie × Metatron
Anzu × Zaou-Gongen
Cerberus × Kin-Ki
Kikuri-Hime × Kingu
Kurama Tengu × White Rider
Succubus × Jinn
Alraune × Thor
Pazuzu × Surt
Flauros × Tzitzimitl
Yamata-no-Orochi × Atavaka
Oni × Kohryu
Incubus × Mada
Hua Po × Beelzebub
Matador × Ongyo-Ki
Xiezhai × Zaou-Gongen
Kikuri-Hime × Anubis
Thoth × Byakko
Triglav × Loki
Dis × Belial
Parvati × Hachiman
Raja Naga × Tzitzimitl
Setanta × Vishnu
Nozuchi × Futsunushi
Hua Po × Attis
Sarasvati × Ardha
Raphael × Kumbhanda
Kikuri-Hime × Daisoujou
Rangda × Belphegor
Hokuto Seikun × Siegfried
Orthrus × Surt
Flauros × Atavaka
Unicorn × Scathach
Mot × Nebiros
Parvati × Michael
Samael × Arahabaki
Unicorn × Futsunushi
Ares × Sandalphon
Kin-Ki × Shiki-Ouji
Quetzalcoatl × Hariti
Kali × Daisoujou
Seiryu × Siegfried
Hokuto Seikun × Thor
Leanan Sidhe × Seiten Taisei
Okuninushi × Yurlungur
Dis × Vasuki
Black Frost × Atavaka
Undine × Magatsu-Izanagi
Sati × Scathach
Sarasvati × Lucifer
Kin-Ki × Sui-Ki
Cerberus × Hariti
Yatsufusa × Jinn
Baphomet × Cybele
Decarabia × Thor
Triglav × Seth
Hanuman × Yurlungur
Loa × Ishtar
Parvati × Kaguya
Mothman × Mahakala
Ose × Futsunushi
Shiisaa × Zaou-Gongen
Kali × Byakko
Seiryu × Barong
Hanuman × Hachiman
Ganga × Metatron
High Pixie × Ardha
Niddhoggr × White Rider
Pabilsag × Byakko
Girimehkala × Thor
Kikuri-Hime × Lakshmi
Rangda × Hell Biker
Succubus × Surt
Triglav × Hachiman
Hitokoto-Nushi × Alice
Alraune × Atavaka
Parvati × Kohryu
Parvati × Satan
Pyro Jack × Beelzebub
Nigi Mitama × Zaou-Gongen
Kin-Ki × Daisoujou
Thoth × Yurlungur
Kushinada-Hime × Tzitzimitl
Okuninushi × Vishnu
Genbu × Odin
Yamata-no-Orochi × Futsunushi
Pyro Jack × Attis
Raphael × Chernobog
Lilith × Jinn
Cerberus × Siegfried
Kikuri-Hime × Trumpeter
Rangda × Belial
Hokuto Seikun × Tzitzimitl
Hanuman × Vishnu
Pazuzu × Mada
Flauros × Scathach
High Pixie × Lucifer
Raja Naga × Scathach
Flauros × Futsunushi
Kingu × Hariti
Suzaku × Siegfried
Cerberus × Thor
Hokuto Seikun × Atavaka
Orthrus × Mada
Anubis × Hariti
Taowu × Jinn
Kin-Ki × Loki
Yatsufusa × Surt
Kikuri-Hime × Hachiman
Baphomet × Ishtar
Rangda × Vasuki
Decarabia × Atavaka
Thoth × Vishnu
Hanuman × Kohryu
Black Frost × Futsunushi
Samael × Ongyo-Ki
Hariti × Daisoujou
Kumbhanda × Cybele
Suzaku × Barong
Kali × Yurlungur
Mot × Arahabaki
Triglav × Kohryu
Leanan Sidhe × Magatsu-Izanagi
Hitokoto-Nushi × Mahakala
Ganga × Ardha
Unicorn × Zaou-Gongen
Pabilsag × Yurlungur
Kali × Hachiman
Kurama Tengu × Alice
Girimehkala × Atavaka
Kikuri-Hime × Michael
Triglav × Baal Zebul
Dis × Beelzebub
Parvati × Metatron
White Rider × Nebiros
Shiki-Ouji × Thor
Tam Lin × Horus
Raphael × Seiten Taisei
Quetzalcoatl × Tzitzimitl
Seiryu × Odin
Alraune × Futsunushi
Dis × Attis
Mithra × Zaou-Gongen
Narasimha × Suparna
Yatagarasu × Asura
Tam Lin × Suparna
Narasimha × Asura
Horus × Suparna
```

### Jinn — Lv. 62, Magician — 380 normal recipes
VelvetCalc easiest-pair reference: Cu Chulainn + Kikuri-Hime

```text
Cu Chulainn × Kikuri-Hime
Mot × Kikuri-Hime
Hitokoto-Nushi × Raphael
Genbu × Kin-Ki
Dominion × Shiki-Ouji
Taotie × Hariti
Pale Rider × Daisoujou
Virtue × Belphegor
Mithra × Nebiros
Sati × Nebiros
Ose × Siegfried
Oni × Loki
Incubus × Melchizedek
Ares × Yurlungur
Matador × Tzitzimitl
High Pixie × Alice
Shiisaa × Vishnu
Andras × Odin
Titan × Futsunushi
Seiryu × Kurama Tengu
Decarabia × Throne
Succubus × Quetzalcoatl
Hitokoto-Nushi × Suzaku
Genbu × Niddhoggr
Pazuzu × Kingu
Parvati × White Rider
Pazuzu × Uriel
Samael × Hariti
Mothman × Byakko
Oni × Thor
Power × Belial
Lamia × Yurlungur
Nigi Mitama × Atavaka
Rakshasa × Atavaka
Legion × Sraosha
Sarasvati × Mahakala
Decarabia × Kali
Hanuman × Kin-Ki
Black Frost × Ananta
Black Frost × Uriel
Undine × Nebiros
Ose × Atropos
Mithra × Thor
Lamia × Alilat
Nigi Mitama × Arahabaki
Gurr × Kohryu
Ippon-Datara × Isis
Xiezhai × Futsunushi
Oberon × Sandalphon
Nata Taishi × Zaou-Gongen
Decarabia × Lachesis
Kushinada-Hime × Lilith
Triglav × Suzaku
Leanan Sidhe × Niddhoggr
Gorgon × Nebiros
Mothman × Cybele
Virtue × Loki
Ose × Melchizedek
Unicorn × Seiten Taisei
Power × Alilat
Take-Minakata × Hachiman
Lamia × Ishtar
Narcissus × Arahabaki
High Pixie × Yoshitsune
Sarasvati × Shiva
Yomotsu-Shikome × Zaou-Gongen
Hanuman × Shiki-Ouji
Okuninushi × Sui-Ki
Dominion × Mother Harlot
Raja Naga × Belphegor
Flauros × Byakko
Flauros × Chernobog
Mothman × Lakshmi
Ganga × Masakado
Unicorn × Yurlungur
Queen Mab × Arahabaki
Ares × Vishnu
Shiisaa × Magatsu-Izanagi
Principality × Isis
Xiezhai × Ongyo-Ki
Girimehkala × Pabilsag
Kurama Tengu × Quetzalcoatl
Baphomet × Cerberus
Seiryu × Cerberus
Hokuto Seikun × Suzaku
Gabriel × Niddhoggr
Kushinada-Hime × Niddhoggr
Hitokoto-Nushi × Kingu
Dominion × Belphegor
Parvati × Mara
Fortuna × Loki
Yamata-no-Orochi × Barong
Sati × Belial
Titania × Arahabaki
Lamia × Vishnu
Nigi Mitama × Kohryu
King Frost × Baal Zebul
Ame-no-Uzume × Beelzebub
Kurama Tengu × Skadi
Hokuto Seikun × Kumbhanda
Clotho × Shiki-Ouji
Genbu × Daisoujou
Loa × Daisoujou
Raja Naga × Nebiros
Gorgon × Melchizedek
Kusi Mitama × Atavaka
Lamia × Kaguya
Titania × Sraosha
High Pixie × Mahakala
Principality × Beelzebub
Ame-no-Uzume × Ongyo-Ki
Yaksini × Ongyo-Ki
Throne × Skadi
Kurama Tengu × Raphael
Seiryu × Kin-Ki
Hitokoto-Nushi × Mother Harlot
Black Frost × Siegfried
Virtue × Belial
Mithra × Hachiman
Ganga × Alice
Nozuchi × Odin
Throne × Lilith
Kurama Tengu × Suzaku
Seiryu × Niddhoggr
Thoth × Sui-Ki
Gabriel × Uriel
Succubus × Kingu
Succubus × Uriel
Dominion × Loki
Pazuzu × Lakshmi
Setanta × Seth
Mothman × Yurlungur
Oni × Atavaka
Unicorn × Vishnu
Incubus × Kaguya
Incubus × Sraosha
High Pixie × Shiva
Eligor × Zaou-Gongen
Kikuri-Hime × Abaddon
Hitokoto-Nushi × Byakko
Genbu × Nebiros
Black Frost × Atropos
Pazuzu × Melchizedek
Mothman × Alilat
Virtue × Alilat
Mithra × Atavaka
Ose × Norn
Take-Minakata × Kohryu
Matador × Scathach
Nigi Mitama × Futsunushi
Rakshasa × Futsunushi
Obariyon × Zaou-Gongen
Quetzalcoatl × Lilith
Kali × Kin-Ki
Decarabia × Ananta
Decarabia × Uriel
Black Frost × Melchizedek
Flauros × Seiten Taisei
Pale Rider × Hachiman
Mothman × Ishtar
Mithra × Arahabaki
Sati × Arahabaki
Ganga × Yoshitsune
Throne × Shiki-Ouji
Cu Chulainn × Hariti
Mot × Hariti
Kushinada-Hime × Belphegor
Triglav × Byakko
Leanan Sidhe × Nebiros
Hitokoto-Nushi × Cybele
Genbu × Thor
Raja Naga × Belial
Flauros × Yurlungur
Taotie × Tzitzimitl
Ose × Sraosha
Lamia × Isis
Narcissus × Beelzebub
Nigi Mitama × Ongyo-Ki
Cerberus × Suzaku
Quetzalcoatl × Niddhoggr
Kali × Shiki-Ouji
Kikuri-Hime × White Rider
Kurama Tengu × Kingu
Triglav × Siegfried
Hanuman × Loki
Alraune × Barong
Hitokoto-Nushi × Lakshmi
Dominion × Belial
Parvati × Masakado
Samael × Tzitzimitl
Undine × Arahabaki
Mothman × Vishnu
Unicorn × Magatsu-Izanagi
Power × Isis
Narcissus × Ongyo-Ki
King Frost × Sandalphon
Cerberus × Kumbhanda
Skadi × Niddhoggr
Lachesis × Shiki-Ouji
Baphomet × Daisoujou
Seiryu × Daisoujou
Hokuto Seikun × Byakko
Hokuto Seikun × Chernobog
Gabriel × Nebiros
Kushinada-Hime × Nebiros
Hanuman × Thor
Gorgon × Arahabaki
Mothman × Kaguya
Mithra × Kohryu
Ganga × Mahakala
Queen Mab × Ongyo-Ki
Kin-Ki × Suzaku
Raphael × Niddhoggr
Pabilsag × Sui-Ki
Kurama Tengu × Mother Harlot
Clotho × Loki
Dominion × Alilat
Gorgon × Sraosha
Yamata-no-Orochi × Odin
Kusi Mitama × Futsunushi
Power × Beelzebub
Titania × Ongyo-Ki
Ara Mitama × Zaou-Gongen
Suzaku × Niddhoggr
Throne × Mother Harlot
Decarabia × Siegfried
Succubus × Lakshmi
Okuninushi × Seth
Parvati × Alice
Flauros × Vishnu
Ganga × Shiva
Skadi × Uriel
Throne × Belphegor
Kurama Tengu × Byakko
Kikuri-Hime × Mara
Seiryu × Nebiros
Gabriel × Melchizedek
Succubus × Melchizedek
Hitokoto-Nushi × Yurlungur
Genbu × Hachiman
Loa × Hachiman
Black Frost × Norn
Raja Naga × Arahabaki
Pale Rider × Kohryu
Oni × Futsunushi
Lilith × Kingu
Lilith × Uriel
Decarabia × Atropos
Hitokoto-Nushi × Alilat
Pazuzu × Kaguya
Pazuzu × Sraosha
Setanta × Baal Zebul
Mithra × Futsunushi
Legion × Zaou-Gongen
Quetzalcoatl × Belphegor
Kurama Tengu × Cybele
Seiryu × Thor
Decarabia × Melchizedek
Kushinada-Hime × Belial
Triglav × Yurlungur
Hitokoto-Nushi × Ishtar
Genbu × Atavaka
Black Frost × Sraosha
Parvati × Yoshitsune
Mothman × Isis
Virtue × Isis
Sati × Beelzebub
Niddhoggr × Kingu
Throne × Loki
Girimehkala × Barong
Kurama Tengu × Lakshmi
Hokuto Seikun × Seiten Taisei
Thoth × Seth
Genbu × Arahabaki
Flauros × Magatsu-Izanagi
Mithra × Ongyo-Ki
Sati × Ongyo-Ki
Shiki-Ouji × Ananta
Shiki-Ouji × Uriel
Abaddon × Hariti
Suzaku × Daisoujou
Cerberus × Byakko
Cerberus × Chernobog
Quetzalcoatl × Nebiros
Kali × Loki
Hokuto Seikun × Yurlungur
Hanuman × Atavaka
Hitokoto-Nushi × Vishnu
Taotie × Scathach
Virtue × Beelzebub
Kumbhanda × Daisoujou
Niddhoggr × Mother Harlot
Skadi × Nebiros
Lachesis × Loki
Kali × Thor
Leanan Sidhe × Arahabaki
Alraune × Odin
Hitokoto-Nushi × Kaguya
Parvati × Mahakala
Samael × Scathach
Undine × Ongyo-Ki
Ares × Zaou-Gongen
Kin-Ki × Byakko
Raphael × Nebiros
Cu Chulainn × Tzitzimitl
Mot × Tzitzimitl
Triglav × Vishnu
Genbu × Kohryu
Loa × Kohryu
Gorgon × Ongyo-Ki
White Rider × Hariti
Niddhoggr × Byakko
Kin-Ki × Siegfried
Suzaku × Nebiros
Throne × Belial
Kikuri-Hime × Masakado
Kurama Tengu × Yurlungur
Baphomet × Hachiman
Seiryu × Hachiman
Gabriel × Arahabaki
Kushinada-Hime × Arahabaki
Dominion × Isis
Uriel × Mother Harlot
Lilith × Lakshmi
Skadi × Melchizedek
Kurama Tengu × Alilat
Decarabia × Norn
Hokuto Seikun × Vishnu
Gabriel × Sraosha
Succubus × Kaguya
Succubus × Sraosha
Okuninushi × Baal Zebul
Raja Naga × Beelzebub
Setanta × Sandalphon
Kingu × Belphegor
Uriel × Belphegor
Shiki-Ouji × Siegfried
Niddhoggr × Cybele
Suzaku × Thor
Lilith × Melchizedek
Quetzalcoatl × Belial
Pabilsag × Seth
Throne × Alilat
Kurama Tengu × Ishtar
Seiryu × Atavaka
Dominion × Beelzebub
Raja Naga × Ongyo-Ki
Niddhoggr × Lakshmi
Cerberus × Seiten Taisei
Kikuri-Hime × Alice
Seiryu × Arahabaki
Decarabia × Sraosha
Hitokoto-Nushi × Isis
Genbu × Futsunushi
Hariti × Mara
Kingu × Nebiros
Shiki-Ouji × Atropos
Cerberus × Yurlungur
Kurama Tengu × Vishnu
Ose × Zaou-Gongen
Daisoujou × Byakko
Daisoujou × Chernobog
Ananta × Loki
Uriel × Loki
Sui-Ki × Barong
Shiki-Ouji × Melchizedek
Kali × Atavaka
Girimehkala × Odin
Kurama Tengu × Kaguya
Thoth × Baal Zebul
Hokuto Seikun × Magatsu-Izanagi
Hanuman × Futsunushi
Genbu × Ongyo-Ki
Mother Harlot × Nebiros
Kin-Ki × Yurlungur
Kikuri-Hime × Yoshitsune
Baphomet × Kohryu
Seiryu × Kohryu
Rangda × Mada
Surt × Mada
```

### Mara — Lv. 62, Tower — 6 normal recipes
VelvetCalc easiest-pair reference: Abaddon + Masakado

```text
Abaddon × Masakado
Cu Chulainn × Shiva
Abaddon × Yoshitsune
Abaddon × Shiva
Masakado × Yoshitsune
Masakado × Shiva
```

### Byakko — Lv. 62, Temperance — 161 normal recipes
VelvetCalc easiest-pair reference: Skadi + Taowu

```text
Tam Lin × Niddhoggr
Skadi × Taowu
Kali × Uriel
Girimehkala × Mother Harlot
Mot × Chernobog
Decarabia × Jinn
Succubus × Loki
Triglav × Barong
Hanuman × Melchizedek
Dominion × Hachiman
Gorgon × Kaguya
Titania × Attis
Ares × Metatron
Ara Mitama × Ardha
Lilith × Shiki-Ouji
Skadi × Sui-Ki
Throne × Daisoujou
Yatsufusa × Mother Harlot
Kurama Tengu × Jatayu
Gabriel × Lakshmi
Triglav × Melchizedek
Hitokoto-Nushi × Horus
Orthrus × Alilat
Virtue × Kohryu
Ose × Mada
Rakshasa × Asura
Principality × Zaou-Gongen
Cerberus × Uriel
Skadi × Kingu
Throne × Jatayu
Narasimha × Nebiros
Narasimha × Siegfried
Thoth × Thor
Gabriel × Hell Biker
Triglav × Trumpeter
Hanuman × Horus
Dominion × Atavaka
Flauros × Sraosha
Mothman × Suparna
Virtue × Suparna
Sati × Isis
Titania × Sandalphon
Phoenix × Zaou-Gongen
Tam Lin × Uriel
Quetzalcoatl × Mother Harlot
Kali × Jatayu
Rangda × Loki
Hokuto Seikun × Melchizedek
Alraune × Alilat
Dis × Atavaka
Gorgon × Baal Zebul
Ara Mitama × Lucifer
Kin-Ki × Uriel
Throne × Siegfried
Rangda × Thor
Gabriel × Seth
Triglav × Surt
Loa × Alice
Pale Rider × Mahakala
Pyro Jack × Futsunushi
Ose × Beelzebub
Lamia × Asura
Kumbhanda × White Rider
Kin-Ki × Anubis
Narasimha × Melchizedek
Okuninushi × Atavaka
Yatagarasu × Arahabaki
Samael × Magatsu-Izanagi
Yamata-no-Orochi × Isis
Virtue × Futsunushi
Gdon × Ongyo-Ki
Power × Asura
Throne × Thor
Decarabia × Belial
Mot × Seiten Taisei
Kushinada-Hime × Alilat
Yatagarasu × Sraosha
Dominion × Kohryu
Setanta × Futsunushi
Kusi Mitama × Asura
Decarabia × Surt
Gabriel × Vasuki
Triglav × Michael
Dominion × Suparna
Ares × Ardha
Taowu × Mother Harlot
Niddhoggr × Jatayu
Kin-Ki × Jinn
Tam Lin × Nebiros
Tam Lin × Siegfried
Pabilsag × Thor
Kali × Melchizedek
Kurama Tengu × Horus
Hanuman × Sraosha
Black Frost × Mada
Raja Naga × Isis
Gorgon × Attis
Oni × Asura
Sui-Ki × Mother Harlot
Shiki-Ouji × Belphegor
Lilith × Loki
Skadi × Lakshmi
Throne × Horus
Thoth × Atavaka
Triglav × Odin
Triglav × Sraosha
Power × Zaou-Gongen
Uriel × Daisoujou
Kingu × Mother Harlot
Shiki-Ouji × Jinn
Cerberus × Melchizedek
Skadi × Hell Biker
Kali × Horus
Girimehkala × Alilat
Gabriel × Kaguya
Hitokoto-Nushi × Suparna
Loa × Mahakala
Orthrus × Isis
Dominion × Futsunushi
Gorgon × Sandalphon
Ares × Lucifer
Uriel × Jatayu
Kin-Ki × Barong
Tam Lin × Melchizedek
Yatsufusa × Alilat
Throne × Hachiman
Baphomet × Alice
Rangda × Atavaka
Hokuto Seikun × Sraosha
Triglav × Satan
Hanuman × Suparna
Dis × Futsunushi
Black Frost × Beelzebub
Mothman × Asura
Virtue × Asura
White Rider × Chernobog
Kin-Ki × Melchizedek
Skadi × Seth
Narasimha × Arahabaki
Alraune × Isis
Uriel × Siegfried
Kin-Ki × Trumpeter
Quetzalcoatl × Alilat
Throne × Atavaka
Narasimha × Sraosha
Gabriel × Baal Zebul
Triglav × Mada
Okuninushi × Futsunushi
Gdon × Zaou-Gongen
Yatagarasu × Ongyo-Ki
Uriel × Thor
Niddhoggr × Horus
Kin-Ki × Surt
Suzaku × Yurlungur
Skadi × Vasuki
Pabilsag × Atavaka
Mot × Magatsu-Izanagi
Kushinada-Hime × Isis
Virtue × Zaou-Gongen
Suzaku × Vishnu
Yurlungur × Vishnu
```

### Chernobog — Lv. 62, Jester — 4 normal recipes
VelvetCalc easiest-pair reference: Kumbhanda + Seiten Taisei

```text
Kumbhanda × Seiten Taisei
Baphomet × Magatsu-Izanagi
Kumbhanda × Magatsu-Izanagi
Seiten Taisei × Magatsu-Izanagi
```

### Nebiros — Lv. 63, Hermit — 152 normal recipes
VelvetCalc easiest-pair reference: Abaddon + Kumbhanda

```text
Abaddon × Kumbhanda
Raphael × Garuda
Girimehkala × Chernobog
Mot × Loki
Hanuman × Belial
Black Frost × Alice
Pazuzu × Vishnu
Abaddon × Taowu
Skadi × Hariti
Kali × Belphegor
Throne × Byakko
Yatsufusa × Mara
Mot × Atropos
Mot × Thor
Dominion × Vishnu
Parvati × Sraosha
Pale Rider × Baal Zebul
Yamata-no-Orochi × Magatsu-Izanagi
Oni × Beelzebub
Take-Minakata × Sandalphon
Kumbhanda × Sui-Ki
Kin-Ki × White Rider
Suzaku × Uriel
Cu Chulainn × Hell Biker
Taotie × Magatsu-Izanagi
Virtue × Scathach
Mithra × Beelzebub
Queen Mab × Helel
King Frost × Zaou-Gongen
Seiryu × Melchizedek
Gabriel × Masakado
Succubus × Yurlungur
Yatagarasu × Vishnu
Fortuna × Mahakala
Gorgon × Scathach
Shiki-Ouji × White Rider
Skadi × Mara
Pabilsag × Siegfried
Ganesha × Cybele
Kikuri-Hime × Melchizedek
Cu Chulainn × Seiten Taisei
Gabriel × Tzitzimitl
Fuu-Ki × Ishtar
Genbu × Sraosha
Orthrus × Yoshitsune
Taotie × Isis
Gorgon × Shiva
Pale Rider × Shiva
Abaddon × Mother Harlot
Suzaku × Belphegor
Suzaku × Jatayu
Lilith × Byakko
Tam Lin × Byakko
Kali × Barong
Baphomet × Seth
Seiryu × Belial
Seiryu × Horus
Triglav × Alice
Loa × Yoshitsune
Ananta × White Rider
Lilith × Siegfried
Girimehkala × Seiten Taisei
Baphomet × Masakado
Narasimha × Yurlungur
Cu Chulainn × Alilat
Clotho × Alice
Hanuman × Odin
Black Frost × Mahakala
Parvati × Isis
Samael × Futsunushi
Uriel × Hariti
Abaddon × Chernobog
Kumbhanda × Mara
Cu Chulainn × Vasuki
Succubus × Vishnu
Leanan Sidhe × Saturnus
Loa × Baal Zebul
Genbu × Suparna
Dominion × Scathach
Taotie × Attis
Mithra × Asura
Taowu × Mara
Kali × Belial
Yatsufusa × Masakado
Throne × Yurlungur
Kikuri-Hime × Alilat
Decarabia × Alice
Mot × Atavaka
Mot × Norn
Alraune × Magatsu-Izanagi
Pale Rider × Sandalphon
Incubus × Zaou-Gongen
Hariti × Mother Harlot
Sui-Ki × Chernobog
Throne × Tzitzimitl
Gabriel × Yoshitsune
Orthrus × Shiva
Uriel × Byakko
Suzaku × Melchizedek
Raphael × Kartikeya
Narasimha × Vishnu
Loa × Shiva
Undine × Helel
Garuda × Cybele
Abaddon × Hell Biker
Skadi × Masakado
Ganesha × Ishtar
Seiryu × Sraosha
Triglav × Mahakala
Genbu × Beelzebub
Mother Harlot × Mara
White Rider × Loki
Suzaku × Belial
Suzaku × Horus
Lilith × Yurlungur
Tam Lin × Yurlungur
Skadi × Tzitzimitl
Throne × Vishnu
Kikuri-Hime × Sraosha
Baphomet × Yoshitsune
Clotho × Mahakala
Belphegor × Byakko
Jatayu × Byakko
White Rider × Atropos
White Rider × Thor
Abaddon × Seiten Taisei
Kumbhanda × Seth
Lachesis × Alice
Cu Chulainn × Magatsu-Izanagi
Gabriel × Scathach
Hanuman × Beelzebub
Chernobog × Mara
Belphegor × Siegfried
Kumbhanda × Masakado
Kali × Odin
Yatsufusa × Yoshitsune
Baphomet × Baal Zebul
Seiryu × Suparna
Decarabia × Mahakala
Gabriel × Shiva
Loa × Sandalphon
Setanta × Zaou-Gongen
Hariti × Melchizedek
Sui-Ki × Seiten Taisei
Taowu × Masakado
Abaddon × Alilat
Girimehkala × Magatsu-Izanagi
Cu Chulainn × Isis
Niddhoggr × Arahabaki
Kurama Tengu × Ongyo-Ki
Niddhoggr × Ongyo-Ki
Arahabaki × Ongyo-Ki
```

### Siegfried — Lv. 63, Strength — 265 normal recipes
VelvetCalc easiest-pair reference: Narasimha + Kin-Ki

```text
Yatagarasu × Daisoujou
Loa × Mother Harlot
Dominion × Jinn
Yamata-no-Orochi × Melchizedek
Undine × Trumpeter
Mithra × Surt
Power × Arahabaki
Lamia × Sraosha
King Frost × Mada
Phoenix × Futsunushi
Girimehkala × Tam Lin
Narasimha × Kin-Ki
Rangda × Suzaku
Decarabia × Niddhoggr
Triglav × Kingu
Leanan Sidhe × Anubis
Dis × Byakko
Black Frost × Nebiros
Dominion × Nebiros
Virtue × Seth
Pyro Jack × Yurlungur
Gdon × Hachiman
Nozuchi × Sraosha
Queen Mab × Satan
Nigi Mitama × Mada
Principality × Ongyo-Ki
Anzu × Asura
Decarabia × Taowu
Alraune × Jatayu
Genbu × Jinn
Raja Naga × Thor
Samael × Melchizedek
Gorgon × Seiten Taisei
Yamata-no-Orochi × Horus
Virtue × Surt
Ose × Vasuki
Ares × Suparna
Okuninushi × Jinn
Orthrus × Loki
Setanta × Surt
Gdon × Atavaka
Sati × Atavaka
Titania × Magatsu-Izanagi
Legion × Attis
Legion × Ongyo-Ki
Principality × Sandalphon
Throne × Niddhoggr
Kurama Tengu × Shiki-Ouji
Narasimha × Sui-Ki
Mot × Uriel
Triglav × Jatayu
Dis × Barong
Black Frost × Hell Biker
Flauros × Horus
Pale Rider × Alilat
Ose × Arahabaki
Power × Baal Zebul
Nozuchi × Suparna
Narcissus × Futsunushi
Phoenix × Sandalphon
Ara Mitama × Asura
Cerberus × Tam Lin
Quetzalcoatl × Kin-Ki
Yatsufusa × Shiki-Ouji
Rangda × Uriel
Hitokoto-Nushi × Loki
Yatagarasu × Thor
Dis × Melchizedek
Virtue × Alice
Undine × Michael
Pyro Jack × Vishnu
Power × Mada
Power × Mahakala
Throne × Sui-Ki
Girimehkala × Uriel
Kurama Tengu × Uriel
Hokuto Seikun × Jatayu
Gabriel × Chernobog
Dominion × Seth
Virtue × Arahabaki
Pyro Jack × Odin
Pyro Jack × Sraosha
Unicorn × Suparna
Take-Minakata × Isis
Andras × Asura
Tam Lin × Kin-Ki
Skadi × Kumbhanda
Throne × White Rider
Baphomet × Mother Harlot
Narasimha × Daisoujou
Thoth × Jinn
Alraune × Melchizedek
Hitokoto-Nushi × Melchizedek
Dominion × Surt
Mothman × Sraosha
Gdon × Kohryu
Shiisaa × Asura
Triglav × Lakshmi
Yatagarasu × Seth
Dis × Yurlungur
Yamata-no-Orochi × Sraosha
Gdon × Baal Zebul
Queen Mab × Metatron
Girimehkala × Jatayu
Rangda × Byakko
Seiryu × Jinn
Decarabia × Nebiros
Kushinada-Hime × Thor
Leanan Sidhe × Trumpeter
Alraune × Horus
Genbu × Surt
Black Frost × Vasuki
Raja Naga × Atavaka
Undine × Satan
Mithra × Mada
Power × Ongyo-Ki
Tam Lin × Sui-Ki
Okuninushi × Surt
Loa × Alilat
Yatagarasu × Hachiman
Dominion × Alice
Samael × Sraosha
Virtue × Baal Zebul
Niddhoggr × Shiki-Ouji
Throne × Jinn
Triglav × Horus
Black Frost × Arahabaki
Dominion × Arahabaki
Gorgon × Magatsu-Izanagi
Yamata-no-Orochi × Suparna
Virtue × Mada
Virtue × Mahakala
Gdon × Futsunushi
Sati × Futsunushi
Power × Sandalphon
Ares × Asura
Shiki-Ouji × Taowu
Kin-Ki × Kingu
Raphael × Anubis
Throne × Nebiros
Kurama Tengu × Loki
Narasimha × Thor
Decarabia × Hell Biker
Mot × Melchizedek
Gabriel × Seiten Taisei
Yatagarasu × Atavaka
Dis × Vishnu
Setanta × Mada
Niddhoggr × Uriel
Tam Lin × Daisoujou
Cerberus × Jatayu
Pabilsag × Jinn
Yatsufusa × Loki
Rangda × Melchizedek
Hokuto Seikun × Horus
Dis × Odin
Dis × Sraosha
Flauros × Suparna
Pale Rider × Isis
Ose × Attis
Ose × Ongyo-Ki
Nozuchi × Asura
Skadi × Chernobog
Girimehkala × Melchizedek
Kurama Tengu × Melchizedek
Thoth × Surt
Leanan Sidhe × Michael
Sui-Ki × Uriel
Kumbhanda × Mother Harlot
Kin-Ki × Jatayu
Narasimha × Seth
Alraune × Sraosha
Hitokoto-Nushi × Sraosha
Dominion × Baal Zebul
Virtue × Ongyo-Ki
Gdon × Sandalphon
Unicorn × Asura
Queen Mab × Ardha
Uriel × White Rider
Suzaku × Jinn
Quetzalcoatl × Thor
Girimehkala × Horus
Rangda × Yurlungur
Seiryu × Surt
Kushinada-Hime × Atavaka
Yatagarasu × Kohryu
Dominion × Mada
Dominion × Mahakala
Undine × Metatron
Throne × Seth
Baphomet × Alilat
Narasimha × Hachiman
Decarabia × Vasuki
Triglav × Kaguya
Yatagarasu × Baal Zebul
Raja Naga × Futsunushi
Virtue × Sandalphon
Sui-Ki × Jatayu
Tam Lin × Thor
Throne × Surt
Leanan Sidhe × Satan
Alraune × Suparna
Genbu × Mada
Queen Mab × Lucifer
Shiki-Ouji × Nebiros
Niddhoggr × Loki
Kin-Ki × Lakshmi
Narasimha × Atavaka
Decarabia × Arahabaki
Okuninushi × Mada
Loa × Isis
Uriel × Jinn
Taowu × Loki
Raphael × Trumpeter
Cerberus × Horus
Skadi × Seiten Taisei
Pabilsag × Surt
Rangda × Vishnu
Mot × Sraosha
Triglav × Suparna
Yatagarasu × Futsunushi
Black Frost × Attis
Black Frost × Ongyo-Ki
Dominion × Ongyo-Ki
Yamata-no-Orochi × Asura
Daisoujou × Jatayu
Uriel × Nebiros
Niddhoggr × Melchizedek
Tam Lin × Seth
Throne × Alice
Rangda × Odin
Rangda × Sraosha
Gabriel × Magatsu-Izanagi
Mother Harlot × Chernobog
Shiki-Ouji × Hell Biker
Kin-Ki × Horus
Throne × Arahabaki
Girimehkala × Sraosha
Kurama Tengu × Sraosha
Hokuto Seikun × Suparna
Dominion × Sandalphon
Flauros × Asura
Anubis × Cybele
Kingu × Thor
Sui-Ki × Melchizedek
Suzaku × Surt
Tam Lin × Hachiman
Quetzalcoatl × Atavaka
Narasimha × Kohryu
Thoth × Mada
Undine × Ardha
Byakko × Jinn
White Rider × Melchizedek
Narasimha × Baal Zebul
Kushinada-Hime × Futsunushi
Yatagarasu × Sandalphon
Sui-Ki × Horus
Kumbhanda × Alilat
Tam Lin × Atavaka
Raphael × Michael
Girimehkala × Suparna
Seiryu × Mada
Leanan Sidhe × Metatron
Hanuman × Zaou-Gongen
Kali × Zaou-Gongen
```

### Cybele — Lv. 64, Lovers — 188 normal recipes
VelvetCalc easiest-pair reference: Lachesis + Sui-Ki

```text
Girimehkala × Ananta
Rangda × Anubis
Clotho × Jinn
Alraune × Atropos
Okuninushi × Atropos
Dis × Trumpeter
Setanta × Michael
Setanta × Norn
Yamata-no-Orochi × Norn
Gurr × Asura
Jack Frost × Ardha
Throne × Ananta
Throne × Kingu
Dominion × Masakado
Taotie × Alice
Virtue × Kaguya
Power × Shiva
Tam Lin × Kumbhanda
Lachesis × Sui-Ki
Ganesha × White Rider
Throne × Anubis
Baphomet × Jatayu
Mot × Mara
Okuninushi × Trumpeter
Loa × Horus
Yatagarasu × Seiten Taisei
Virtue × Yoshitsune
Pyro Jack × Satan
Gdon × Magatsu-Izanagi
Hua Po × Metatron
Pabilsag × Ananta
Lachesis × Uriel
Quetzalcoatl × Uriel
Narasimha × Chernobog
Clotho × Barong
Fortuna × Odin
Fortuna × Sraosha
Taotie × Sraosha
Virtue × Satan
Principality × Ardha
Jack Frost × Lucifer
Pabilsag × Anubis
Thoth × Atropos
Clotho × Melchizedek
Kushinada-Hime × Melchizedek
Dominion × Michael
Dominion × Norn
Setanta × Satan
Neko Shogun × Mahakala
Power × Metatron
Throne × Mara
Dis × Michael
Dis × Norn
Raja Naga × Sraosha
Samael × Saturnus
Samael × Yoshitsune
Pale Rider × Suparna
Matador × Helel
Rangda × Atropos
Cu Chulainn × Melchizedek
Thoth × Trumpeter
Clotho × Seth
Dominion × Kaguya
Fortuna × Baal Zebul
King Frost × Ardha
Principality × Lucifer
Abaddon × Uriel
Abaddon × White Rider
Lachesis × Jinn
Girimehkala × Atropos
Mot × Kartikeya
Clotho × Surt
Alraune × Norn
Okuninushi × Michael
Okuninushi × Norn
Dominion × Yoshitsune
Fortuna × Mada
Taotie × Mahakala
Virtue × Shiva
Take-Minakata × Asura
Throne × Atropos
Throne × Lakshmi
Rangda × Trumpeter
Dominion × Satan
Sui-Ki × Ananta
Garuda × White Rider
Tam Lin × Chernobog
Baphomet × Horus
Narasimha × Seiten Taisei
Mot × Masakado
Fuu-Ki × Alice
Dis × Satan
Pyro Jack × Metatron
Hua Po × Ardha
King Frost × Lucifer
Ananta × Uriel
Kingu × Uriel
Kumbhanda × Jatayu
Pabilsag × Atropos
Lachesis × Barong
Throne × Trumpeter
Samael × Shiva
Virtue × Metatron
Uriel × Anubis
Lachesis × Melchizedek
Quetzalcoatl × Melchizedek
Thoth × Michael
Thoth × Norn
Okuninushi × Satan
Loa × Suparna
Yatagarasu × Magatsu-Izanagi
Setanta × Metatron
Power × Ardha
Pabilsag × Trumpeter
Throne × Masakado
Cu Chulainn × Alice
Clotho × Odin
Clotho × Sraosha
Kushinada-Hime × Sraosha
Dominion × Shiva
Hua Po × Lucifer
Lachesis × Seth
Rangda × Michael
Rangda × Norn
Fortuna × Sandalphon
Ananta × Jinn
Uriel × Mara
White Rider × Mara
Lachesis × Surt
Girimehkala × Norn
Cu Chulainn × Sraosha
Pale Rider × Asura
Power × Lucifer
Anubis × Jinn
Abaddon × Melchizedek
Tam Lin × Seiten Taisei
Throne × Michael
Throne × Norn
Mot × Saturnus
Mot × Yoshitsune
Thoth × Satan
Clotho × Baal Zebul
Fuu-Ki × Mahakala
Dominion × Metatron
Sui-Ki × Atropos
Ganesha × Alice
Clotho × Mada
Dis × Metatron
Pyro Jack × Ardha
Jatayu × Chernobog
Ananta × Barong
Uriel × Atropos
Uriel × Lakshmi
Kumbhanda × Horus
Pabilsag × Michael
Pabilsag × Norn
Throne × Kaguya
Rangda × Satan
Samael × Helel
Virtue × Ardha
Anubis × Barong
Ananta × Melchizedek
Kingu × Melchizedek
Throne × Yoshitsune
Baphomet × Suparna
Narasimha × Magatsu-Izanagi
Cu Chulainn × Mahakala
Okuninushi × Metatron
Setanta × Ardha
Anubis × Melchizedek
White Rider × Kartikeya
Uriel × Trumpeter
Lachesis × Odin
Lachesis × Sraosha
Quetzalcoatl × Sraosha
Throne × Satan
Pyro Jack × Lucifer
Ananta × Seth
Mot × Shiva
Loa × Asura
Virtue × Lucifer
Jinn × Atropos
Ananta × Surt
Uriel × Masakado
White Rider × Masakado
Abaddon × Alice
Pabilsag × Satan
Setanta × Lucifer
```

### Barong — Lv. 65, Emperor — 277 normal recipes
VelvetCalc easiest-pair reference: Ganesha + Lilith

```text
Succubus × Ananta
Fuu-Ki × Hariti
Pazuzu × Atropos
Fortuna × Kartikeya
Neko Shogun × Tzitzimitl
Nozuchi × Saturnus
Matador × Mada
Narcissus × Mada
Shiisaa × Beelzebub
Ganesha × Lilith
Kali × Raphael
Decarabia × Sui-Ki
Fortuna × Belial
Taotie × Belial
Undine × Tzitzimitl
Incubus × Saturnus
Incubus × Yoshitsune
Kusi Mitama × Saturnus
Hua Po × Mahakala
Kaiwan × Scathach
Lachesis × Lilith
Throne × Kumbhanda
Girimehkala × Shiki-Ouji
Cu Chulainn × Kingu
Succubus × Daisoujou
Fuu-Ki × Belphegor
Dis × Lakshmi
Parvati × Kartikeya
Pazuzu × Kartikeya
Flauros × Belial
Pyro Jack × Alice
Neko Shogun × Norn
Ganga × Saturnus
Incubus × Kohryu
Power × Magatsu-Izanagi
Queen Mab × Scathach
Narcissus × Shiva
Sarasvati × Helel
Cerberus × Lilith
Girimehkala × Garuda
Kikuri-Hime × Garuda
Baphomet × Uriel
Rangda × Kingu
Rangda × White Rider
Clotho × Belphegor
Leanan Sidhe × Siegfried
Alraune × Loki
Samael × Surt
Oni × Saturnus
Kaiwan × Beelzebub
Legion × Sandalphon
Quetzalcoatl × Abaddon
Hokuto Seikun × Belphegor
Kushinada-Hime × Jinn
Kushinada-Hime × Mara
Succubus × Mara
Fuu-Ki × Siegfried
Hanuman × Cybele
Loa × Melchizedek
Black Frost × Seth
Dominion × Seiten Taisei
Pazuzu × Masakado
Raja Naga × Masakado
Raja Naga × Surt
Pyro Jack × Kaguya
Sati × Yoshitsune
Vetala × Helel
Ganesha × Sui-Ki
Kali × Garuda
Cu Chulainn × Belphegor
Pazuzu × Hachiman
Andras × Helel
Lilith × Abaddon
Lachesis × Garuda
Ganesha × Ananta
Mot × Jinn
Fuu-Ki × Atropos
Alraune × Kartikeya
Parvati × Ishtar
Pale Rider × Sraosha
Ose × Baal Zebul
Incubus × Shiva
Kaiwan × Sandalphon
Ganesha × Hariti
Succubus × Atropos
Hanuman × Kartikeya
Pazuzu × Norn
Taotie × Kaguya
Yamata-no-Orochi × Saturnus
Neko Shogun × Baal Zebul
Sati × Mada
High Pixie × Helel
Lilith × Garuda
Fortuna × Saturnus
Virtue × Magatsu-Izanagi
Pyro Jack × Mahakala
Unicorn × Beelzebub
Rakshasa × Helel
Lilith × Ananta
Ganesha × Belphegor
Throne × Chernobog
Cu Chulainn × Lakshmi
Clotho × Kartikeya
Succubus × Kartikeya
Fuu-Ki × Belial
Fuu-Ki × Seth
Dis × Alice
Neko Shogun × Scathach
Sati × Shiva
Raphael × Hariti
Lachesis × Belphegor
Kikuri-Hime × Cybele
Girimehkala × Loki
Rangda × Lakshmi
Clotho × Belial
Leanan Sidhe × Tzitzimitl
Parvati × Saturnus
Pazuzu × Saturnus
Pazuzu × Yoshitsune
Raja Naga × Yoshitsune
Undine × Scathach
Shiki-Ouji × Sui-Ki
Abaddon × Kingu
Kumbhanda × Uriel
Lilith × Daisoujou
Cerberus × Belphegor
Quetzalcoatl × Jinn
Quetzalcoatl × Mara
Ganesha × Siegfried
Baphomet × Melchizedek
Hokuto Seikun × Belial
Kushinada-Hime × Masakado
Kushinada-Hime × Surt
Succubus × Masakado
Fuu-Ki × Tzitzimitl
Hanuman × Ishtar
Dis × Kaguya
Pazuzu × Kohryu
Neko Shogun × Beelzebub
Garuda × Sui-Ki
Kali × Cybele
Cu Chulainn × Belial
Decarabia × Seth
Succubus × Hachiman
Loa × Sraosha
Samael × Mada
Nozuchi × Helel
Kaiwan × Zaou-Gongen
Garuda × Ananta
Lilith × Mara
Ganesha × Atropos
Girimehkala × Kartikeya
Kikuri-Hime × Kartikeya
Mot × Surt
Fuu-Ki × Norn
Black Frost × Baal Zebul
Dominion × Magatsu-Izanagi
Raja Naga × Mada
Ose × Sandalphon
Incubus × Helel
Kusi Mitama × Helel
Queen Mab × Zaou-Gongen
Garuda × Hariti
Abaddon × Belphegor
Raphael × Siegfried
Succubus × Norn
Alraune × Saturnus
Fortuna × Beelzebub
Taotie × Beelzebub
Neko Shogun × Sandalphon
Ganga × Helel
Kali × Kartikeya
Throne × Seiten Taisei
Hanuman × Saturnus
Dis × Mahakala
Pazuzu × Shiva
Raja Naga × Shiva
Flauros × Beelzebub
Oni × Helel
Garuda × Belphegor
Lilith × Atropos
Lachesis × Kartikeya
Ganesha × Belial
Ganesha × Seth
Ananta × Belphegor
Lachesis × Belial
Kikuri-Hime × Ishtar
Rangda × Alice
Clotho × Saturnus
Kushinada-Hime × Yoshitsune
Succubus × Saturnus
Succubus × Yoshitsune
Uriel × Chernobog
Kingu × Jinn
White Rider × Jinn
Kingu × Mara
Garuda × Siegfried
Abaddon × Lakshmi
Lilith × Kartikeya
Cerberus × Belial
Quetzalcoatl × Masakado
Quetzalcoatl × Surt
Ganesha × Tzitzimitl
Cu Chulainn × Kaguya
Succubus × Kohryu
Fuu-Ki × Baal Zebul
Daisoujou × Belphegor
Sui-Ki × Loki
Kumbhanda × Melchizedek
Kali × Ishtar
Baphomet × Sraosha
Rangda × Kaguya
Leanan Sidhe × Scathach
Yamata-no-Orochi × Helel
Garuda × Atropos
Lilith × Masakado
Ganesha × Norn
Kushinada-Hime × Mada
Fuu-Ki × Scathach
Black Frost × Sandalphon
Fortuna × Helel
Neko Shogun × Zaou-Gongen
Belphegor × Mara
Hariti × Cybele
Abaddon × Belial
Lilith × Hachiman
Raphael × Tzitzimitl
Girimehkala × Saturnus
Kikuri-Hime × Saturnus
Decarabia × Baal Zebul
Undine × Zaou-Gongen
Sui-Ki × Kartikeya
Shiki-Ouji × Seth
Mot × Mada
Kushinada-Hime × Shiva
Succubus × Shiva
Fuu-Ki × Beelzebub
Parvati × Helel
Pazuzu × Helel
Ananta × Kartikeya
Garuda × Belial
Garuda × Seth
Lilith × Norn
Kali × Saturnus
Rangda × Mahakala
Clotho × Beelzebub
Belphegor × Atropos
Hariti × Kartikeya
Ananta × Belial
Uriel × Seiten Taisei
Lachesis × Saturnus
Quetzalcoatl × Yoshitsune
Throne × Magatsu-Izanagi
Hokuto Seikun × Beelzebub
Siegfried × Cybele
Jinn × Lakshmi
Mara × Lakshmi
Kingu × Masakado
Kingu × Surt
White Rider × Surt
Garuda × Tzitzimitl
Ganesha × Baal Zebul
Cu Chulainn × Beelzebub
Fuu-Ki × Sandalphon
Chernobog × Melchizedek
Belphegor × Kartikeya
Daisoujou × Belial
Lilith × Saturnus
Lilith × Yoshitsune
Alraune × Helel
Garuda × Norn
Abaddon × Kaguya
Kumbhanda × Sraosha
Lilith × Kohryu
Quetzalcoatl × Mada
Ganesha × Scathach
Hanuman × Helel
```

### Atropos — Lv. 65, Fortune — 1 normal recipes
VelvetCalc easiest-pair reference: Ananta + Norn

```text
Ananta × Norn
```

### Thor — Lv. 65, Chariot — 223 normal recipes
VelvetCalc easiest-pair reference: Pale Rider + Kin-Ki

```text
Pale Rider × Kin-Ki
Loa × Kin-Ki
Baphomet × Kin-Ki
Tam Lin × Abaddon
Lilith × Kumbhanda
Cerberus × Shiki-Ouji
Quetzalcoatl × Garuda
Ganesha × Kingu
Kali × Kingu
Baphomet × Belphegor
Rangda × Jatayu
Mot × Byakko
Fuu-Ki × Lakshmi
Loa × Belial
Black Frost × Hachiman
Flauros × Michael
Take-Minakata × Beelzebub
King Frost × Asura
Ame-no-Uzume × Zaou-Gongen
Anzu × Lucifer
Kin-Ki × Kumbhanda
Skadi × Garuda
Narasimha × Jinn
Narasimha × Mara
Hokuto Seikun × Loki
Okuninushi × Horus
Yatagarasu × Masakado
Yatagarasu × Surt
Samael × Vishnu
Gorgon × Saturnus
Pyro Jack × Suparna
Gdon × Mada
Mithra × Mahakala
Skadi × White Rider
Ganesha × Mother Harlot
Fortuna × Yoshitsune
Pale Rider × Satan
Take-Minakata × Metatron
Gurr × Ardha
Cerberus × Anubis
Cu Chulainn × Atropos
Gabriel × Kartikeya
Kushinada-Hime × Kartikeya
Triglav × Seiten Taisei
Setanta × Suparna
Neko Shogun × Isis
Gdon × Shiva
Hua Po × Asura
Narcissus × Helel
Shiisaa × Ardha
Suzaku × White Rider
Pabilsag × Jatayu
Narasimha × Barong
Hokuto Seikun × Trumpeter
Succubus × Seiten Taisei
Genbu × Alice
Loa × Atavaka
Loa × Michael
Raja Naga × Saturnus
Flauros × Satan
Taotie × Suparna
Gorgon × Mahakala
Unicorn × Metatron
Abaddon × Ananta
Lachesis × Mara
Thoth × Horus
Clotho × Masakado
Fuu-Ki × Alilat
Titania × Helel
Gurr × Lucifer
Kumbhanda × Anubis
Quetzalcoatl × Siegfried
Baphomet × Trumpeter
Cu Chulainn × Horus
Yatagarasu × Odin
Black Frost × Kohryu
Pazuzu × Magatsu-Izanagi
Pale Rider × Futsunushi
Narcissus × Zaou-Gongen
Shiisaa × Lucifer
Garuda × Kingu
Lilith × Chernobog
Tam Lin × Jinn
Tam Lin × Mara
Ganesha × Lakshmi
Kali × Lakshmi
Baphomet × Belial
Rangda × Horus
Mot × Yurlungur
Yatagarasu × Yoshitsune
Samael × Isis
Fortuna × Shiva
Pale Rider × Beelzebub
Shiki-Ouji × Daisoujou
Abaddon × Jatayu
Kumbhanda × Belphegor
Kin-Ki × Chernobog
Cerberus × Loki
Narasimha × Masakado
Narasimha × Surt
Mot × Alilat
Decarabia × Hachiman
Gabriel × Alice
Hanuman × Kaguya
Loa × Satan
Dis × Suparna
Garuda × Mother Harlot
Hokuto Seikun × Michael
Fuu-Ki × Kaguya
Pale Rider × Metatron
Take-Minakata × Ardha
White Rider × Mother Harlot
Tam Lin × Barong
Quetzalcoatl × Kartikeya
Cu Chulainn × Norn
Okuninushi × Suparna
Genbu × Mahakala
Yatagarasu × Mada
Pyro Jack × Asura
Sati × Helel
Anubis × Daisoujou
Cerberus × Trumpeter
Skadi × Kartikeya
Pabilsag × Horus
Seiryu × Alice
Baphomet × Atavaka
Baphomet × Michael
Mot × Vishnu
Clotho × Yoshitsune
Gabriel × Saturnus
Kushinada-Hime × Saturnus
Flauros × Metatron
Unicorn × Ardha
Ananta × Mara
White Rider × Byakko
Abaddon × Atropos
Lachesis × Masakado
Ganesha × Alilat
Triglav × Magatsu-Izanagi
Loa × Futsunushi
Yatagarasu × Shiva
Setanta × Asura
Take-Minakata × Lucifer
Anubis × Chernobog
Kingu × Siegfried
Lilith × Seiten Taisei
Narasimha × Odin
Hokuto Seikun × Satan
Succubus × Magatsu-Izanagi
Loa × Beelzebub
Taotie × Asura
Gorgon × Helel
Sati × Zaou-Gongen
Garuda × Lakshmi
Kumbhanda × Trumpeter
Kin-Ki × Seiten Taisei
Tam Lin × Masakado
Tam Lin × Surt
Narasimha × Yoshitsune
Decarabia × Kohryu
Thoth × Suparna
Gabriel × Mahakala
Fuu-Ki × Isis
Unicorn × Lucifer
Belphegor × Chernobog
Jatayu × Jinn
Jatayu × Mara
Abaddon × Horus
Kumbhanda × Belial
Baphomet × Satan
Cu Chulainn × Suparna
Loa × Metatron
Daisoujou × Loki
Skadi × Alice
Cerberus × Michael
Ganesha × Kaguya
Kali × Kaguya
Rangda × Suparna
Clotho × Shiva
Raja Naga × Helel
Pale Rider × Ardha
Kingu × Kartikeya
Narasimha × Mada
Seiryu × Mahakala
Mot × Isis
Dis × Asura
Jatayu × Barong
Shiki-Ouji × Hachiman
Suzaku × Alice
Lachesis × Yoshitsune
Quetzalcoatl × Saturnus
Flauros × Ardha
Mara × Atropos
Daisoujou × Trumpeter
Mother Harlot × Kartikeya
Anubis × Seiten Taisei
Ananta × Masakado
White Rider × Yurlungur
Garuda × Alilat
Abaddon × Norn
Kumbhanda × Atavaka
Kumbhanda × Michael
Tam Lin × Odin
Skadi × Saturnus
Baphomet × Futsunushi
Narasimha × Shiva
Okuninushi × Asura
Raja Naga × Zaou-Gongen
Pale Rider × Lucifer
Siegfried × Lakshmi
White Rider × Alilat
Tam Lin × Yoshitsune
Cerberus × Satan
Pabilsag × Suparna
Baphomet × Beelzebub
Hokuto Seikun × Metatron
Chernobog × Trumpeter
Belphegor × Seiten Taisei
Anubis × Hachiman
Ganesha × Isis
Flauros × Lucifer
Kin-Ki × Futsunushi
Atavaka × Futsunushi
```

### Lakshmi — Lv. 65, Aeon — 1 normal recipes
VelvetCalc easiest-pair reference: Kingu + Kaguya

```text
Kingu × Kaguya
```

### Melchizedek — Lv. 66, Justice — 120 normal recipes
VelvetCalc easiest-pair reference: Niddhoggr + Belphegor

```text
Niddhoggr × Belphegor
Lilith × Nebiros
Kikuri-Hime × Belial
Kurama Tengu × Belial
Thoth × Ishtar
Gabriel × Atavaka
Fuu-Ki × Arahabaki
Triglav × Arahabaki
Leanan Sidhe × Kaguya
Leanan Sidhe × Odin
Hitokoto-Nushi × Saturnus
Pazuzu × Scathach
Taowu × Belphegor
Kin-Ki × Nebiros
Skadi × Thor
Yatsufusa × Belial
Rangda × Alilat
Succubus × Arahabaki
Hitokoto-Nushi × Kohryu
Nozuchi × Zaou-Gongen
Raphael × Barong
Raphael × Lakshmi
Kali × Seth
Kurama Tengu × Hachiman
Hokuto Seikun × Arahabaki
Okuninushi × Magatsu-Izanagi
Dis × Isis
Parvati × Beelzebub
Flauros × Ongyo-Ki
Lilith × Hell Biker
Pabilsag × Seiten Taisei
Kali × Surt
Hanuman × Baal Zebul
Pazuzu × Attis
Pazuzu × Ongyo-Ki
Ganga × Zaou-Gongen
Hariti × Belphegor
Garuda × Nebiros
Sui-Ki × Siegfried
Kumbhanda × Barong
Niddhoggr × Thor
Kali × Tzitzimitl
Kurama Tengu × Atavaka
Hanuman × Mada
Orthrus × Beelzebub
Mothman × Helel
Skadi × Surt
Baphomet × Odin
Hanuman × Scathach
Hitokoto-Nushi × Futsunushi
Mother Harlot × Jinn
Hariti × Siegfried
Kingu × Cybele
Niddhoggr × Kartikeya
Pabilsag × Ishtar
Quetzalcoatl × Ishtar
Thoth × Magatsu-Izanagi
Gabriel × Mada
Triglav × Isis
Hitokoto-Nushi × Beelzebub
Pyro Jack × Zaou-Gongen
Daisoujou × Nebiros
Niddhoggr × Belial
Lilith × Tzitzimitl
Ganesha × Arahabaki
Kurama Tengu × Saturnus
Succubus × Scathach
Belphegor × Nebiros
Taowu × Belial
Kin-Ki × Alilat
Lilith × Vasuki
Skadi × Atavaka
Kurama Tengu × Kohryu
Gabriel × Futsunushi
Yamata-no-Orochi × Zaou-Gongen
Jinn × Siegfried
Mother Harlot × Thor
Niddhoggr × Hachiman
Cerberus × Arahabaki
Fuu-Ki × Ongyo-Ki
Triglav × Ongyo-Ki
Lilith × Arahabaki
Rangda × Isis
Succubus × Attis
Succubus × Ongyo-Ki
Hanuman × Sandalphon
Chernobog × Barong
Belphegor × Hell Biker
Hariti × Belial
Niddhoggr × Atavaka
Kin-Ki × Arahabaki
Raphael × Kaguya
Raphael × Odin
Kali × Baal Zebul
Hokuto Seikun × Ongyo-Ki
Parvati × Zaou-Gongen
Nebiros × Thor
Pabilsag × Magatsu-Izanagi
Kali × Mada
Kurama Tengu × Futsunushi
Hitokoto-Nushi × Helel
Cybele × Barong
Cybele × Lakshmi
Mother Harlot × Surt
Kingu × Ishtar
Kumbhanda × Odin
Kali × Scathach
Kikuri-Hime × Beelzebub
Kurama Tengu × Beelzebub
Dis × Zaou-Gongen
Nebiros × Kartikeya
Garuda × Arahabaki
Niddhoggr × Saturnus
Skadi × Mada
Yatsufusa × Beelzebub
Siegfried × Seth
Belphegor × Tzitzimitl
Niddhoggr × Kohryu
Alraune × Zaou-Gongen
Uriel × Sraosha
```

### Hell Biker — Lv. 66, Hanged — 190 normal recipes
VelvetCalc easiest-pair reference: Abaddon + Garuda

```text
Abaddon × Garuda
Ganesha × Mara
Kali × Mara
Girimehkala × Cybele
Fuu-Ki × Masakado
Triglav × Masakado
Leanan Sidhe × Alilat
Alraune × Ishtar
Undine × Isis
Neko Shogun × Shiva
Pyro Jack × Shiva
Raphael × Mother Harlot
Kikuri-Hime × Atropos
Cu Chulainn × Kartikeya
Decarabia × Trumpeter
Raja Naga × Satan
Taotie × Mada
Cerberus × Mara
Hokuto Seikun × Masakado
Clotho × Tzitzimitl
Hanuman × Alice
Alraune × Vishnu
Dis × Yoshitsune
Black Frost × Satan
Fortuna × Scathach
Ose × Metatron
Sati × Metatron
Narcissus × Ardha
Matador × Zaou-Gongen
Legion × Lucifer
Shiki-Ouji × Anubis
Abaddon × Daisoujou
Seiryu × Seth
Cu Chulainn × Surt
Gabriel × Ishtar
Okuninushi × Kaguya
Raja Naga × Mahakala
Taotie × Futsunushi
Mithra × Sandalphon
Kingu × White Rider
Kin-Ki × Mara
Skadi × Cybele
Quetzalcoatl × Barong
Pabilsag × Lakshmi
Rangda × Masakado
Cu Chulainn × Hachiman
Kushinada-Hime × Alice
Clotho × Michael
Kushinada-Hime × Michael
Flauros × Shiva
Ananta × Anubis
Ananta × Hariti
Kingu × Anubis
Abaddon × Jinn
Girimehkala × Yurlungur
Hanuman × Yoshitsune
Genbu × Baal Zebul
Undine × Sandalphon
Narcissus × Lucifer
Abaddon × Siegfried
Lachesis × Trumpeter
Quetzalcoatl × Trumpeter
Cu Chulainn × Atavaka
Decarabia × Michael
Kushinada-Hime × Odin
Fuu-Ki × Yoshitsune
Triglav × Yoshitsune
Fortuna × Metatron
Sui-Ki × Byakko
Garuda × Mara
Ganesha × Masakado
Kali × Masakado
Girimehkala × Ishtar
Thoth × Kaguya
Leanan Sidhe × Baal Zebul
Dis × Shiva
Abaddon × Thor
Kikuri-Hime × Norn
Mot × Kaguya
Hokuto Seikun × Yoshitsune
Clotho × Satan
Kushinada-Hime × Satan
Hanuman × Mahakala
Raja Naga × Metatron
White Rider × Siegfried
Sui-Ki × Cybele
Raphael × Seth
Cerberus × Masakado
Lachesis × Tzitzimitl
Girimehkala × Vishnu
Cu Chulainn × Saturnus
Leanan Sidhe × Isis
Black Frost × Metatron
Ose × Ardha
Sati × Ardha
Daisoujou × Mara
Abaddon × Kartikeya
Suzaku × Seth
Kali × Alice
Rangda × Yoshitsune
Cu Chulainn × Kohryu
Decarabia × Satan
Kushinada-Hime × Mahakala
Hanuman × Shiva
Taotie × Helel
Anubis × Loki
Kingu × Barong
White Rider × Lakshmi
Shiki-Ouji × Trumpeter
Kin-Ki × Masakado
Raphael × Alilat
Skadi × Ishtar
Quetzalcoatl × Alice
Lachesis × Michael
Quetzalcoatl × Michael
Clotho × Scathach
Fuu-Ki × Shiva
Triglav × Shiva
Jinn × Mara
Mother Harlot × Cybele
Anubis × Atropos
Anubis × Lakshmi
Hariti × Atropos
Abaddon × Surt
Seiryu × Baal Zebul
Cu Chulainn × Mada
Genbu × Sandalphon
Ose × Lucifer
Sati × Lucifer
Mara × Siegfried
Ananta × Trumpeter
Kingu × Trumpeter
Abaddon × Hachiman
Pabilsag × Kaguya
Quetzalcoatl × Odin
Ganesha × Yoshitsune
Kali × Yoshitsune
Hokuto Seikun × Shiva
Fortuna × Ardha
Taotie × Zaou-Gongen
Garuda × Masakado
Sui-Ki × Yurlungur
Cu Chulainn × Futsunushi
Leanan Sidhe × Sandalphon
Samael × Zaou-Gongen
Mara × Thor
Abaddon × Atavaka
Cerberus × Yoshitsune
Lachesis × Satan
Quetzalcoatl × Satan
Rangda × Shiva
Clotho × Metatron
Kushinada-Hime × Metatron
Raja Naga × Ardha
Ananta × Tzitzimitl
Sui-Ki × Ishtar
Shiki-Ouji × Michael
Kali × Mahakala
Black Frost × Ardha
Fortuna × Lucifer
Mara × Kartikeya
Daisoujou × Masakado
Kin-Ki × Yoshitsune
Quetzalcoatl × Mahakala
Decarabia × Metatron
Barong × Lakshmi
Byakko × Seth
Kingu × Alice
Ananta × Michael
Kingu × Michael
Sui-Ki × Vishnu
Abaddon × Saturnus
Raphael × Baal Zebul
Lachesis × Scathach
Ganesha × Shiva
Kali × Shiva
Raja Naga × Lucifer
Loki × Trumpeter
Jinn × Masakado
Mara × Surt
Mother Harlot × Ishtar
Anubis × Norn
Hariti × Norn
Abaddon × Kohryu
Suzaku × Baal Zebul
Yatsufusa × Attis
Seiryu × Sandalphon
Black Frost × Lucifer
Taowu × Attis
Vasuki × Attis
```

### Kartikeya — Lv. 67, Star — 143 normal recipes
VelvetCalc easiest-pair reference: Niddhoggr + Anubis

```text
Niddhoggr × Anubis
Lachesis × Siegfried
Mot × Belial
Thoth × Masakado
Clotho × Alilat
Leanan Sidhe × Alice
Hanuman × Norn
Leanan Sidhe × Norn
Parvati × Baal Zebul
Fortuna × Isis
Setanta × Shiva
Raphael × Mara
Lachesis × Cybele
Kali × Atropos
Kurama Tengu × Trumpeter
Rangda × Seth
Cu Chulainn × Yurlungur
Decarabia × Masakado
Clotho × Ishtar
Genbu × Yoshitsune
Pazuzu × Mahakala
Sui-Ki × Hariti
Suzaku × Mara
Kikuri-Hime × Seth
Seiryu × Masakado
Succubus × Alice
Gabriel × Norn
Okuninushi × Yoshitsune
Dis × Baal Zebul
Mothman × Metatron
Pyro Jack × Sandalphon
Lamia × Ardha
Abaddon × Byakko
Skadi × Atropos
Girimehkala × Surt
Cu Chulainn × Ishtar
Mot × Ishtar
Leanan Sidhe × Yoshitsune
Hitokoto-Nushi × Satan
Samael × Beelzebub
Ananta × Mother Harlot
Shiki-Ouji × Mara
Raphael × Atropos
Girimehkala × Tzitzimitl
Black Frost × Shiva
White Rider × Belphegor
Sui-Ki × Jinn
Abaddon × Cybele
Abaddon × Loki
Cu Chulainn × Vishnu
Alraune × Mada
Lamia × Lucifer
Abaddon × Barong
Pabilsag × Masakado
Kurama Tengu × Michael
Cu Chulainn × Odin
Thoth × Yoshitsune
Leanan Sidhe × Mahakala
Alraune × Scathach
Genbu × Shiva
Ananta × Siegfried
Lachesis × Alilat
Decarabia × Yoshitsune
Okuninushi × Shiva
Parvati × Sandalphon
Anubis × Nebiros
Ananta × Cybele
White Rider × Cybele
Niddhoggr × Trumpeter
Raphael × Masakado
Lachesis × Ishtar
Kali × Norn
Seiryu × Yoshitsune
Succubus × Mahakala
Leanan Sidhe × Shiva
Suzaku × Masakado
Clotho × Isis
Dis × Sandalphon
Mothman × Ardha
Byakko × Mara
Abaddon × Yurlungur
Skadi × Norn
Kurama Tengu × Satan
Rangda × Baal Zebul
Hitokoto-Nushi × Metatron
Mother Harlot × Atropos
Shiki-Ouji × Masakado
Lilith × Alice
Raphael × Alice
Raphael × Norn
Kikuri-Hime × Baal Zebul
Thoth × Shiva
Fortuna × Zaou-Gongen
Mara × Cybele
Mara × Loki
White Rider × Belial
Sui-Ki × Surt
Abaddon × Ishtar
Pabilsag × Yoshitsune
Girimehkala × Mada
Decarabia × Shiva
Mothman × Lucifer
Mara × Barong
Hariti × Seth
Sui-Ki × Tzitzimitl
Niddhoggr × Michael
Girimehkala × Scathach
Seiryu × Shiva
Mot × Beelzebub
Siegfried × Atropos
Ananta × Alilat
Abaddon × Vishnu
Raphael × Yoshitsune
Cybele × Atropos
Ananta × Ishtar
White Rider × Ishtar
Abaddon × Odin
Suzaku × Yoshitsune
Nebiros × Trumpeter
Jinn × Seth
Lachesis × Isis
Byakko × Masakado
Mara × Yurlungur
Shiki-Ouji × Yoshitsune
Niddhoggr × Satan
Lilith × Mahakala
Raphael × Mahakala
Pabilsag × Shiva
Kurama Tengu × Metatron
Rangda × Sandalphon
Hitokoto-Nushi × Ardha
Mother Harlot × Norn
Anubis × Arahabaki
Garuda × Saturnus
Kikuri-Hime × Sandalphon
Cybele × Masakado
Loki × Masakado
Mara × Ishtar
Belphegor × Alice
Raphael × Shiva
Ganesha × Helel
Garuda × Helel
Saturnus × Helel
```

### Belial — Lv. 68, Devil — 163 normal recipes
VelvetCalc easiest-pair reference: Daisoujou + Jinn

```text
Mother Harlot × Byakko
Daisoujou × Jinn
Mot × Kohryu
Yatagarasu × Attis
Ananta × Thor
Uriel × Barong
Tam Lin × Tzitzimitl
Lachesis × Atavaka
Throne × Odin
Rangda × Kohryu
Decarabia × Suparna
Hokuto Seikun × Mada
Hokuto Seikun × Mahakala
Parvati × Asura
Shiki-Ouji × Horus
Taowu × Horus
Suzaku × Alilat
Tam Lin × Ishtar
Tam Lin × Vasuki
Cerberus × Alice
Lachesis × Vishnu
Clotho × Futsunushi
Black Frost × Asura
Jatayu × Cybele
Jatayu × Loki
Kumbhanda × Tzitzimitl
Skadi × Vishnu
Pabilsag × Sraosha
Kikuri-Hime × Magatsu-Izanagi
Kikuri-Hime × Suparna
Orthrus × Asura
Ananta × Seiten Taisei
Kingu × Seiten Taisei
Kin-Ki × Norn
Suzaku × Norn
Yatsufusa × Suparna
Baphomet × Scathach
Seiryu × Isis
Narasimha × Scathach
Byakko × Atropos
Chernobog × Atropos
Chernobog × Lakshmi
Jatayu × Hell Biker
Hariti × Horus
Hariti × Seiten Taisei
Ananta × Yurlungur
Kumbhanda × Norn
White Rider × Hachiman
Lachesis × Magatsu-Izanagi
Quetzalcoatl × Magatsu-Izanagi
Leanan Sidhe × Asura
Daisoujou × Surt
Mother Harlot × Yurlungur
Kumbhanda × Kaguya
Narasimha × Attis
Atropos × Thor
Ananta × Atavaka
Raphael × Suparna
Cerberus × Mada
Cerberus × Mahakala
Barong × Melchizedek
Jatayu × Tzitzimitl
Ananta × Vishnu
Lachesis × Futsunushi
Cybele × Horus
Loki × Horus
Byakko × Alilat
Chernobog × Tzitzimitl
Jinn × Hachiman
Jatayu × Ishtar
Jatayu × Vasuki
Daisoujou × Alice
Uriel × Odin
Tam Lin × Scathach
Decarabia × Asura
Atropos × Seiten Taisei
Lakshmi × Seiten Taisei
Mother Harlot × Vishnu
Shiki-Ouji × Suparna
Taowu × Suparna
Suzaku × Isis
Hell Biker × Horus
Atropos × Yurlungur
Byakko × Norn
Chernobog × Norn
White Rider × Kohryu
Kumbhanda × Scathach
Lilith × Beelzebub
Kikuri-Hime × Asura
Ananta × Magatsu-Izanagi
Kingu × Magatsu-Izanagi
Tam Lin × Attis
Yatsufusa × Asura
Chernobog × Kaguya
Hariti × Magatsu-Izanagi
Hariti × Suparna
Atropos × Atavaka
Thor × Norn
Horus × Tzitzimitl
Seiten Taisei × Tzitzimitl
Atropos × Vishnu
Jinn × Kohryu
Daisoujou × Mada
Daisoujou × Mahakala
Ananta × Futsunushi
Yurlungur × Alilat
Surt × Hachiman
Horus × Ishtar
Horus × Vasuki
Barong × Sraosha
Raphael × Asura
Seiten Taisei × Norn
Melchizedek × Odin
Jatayu × Scathach
Yurlungur × Norn
Cybele × Suparna
Loki × Suparna
Byakko × Isis
Chernobog × Scathach
Hachiman × Alice
Seiten Taisei × Kaguya
Atropos × Magatsu-Izanagi
Lakshmi × Magatsu-Izanagi
Belphegor × Beelzebub
Shiki-Ouji × Asura
Taowu × Asura
Alilat × Vishnu
Hell Biker × Suparna
Jatayu × Attis
Atavaka × Norn
Norn × Vishnu
Surt × Kohryu
Atropos × Futsunushi
Hariti × Asura
Tzitzimitl × Magatsu-Izanagi
Tzitzimitl × Suparna
Horus × Scathach
Seiten Taisei × Scathach
Odin × Sraosha
Alice × Kohryu
Ishtar × Suparna
Vasuki × Suparna
Hachiman × Mada
Hachiman × Mahakala
Yurlungur × Isis
Norn × Magatsu-Izanagi
Horus × Attis
Cybele × Asura
Loki × Asura
Kaguya × Magatsu-Izanagi
Vishnu × Isis
Norn × Futsunushi
Hell Biker × Asura
Kohryu × Mada
Kohryu × Mahakala
Magatsu-Izanagi × Scathach
Suparna × Scathach
Tzitzimitl × Asura
Ishtar × Asura
Vasuki × Asura
Suparna × Attis
Scathach × Asura
Attis × Asura
```

### Horus — Lv. 68, Sun — 83 normal recipes
VelvetCalc easiest-pair reference: Belphegor + Jinn

```text
Sui-Ki × Thor
Kin-Ki × Seth
Lilith × Surt
Cerberus × Tzitzimitl
Kikuri-Hime × Kaguya
Succubus × Mada
Ganga × Lucifer
Belphegor × Jinn
Daisoujou × Siegfried
Kali × Vishnu
Kushinada-Hime × Scathach
Hariti × Lakshmi
Kin-Ki × Hachiman
Cerberus × Atavaka
Pabilsag × Vishnu
Kikuri-Hime × Kohryu
Kikuri-Hime × Satan
Hokuto Seikun × Scathach
Byakko × Siegfried
Daisoujou × Thor
Taowu × Surt
Hokuto Seikun × Futsunushi
Chernobog × Cybele
Hariti × Trumpeter
Kumbhanda × Ishtar
Kali × Kohryu
Kurama Tengu × Mahakala
Decarabia × Futsunushi
Flauros × Zaou-Gongen
Byakko × Barong
Niddhoggr × Alice
Yatsufusa × Mada
Triglav × Sandalphon
Parvati × Ardha
Jinn × Hell Biker
Kingu × Tzitzimitl
Shiki-Ouji × Atavaka
Suzaku × Odin
Girimehkala × Futsunushi
Rangda × Beelzebub
Mot × Ongyo-Ki
Loki × Thor
Anubis × Tzitzimitl
Hariti × Hachiman
Sui-Ki × Atavaka
Rangda × Attis
Jinn × Belial
Belphegor × Surt
Daisoujou × Tzitzimitl
Kin-Ki × Kohryu
Raphael × Magatsu-Izanagi
Quetzalcoatl × Scathach
Genbu × Zaou-Gongen
Parvati × Lucifer
Hariti × Michael
White Rider × Arahabaki
Kin-Ki × Baal Zebul
Lilith × Mada
Cerberus × Scathach
Kikuri-Hime × Metatron
Cybele × Seiten Taisei
Siegfried × Yurlungur
Daisoujou × Atavaka
Cerberus × Futsunushi
Thor × Seth
Siegfried × Hachiman
Chernobog × Ishtar
Jinn × Vasuki
Hariti × Kaguya
Niddhoggr × Mahakala
Barong × Yurlungur
Taowu × Mada
Hell Biker × Surt
Thor × Hachiman
Lakshmi × Tzitzimitl
Nebiros × Alice
Hariti × Kohryu
Hariti × Satan
Hokuto Seikun × Zaou-Gongen
Jatayu × Suparna
Tam Lin × Asura
Jatayu × Asura
Suparna × Asura
```

### Seiten Taisei — Lv. 68, Jester — 1 normal recipes
VelvetCalc easiest-pair reference: Chernobog + Magatsu-Izanagi

```text
Chernobog × Magatsu-Izanagi
```

### Seth — Lv. 68, Moon — 174 normal recipes
VelvetCalc easiest-pair reference: Garuda + Uriel

```text
Kikuri-Hime × Hell Biker
Kurama Tengu × Hell Biker
Narasimha × Kartikeya
Kushinada-Hime × Hachiman
Power × Helel
Garuda × Uriel
Taowu × Hariti
Kin-Ki × Belphegor
Thoth × Alilat
Yatagarasu × Saturnus
Parvati × Mada
Setanta × Beelzebub
Mothman × Attis
Undine × Attis
Shiki-Ouji × Mother Harlot
Skadi × Loki
Ganesha × Melchizedek
Throne × Kartikeya
Kurama Tengu × Seiten Taisei
Decarabia × Alilat
Succubus × Atavaka
Pale Rider × Ongyo-Ki
Unicorn × Helel
Garuda × Daisoujou
Niddhoggr × Chernobog
Skadi × Barong
Cerberus × Lakshmi
Kikuri-Hime × Surt
Rangda × Tzitzimitl
Thoth × Alice
Fuu-Ki × Sraosha
Black Frost × Isis
Pazuzu × Futsunushi
Kingu × Daisoujou
Garuda × Jatayu
Kumbhanda × Nebiros
Lilith × Barong
Lilith × Thor
Ganesha × Horus
Gabriel × Odin
Succubus × Odin
Hitokoto-Nushi × Magatsu-Izanagi
Dis × Scathach
Orthrus × Scathach
Neko Shogun × Asura
Gdon × Helel
Taowu × Nebiros
Raphael × Hell Biker
Cerberus × Kartikeya
Pabilsag × Belial
Yatsufusa × Tzitzimitl
Kikuri-Hime × Vasuki
Kurama Tengu × Vasuki
Hokuto Seikun × Kaguya
Fuu-Ki × Kohryu
Okuninushi × Mahakala
Parvati × Attis
Taowu × Cybele
Tam Lin × Kartikeya
Ganesha × Hachiman
Yatsufusa × Ishtar
Baphomet × Arahabaki
Mot × Odin
Hokuto Seikun × Saturnus
Kushinada-Hime × Kohryu
Fuu-Ki × Suparna
Okuninushi × Isis
Virtue × Helel
Hariti × Jinn
Niddhoggr × Hell Biker
Pabilsag × Alilat
Quetzalcoatl × Hachiman
Orthrus × Ongyo-Ki
Kin-Ki × Belial
Yatsufusa × Arahabaki
Narasimha × Saturnus
Okuninushi × Beelzebub
Loa × Ongyo-Ki
White Rider × Barong
Garuda × Melchizedek
Niddhoggr × Seiten Taisei
Pabilsag × Alice
Thoth × Mahakala
Hitokoto-Nushi × Attis
Flauros × Helel
Mother Harlot × Loki
Raphael × Vasuki
Ganesha × Sraosha
Throne × Saturnus
Thoth × Isis
Succubus × Futsunushi
Triglav × Beelzebub
Leanan Sidhe × Attis
Chernobog × Nebiros
Mother Harlot × Barong
Daisoujou × Lakshmi
Hariti × Hell Biker
Uriel × Kartikeya
Garuda × Horus
Lilith × Atavaka
Kurama Tengu × Magatsu-Izanagi
Decarabia × Isis
Dominion × Helel
Belphegor × Barong
Belphegor × Thor
Shiki-Ouji × Alilat
Taowu × Tzitzimitl
Niddhoggr × Vasuki
Cerberus × Kaguya
Skadi × Odin
Ganesha × Kohryu
Kikuri-Hime × Mada
Rangda × Scathach
Thoth × Beelzebub
Daisoujou × Kartikeya
Garuda × Hachiman
Taowu × Ishtar
Lilith × Odin
Cerberus × Saturnus
Quetzalcoatl × Kohryu
Ganesha × Suparna
Yatagarasu × Helel
Jatayu × Kartikeya
Hariti × Surt
Kingu × Hachiman
Kumbhanda × Arahabaki
Tam Lin × Saturnus
Yatsufusa × Scathach
Nebiros × Hell Biker
Taowu × Arahabaki
Pabilsag × Mahakala
Baphomet × Ongyo-Ki
Fuu-Ki × Asura
Cybele × Hell Biker
Hariti × Vasuki
Pabilsag × Isis
Kikuri-Hime × Attis
Kurama Tengu × Attis
Nebiros × Seiten Taisei
Garuda × Sraosha
Yatsufusa × Ongyo-Ki
Jinn × Tzitzimitl
White Rider × Odin
Niddhoggr × Magatsu-Izanagi
Pabilsag × Beelzebub
Hokuto Seikun × Helel
Melchizedek × Kartikeya
Barong × Belial
Thor × Belial
Belphegor × Atavaka
Uriel × Saturnus
Garuda × Kohryu
Lilith × Futsunushi
Loki × Alilat
Nebiros × Vasuki
Daisoujou × Kaguya
Mother Harlot × Odin
Kingu × Kohryu
Sui-Ki × Baal Zebul
Garuda × Suparna
Narasimha × Helel
Kartikeya × Horus
Barong × Alilat
Lakshmi × Hachiman
Cybele × Vasuki
Chernobog × Arahabaki
Belphegor × Odin
Daisoujou × Saturnus
Shiki-Ouji × Isis
Taowu × Scathach
Kin-Ki × Beelzebub
Raphael × Attis
Sui-Ki × Sandalphon
Baal Zebul × Sandalphon
```

### Surt — Lv. 69, Magician — 102 normal recipes
VelvetCalc easiest-pair reference: Byakko + Nebiros

```text
Niddhoggr × Yurlungur
Suzaku × Hachiman
Quetzalcoatl × Arahabaki
Leanan Sidhe × Ongyo-Ki
Byakko × Nebiros
Abaddon × Tzitzimitl
Niddhoggr × Alilat
Kumbhanda × Hachiman
Skadi × Arahabaki
Cerberus × Vishnu
Cu Chulainn × Scathach
Mot × Scathach
Kushinada-Hime × Beelzebub
Okuninushi × Sandalphon
Belphegor × Lakshmi
Mother Harlot × Melchizedek
Kingu × Belial
Uriel × Belial
Niddhoggr × Ishtar
Suzaku × Atavaka
Raphael × Arahabaki
Skadi × Sraosha
Kikuri-Hime × Mahakala
Gabriel × Ongyo-Ki
Kushinada-Hime × Ongyo-Ki
Nebiros × Cybele
Siegfried × Loki
Byakko × Thor
Belphegor × Melchizedek
Suzaku × Arahabaki
Kin-Ki × Vishnu
Lilith × Kaguya
Lilith × Sraosha
Kurama Tengu × Isis
Seiryu × Futsunushi
Nebiros × Lakshmi
Siegfried × Thor
Daisoujou × Seiten Taisei
Hariti × Masakado
Uriel × Alilat
White Rider × Tzitzimitl
Shiki-Ouji × Norn
Niddhoggr × Vishnu
Pabilsag × Baal Zebul
Throne × Isis
Kikuri-Hime × Shiva
Black Frost × Zaou-Gongen
Loki × Atropos
Daisoujou × Yurlungur
Niddhoggr × Kaguya
Cerberus × Magatsu-Izanagi
Seiryu × Ongyo-Ki
Thoth × Sandalphon
Loki × Melchizedek
Shiki-Ouji × Sraosha
Suzaku × Kohryu
Kali × Futsunushi
Throne × Beelzebub
Hariti × Alice
Kingu × Arahabaki
Sui-Ki × Odin
Kumbhanda × Kohryu
Nebiros × Yurlungur
Byakko × Hachiman
Chernobog × Hachiman
Mara × Tzitzimitl
Quetzalcoatl × Beelzebub
Barong × Seth
Lakshmi × Belial
Nebiros × Alilat
Mother Harlot × Arahabaki
Daisoujou × Vishnu
Quetzalcoatl × Ongyo-Ki
Triglav × Zaou-Gongen
Melchizedek × Belial
Thor × Yurlungur
Nebiros × Ishtar
Byakko × Atavaka
Mother Harlot × Sraosha
Hariti × Yoshitsune
Abaddon × Scathach
Niddhoggr × Isis
Suzaku × Futsunushi
Skadi × Ongyo-Ki
Siegfried × Atavaka
Byakko × Arahabaki
Belphegor × Kaguya
Belphegor × Sraosha
Raphael × Ongyo-Ki
Pabilsag × Sandalphon
Melchizedek × Alilat
Loki × Norn
Nebiros × Vishnu
Suzaku × Ongyo-Ki
Decarabia × Zaou-Gongen
Cybele × Arahabaki
Nebiros × Kaguya
Daisoujou × Magatsu-Izanagi
Hariti × Mahakala
Uriel × Isis
White Rider × Scathach
Jinn × Mada
```

### Masakado — Lv. 69, Tower — 3 normal recipes
VelvetCalc easiest-pair reference: Mara + Yoshitsune

```text
Mara × Yoshitsune
Mara × Shiva
Yoshitsune × Shiva
```

### Yurlungur — Lv. 69, Temperance — 100 normal recipes
VelvetCalc easiest-pair reference: Jatayu + Nebiros

```text
Jatayu × Nebiros
Jatayu × Siegfried
Anubis × Thor
Shiki-Ouji × Belial
Kali × Sraosha
Decarabia × Mada
Dominion × Asura
Belphegor × Loki
Mother Harlot × Lakshmi
Shiki-Ouji × Surt
Throne × Kohryu
Kurama Tengu × Suparna
Baphomet × Mahakala
Thoth × Futsunushi
Jinn × Loki
Daisoujou × Melchizedek
Mother Harlot × Hell Biker
Uriel × Horus
White Rider × Seiten Taisei
Taowu × Alilat
Kin-Ki × Michael
Tam Lin × Arahabaki
Cerberus × Sraosha
Skadi × Kaguya
Throne × Suparna
Gabriel × Attis
Triglav × Metatron
Jinn × Thor
Jatayu × Melchizedek
Sui-Ki × Alilat
Kumbhanda × Alice
Tam Lin × Sraosha
Kali × Suparna
Girimehkala × Isis
Rangda × Futsunushi
Decarabia × Beelzebub
Hitokoto-Nushi × Asura
Mother Harlot × Seth
Kingu × Alilat
Uriel × Hachiman
Kin-Ki × Odin
Kin-Ki × Sraosha
Yatsufusa × Isis
Gabriel × Sandalphon
Hanuman × Asura
Dominion × Zaou-Gongen
Siegfried × Melchizedek
Skadi × Baal Zebul
Throne × Futsunushi
Narasimha × Ongyo-Ki
Barong × Thor
Uriel × Atavaka
Kin-Ki × Satan
Quetzalcoatl × Isis
Yatagarasu × Zaou-Gongen
Thor × Melchizedek
Nebiros × Horus
Siegfried × Horus
Mother Harlot × Vasuki
Anubis × Atavaka
Pabilsag × Futsunushi
Thor × Trumpeter
Loki × Belial
Niddhoggr × Suparna
Kin-Ki × Mada
Loki × Surt
Kumbhanda × Mahakala
Triglav × Ardha
Melchizedek × Horus
Thor × Surt
Chernobog × Alice
Jinn × Atavaka
Jatayu × Arahabaki
Daisoujou × Sraosha
Mother Harlot × Kaguya
Uriel × Kohryu
Shiki-Ouji × Mada
Skadi × Attis
Kurama Tengu × Asura
Lakshmi × Alilat
Jatayu × Sraosha
White Rider × Magatsu-Izanagi
Uriel × Suparna
Taowu × Isis
Tam Lin × Ongyo-Ki
Throne × Asura
Hell Biker × Alilat
Melchizedek × Hachiman
Sui-Ki × Isis
Skadi × Sandalphon
Kali × Asura
Triglav × Lucifer
Barong × Atavaka
Thor × Michael
Siegfried × Sraosha
Mother Harlot × Baal Zebul
Kingu × Isis
Shiki-Ouji × Beelzebub
Kin-Ki × Metatron
Narasimha × Zaou-Gongen
```

### Tzitzimitl — Lv. 70, Priestess — 192 normal recipes
VelvetCalc easiest-pair reference: Ananta + Daisoujou

```text
Ananta × Daisoujou
Shiki-Ouji × Chernobog
Taowu × Chernobog
Tam Lin × Atropos
Tam Lin × Lakshmi
Baphomet × Vasuki
Thoth × Arahabaki
Clotho × Kaguya
Samael × Attis
Anubis × Mother Harlot
Ananta × Jatayu
Kingu × Jatayu
Sui-Ki × Mara
Kumbhanda × Loki
Raphael × Melchizedek
Skadi × Trumpeter
Lachesis × Horus
Quetzalcoatl × Horus
Girimehkala × Vasuki
Narasimha × Norn
Alraune × Mahakala
Yatagarasu × Isis
Taotie × Sandalphon
Titania × Lucifer
Niddhoggr × Barong
Skadi × Belial
Skadi × Horus
Throne × Ishtar
Throne × Vasuki
Girimehkala × Alice
Clotho × Kohryu
Gabriel × Satan
Dominion × Attis
Samael × Sandalphon
Gorgon × Asura
Mother Harlot × Belphegor
Mother Harlot × Jatayu
Kumbhanda × Hell Biker
Lachesis × Hachiman
Yatsufusa × Alice
Narasimha × Kaguya
Clotho × Suparna
Gabriel × Suparna
Kushinada-Hime × Suparna
Alraune × Shiva
Fortuna × Asura
Uriel × Cybele
Taowu × Melchizedek
Kurama Tengu × Odin
Loa × Attis
Ananta × Lakshmi
Kingu × Atropos
Sui-Ki × Hell Biker
Abaddon × Seth
Lilith × Alilat
Tam Lin × Alilat
Quetzalcoatl × Norn
Yatsufusa × Sraosha
Girimehkala × Yoshitsune
Cu Chulainn × Baal Zebul
Mot × Baal Zebul
Decarabia × Magatsu-Izanagi
Succubus × Isis
Alraune × Attis
Okuninushi × Ongyo-Ki
Orthrus × Sandalphon
Raja Naga × Asura
Uriel × Hell Biker
White Rider × Hell Biker
Shiki-Ouji × Seiten Taisei
Taowu × Seiten Taisei
Taowu × Seth
Cerberus × Norn
Skadi × Michael
Pabilsag × Arahabaki
Gorgon × Ardha
Daisoujou × Atropos
Tam Lin × Norn
Lachesis × Kaguya
Gabriel × Beelzebub
Chernobog × Loki
Jatayu × Atropos
Jatayu × Lakshmi
Ananta × Horus
Kingu × Horus
White Rider × Seth
Sui-Ki × Masakado
Kumbhanda × Vasuki
Yatsufusa × Baal Zebul
Yatsufusa × Magatsu-Izanagi
Girimehkala × Mahakala
Narasimha × Isis
Mother Harlot × Trumpeter
Tam Lin × Kaguya
Raphael × Sraosha
Lachesis × Kohryu
Yatsufusa × Mahakala
Thoth × Ongyo-Ki
Gabriel × Metatron
Gorgon × Lucifer
Nebiros × Barong
Chernobog × Hell Biker
Mother Harlot × Belial
Mother Harlot × Horus
Ananta × Hachiman
Sui-Ki × Vasuki
Taowu × Alice
Skadi × Satan
Lachesis × Suparna
Quetzalcoatl × Suparna
Girimehkala × Shiva
Mot × Attis
Anubis × Alilat
Uriel × Ishtar
Uriel × Vasuki
White Rider × Vasuki
Sui-Ki × Alice
Niddhoggr × Odin
Skadi × Suparna
Baphomet × Attis
Atropos × Lakshmi
Cybele × Melchizedek
Mara × Seth
Kingu × Norn
Taowu × Sraosha
Girimehkala × Attis
Cu Chulainn × Sandalphon
Mot × Sandalphon
Clotho × Asura
Gabriel × Asura
Kushinada-Hime × Asura
Belphegor × Alilat
Jatayu × Alilat
Throne × Attis
Hell Biker × Melchizedek
Loki × Seiten Taisei
Daisoujou × Norn
Mother Harlot × Michael
Ananta × Kaguya
Sui-Ki × Yoshitsune
Abaddon × Baal Zebul
Lilith × Isis
Tam Lin × Isis
Atropos × Horus
Lakshmi × Horus
Chernobog × Vasuki
Jatayu × Norn
Taowu × Baal Zebul
Shiki-Ouji × Magatsu-Izanagi
Taowu × Magatsu-Izanagi
Skadi × Beelzebub
Pabilsag × Ongyo-Ki
Yatsufusa × Sandalphon
Hell Biker × Seiten Taisei
Hell Biker × Seth
Ananta × Kohryu
Taowu × Mahakala
Gabriel × Ardha
Atropos × Hachiman
Jatayu × Kaguya
Ananta × Suparna
White Rider × Baal Zebul
Kingu × Suparna
Sui-Ki × Mahakala
Skadi × Metatron
Mother Harlot × Satan
Seth × Masakado
Trumpeter × Alilat
Melchizedek × Ishtar
Melchizedek × Vasuki
Lakshmi × Norn
Nebiros × Odin
Mother Harlot × Suparna
Sui-Ki × Shiva
Kumbhanda × Attis
Lachesis × Asura
Quetzalcoatl × Asura
Gabriel × Lucifer
Belial × Alilat
Horus × Alilat
Hell Biker × Alice
Barong × Arahabaki
Cybele × Sraosha
Anubis × Isis
Hariti × Scathach
Skadi × Asura
Seiten Taisei × Vasuki
Seth × Vasuki
Atropos × Kaguya
Mara × Baal Zebul
Sui-Ki × Attis
Abaddon × Sandalphon
```

### Alilat — Lv. 70, Empress — 165 normal recipes
VelvetCalc easiest-pair reference: Kingu + Byakko

```text
Kingu × Byakko
Sui-Ki × Nebiros
Shiki-Ouji × Cybele
Niddhoggr × Atropos
Cerberus × Seth
Quetzalcoatl × Yurlungur
Kurama Tengu × Norn
Rangda × Arahabaki
Fuu-Ki × Magatsu-Izanagi
Okuninushi × Scathach
Flauros × Sandalphon
Makami × Lucifer
Ananta × Nebiros
Garuda × Loki
Taowu × Barong
Lilith × Seth
Pabilsag × Hachiman
Pabilsag × Tzitzimitl
Ganesha × Vasuki
Yatsufusa × Michael
Girimehkala × Arahabaki
Seiryu × Kaguya
Decarabia × Saturnus
Thoth × Kohryu
Succubus × Baal Zebul
Dis × Ongyo-Ki
Pazuzu × Sandalphon
Pale Rider × Helel
Kumbhanda × Kartikeya
Pabilsag × Vasuki
Kikuri-Hime × Odin
Baphomet × Saturnus
Hokuto Seikun × Baal Zebul
Alraune × Beelzebub
Orthrus × Metatron
Samael × Asura
Garuda × Hell Biker
Shiki-Ouji × Kartikeya
Taowu × Kartikeya
Taowu × Trumpeter
Niddhoggr × Seth
Yatsufusa × Odin
Mot × Suparna
Alraune × Ongyo-Ki
Okuninushi × Attis
Hariti × Barong
Niddhoggr × Surt
Lachesis × Arahabaki
Quetzalcoatl × Vishnu
Yatsufusa × Saturnus
Girimehkala × Kohryu
Thoth × Scathach
Pale Rider × Zaou-Gongen
Chernobog × Siegfried
Jinn × Nebiros
Daisoujou × Barong
Anubis × Hell Biker
Sui-Ki × Belial
Garuda × Seiten Taisei
Tam Lin × Alice
Yatsufusa × Satan
Kurama Tengu × Baal Zebul
Narasimha × Mahakala
Fuu-Ki × Attis
Hitokoto-Nushi × Sandalphon
Black Frost × Helel
White Rider × Horus
Cerberus × Odin
Kurama Tengu × Mada
Clotho × Ongyo-Ki
Orthrus × Helel
Byakko × Lakshmi
Kingu × Yurlungur
Sui-Ki × Hachiman
Shiki-Ouji × Ishtar
Niddhoggr × Norn
Pabilsag × Kohryu
Ganesha × Magatsu-Izanagi
Kali × Magatsu-Izanagi
Thoth × Attis
Loa × Helel
Cybele × Loki
Nebiros × Atropos
Daisoujou × Seth
Garuda × Vasuki
Taowu × Michael
Suzaku × Kaguya
Succubus × Sandalphon
Chernobog × Kartikeya
Belphegor × Seth
Cerberus × Baal Zebul
Girimehkala × Beelzebub
Rangda × Ongyo-Ki
Hokuto Seikun × Sandalphon
Orthrus × Ardha
Anubis × Vasuki
Sui-Ki × Arahabaki
Taowu × Odin
Kumbhanda × Saturnus
Lilith × Baal Zebul
Pabilsag × Scathach
Girimehkala × Ongyo-Ki
Loa × Zaou-Gongen
Barong × Hell Biker
Loki × Kartikeya
Nebiros × Seth
Siegfried × Seiten Taisei
Ananta × Arahabaki
Kingu × Vishnu
Shiki-Ouji × Saturnus
Taowu × Saturnus
Tam Lin × Mahakala
Nebiros × Surt
Taowu × Satan
Niddhoggr × Baal Zebul
Ganesha × Attis
Yatsufusa × Metatron
Kurama Tengu × Sandalphon
Mot × Asura
Orthrus × Lucifer
Hell Biker × Kartikeya
Hell Biker × Trumpeter
Jatayu × Alice
Hariti × Odin
Sui-Ki × Kohryu
Niddhoggr × Mada
Pabilsag × Attis
Lachesis × Ongyo-Ki
Decarabia × Helel
Lakshmi × Yurlungur
Daisoujou × Odin
Garuda × Magatsu-Izanagi
Baphomet × Helel
Kartikeya × Seiten Taisei
Barong × Hachiman
Barong × Tzitzimitl
Loki × Ishtar
Nebiros × Norn
Jinn × Arahabaki
White Rider × Suparna
Belial × Seth
Barong × Vasuki
Byakko × Kaguya
Cerberus × Sandalphon
Yatsufusa × Helel
Chernobog × Saturnus
Daisoujou × Baal Zebul
Lilith × Sandalphon
Baphomet × Zaou-Gongen
Seth × Hachiman
Kartikeya × Vasuki
Trumpeter × Vasuki
Hell Biker × Michael
Atropos × Arahabaki
Lakshmi × Vishnu
Belphegor × Baal Zebul
Sui-Ki × Beelzebub
Loki × Saturnus
Jatayu × Mahakala
Mother Harlot × Isis
Garuda × Attis
Sui-Ki × Ongyo-Ki
Taowu × Metatron
Niddhoggr × Sandalphon
Yatsufusa × Ardha
```

### Hachiman — Lv. 70, Hierophant — 187 normal recipes
VelvetCalc easiest-pair reference: Belphegor + Jatayu

```text
Kali × Alilat
Kikuri-Hime × Atavaka
Hariti × Byakko
Kin-Ki × Kartikeya
Suzaku × Kartikeya
Raphael × Belial
Tam Lin × Belial
Lilith × Horus
Kali × Vasuki
Kikuri-Hime × Vishnu
Kushinada-Hime × Baal Zebul
Succubus × Suparna
Hanuman × Isis
Yatagarasu × Beelzebub
Raja Naga × Sandalphon
Belphegor × Jatayu
Garuda × Thor
Sui-Ki × Lakshmi
Raphael × Yurlungur
Ganesha × Atavaka
Girimehkala × Kaguya
Seiryu × Saturnus
Triglav × Scathach
Leanan Sidhe × Futsunushi
Mother Harlot × Siegfried
Kali × Arahabaki
Ganesha × Vishnu
Fuu-Ki × Futsunushi
Leanan Sidhe × Beelzebub
Pazuzu × Asura
Mothman × Zaou-Gongen
Chernobog × Jinn
Hariti × Thor
Kumbhanda × Surt
Kin-Ki × Tzitzimitl
Suzaku × Tzitzimitl
Lilith × Ishtar
Rangda × Magatsu-Izanagi
Hanuman × Attis
Hanuman × Ongyo-Ki
Gorgon × Zaou-Gongen
Belphegor × Cybele
Shiki-Ouji × Yurlungur
Kin-Ki × Ishtar
Suzaku × Ishtar
Raphael × Atavaka
Baphomet × Mada
Nebiros × Siegfried
Byakko × Cybele
Byakko × Loki
Kingu × Seth
Garuda × Yurlungur
Raphael × Vishnu
Seiryu × Scathach
Genbu × Helel
Hariti × Yurlungur
Quetzalcoatl × Baal Zebul
Kikuri-Hime × Futsunushi
Narasimha × Beelzebub
Kushinada-Hime × Sandalphon
Cybele × Thor
Siegfried × Hell Biker
Byakko × Kartikeya
Jatayu × Belial
Belphegor × Horus
Garuda × Atavaka
Shiki-Ouji × Vishnu
Kin-Ki × Saturnus
Suzaku × Saturnus
Kali × Isis
Orthrus × Zaou-Gongen
Jinn × Seiten Taisei
Garuda × Vishnu
Lilith × Suparna
Ganesha × Futsunushi
Succubus × Asura
Triglav × Helel
Chernobog × Surt
Hariti × Atavaka
Sui-Ki × Kaguya
Hitokoto-Nushi × Zaou-Gongen
Thor × Kartikeya
Cybele × Belial
Byakko × Tzitzimitl
Belphegor × Ishtar
Hariti × Vishnu
Kali × Attis
Kali × Ongyo-Ki
Lakshmi × Seth
Cybele × Yurlungur
Loki × Yurlungur
Siegfried × Alilat
Byakko × Ishtar
Kumbhanda × Mada
Kin-Ki × Scathach
Suzaku × Scathach
Raphael × Futsunushi
Siegfried × Vasuki
Raphael × Beelzebub
Tam Lin × Beelzebub
Seiryu × Helel
Gabriel × Zaou-Gongen
Thor × Tzitzimitl
Kingu × Baal Zebul
Quetzalcoatl × Sandalphon
Belial × Horus
Kartikeya × Yurlungur
Thor × Ishtar
Cybele × Atavaka
Siegfried × Arahabaki
Seiten Taisei × Surt
Cybele × Vishnu
Loki × Vishnu
Byakko × Saturnus
Garuda × Futsunushi
Belphegor × Suparna
Kurama Tengu × Zaou-Gongen
Yurlungur × Tzitzimitl
Belial × Ishtar
Kartikeya × Atavaka
Jinn × Magatsu-Izanagi
Hariti × Futsunushi
Lilith × Asura
Yatsufusa × Zaou-Gongen
Yurlungur × Ishtar
Kartikeya × Vishnu
Thor × Saturnus
Chernobog × Mada
Byakko × Scathach
Kin-Ki × Helel
Suzaku × Helel
Tzitzimitl × Atavaka
Seth × Kaguya
Lakshmi × Baal Zebul
Siegfried × Isis
Jatayu × Beelzebub
Kingu × Sandalphon
Skadi × Zaou-Gongen
Ishtar × Atavaka
Tzitzimitl × Vishnu
Ishtar × Vishnu
Yurlungur × Saturnus
Thor × Scathach
Cybele × Futsunushi
Belial × Suparna
Cybele × Beelzebub
Siegfried × Attis
Siegfried × Ongyo-Ki
Niddhoggr × Zaou-Gongen
Surt × Magatsu-Izanagi
Seiten Taisei × Mada
Taowu × Zaou-Gongen
Atavaka × Saturnus
Kartikeya × Futsunushi
Belphegor × Asura
Vishnu × Saturnus
Yurlungur × Scathach
Horus × Beelzebub
Lakshmi × Sandalphon
Byakko × Helel
Tzitzimitl × Futsunushi
Mother Harlot × Zaou-Gongen
Kaguya × Baal Zebul
Atavaka × Scathach
Ishtar × Futsunushi
Vishnu × Scathach
Ishtar × Beelzebub
Thor × Helel
Nebiros × Zaou-Gongen
Belial × Asura
Magatsu-Izanagi × Mada
Saturnus × Futsunushi
Yurlungur × Helel
Hell Biker × Zaou-Gongen
Suparna × Beelzebub
Kaguya × Sandalphon
Scathach × Futsunushi
Atavaka × Helel
Vishnu × Helel
Alilat × Zaou-Gongen
Vasuki × Zaou-Gongen
Arahabaki × Zaou-Gongen
Beelzebub × Asura
Futsunushi × Helel
Isis × Zaou-Gongen
Attis × Zaou-Gongen
Ongyo-Ki × Zaou-Gongen
```

## Per-profile recipe-count reconciliation

| Persona | Level | VelvetCalc count | Derived count | ArcanaFuse no-fallback alternative |
|---|---:|---:|---:|---:|
| Shiki-Ouji | 56 | 1 | 1 | — |
| Taowu | 56 | 391 | 391 | — |
| Garuda | 57 | 128 | 128 | — |
| Sui-Ki | 57 | 212 | 212 | — |
| Uriel | 58 | 207 | 207 | — |
| Ananta | 58 | 4 | 4 | — |
| White Rider | 58 | 526 | 526 | 296 |
| Kingu | 58 | 4 | 4 | — |
| Hariti | 59 | 294 | 294 | — |
| Anubis | 59 | 2 | 2 | — |
| Mother Harlot | 60 | 195 | 195 | — |
| Daisoujou | 60 | 162 | 162 | — |
| Belphegor | 61 | 159 | 159 | — |
| Jatayu | 61 | 281 | 281 | — |
| Jinn | 62 | 380 | 380 | — |
| Mara | 62 | 6 | 6 | — |
| Byakko | 62 | 161 | 161 | — |
| Chernobog | 62 | 4 | 4 | — |
| Nebiros | 63 | 152 | 152 | — |
| Siegfried | 63 | 265 | 265 | — |
| Cybele | 64 | 188 | 188 | — |
| Barong | 65 | 277 | 277 | — |
| Atropos | 65 | 1 | 1 | — |
| Thor | 65 | 223 | 223 | — |
| Lakshmi | 65 | 1 | 1 | — |
| Melchizedek | 66 | 120 | 120 | — |
| Hell Biker | 66 | 190 | 190 | — |
| Kartikeya | 67 | 143 | 143 | — |
| Belial | 68 | 163 | 163 | 94 |
| Horus | 68 | 83 | 83 | — |
| Seiten Taisei | 68 | 1 | 1 | — |
| Seth | 68 | 174 | 174 | — |
| Surt | 69 | 102 | 102 | — |
| Masakado | 69 | 3 | 3 | — |
| Yurlungur | 69 | 100 | 100 | — |
| Tzitzimitl | 70 | 192 | 192 | — |
| Alilat | 70 | 165 | 165 | — |
| Hachiman | 70 | 187 | 187 | 124 |

## Open validation

- Full pair lists are formula-derived, not directly rendered by the ArcanaFuse reverse-lookup page in static HTML.
- The formula edge-case disagreement for White Rider, Belial and Hachiman remains open because IGN is inaccessible in this retrieval session.
- Direct North American Switch validation of all pairs and minimum protagonist level gates remains outstanding.
- These recipe lists do not complete Persona profiles; skill inheritance, exact acquisition/floor details, card routes and other checklist fields remain governed by PERSONA_DATABASE_RESEARCH.md.


## ArcanaFuse profile and first-pair validation — 2026-12-04

All 39 ArcanaFuse individual profile pages were opened and compared with the VelvetCalc extracts; no discrepancy was observed in base stats, listed affinities or natural-skill progression. The first-listed normal recipe pair on each of the 38 normal-fusion profile pages appears in the corresponding full derived pair list above (38/38). Trumpeter's ArcanaFuse page confirms its special-fusion-only classification and fixed recipe. The three formula-edge disagreements remain open as described in the source-disagreement section.
