# Inaba Log — Persona Fusion Recipe Research, Levels 49–55

Documentation-only derived recipe research. No canonical data, application code, UI, tests, saves, PRs or deployments were changed.

## Method and validation

- Targets: 15 normal-fusion profiles in the 49–55 band. Yatsufusa and Tam Lin are documented separately as fixed special fusions; the three Fortune party forms are initial/evolution forms, not normal-fusion results.
- Ingredient pool: all 204 non-World Personas from the existing 205-Persona ingredient index, including special-fusion-only Personas as ingredients. Special-fusion-only Personas are excluded as normal results.
- Arcana chart: registered ArcanaFuse P4G 24×24 chart, excluding World row/column. Normal pair overrides for Alice (Belial × Nebiros), Shiva (Barong × Rangda) and Ardha (Shiva × Parvati) are excluded from normal results.
- Different Arcana: calculate `floor((ingredient levels sum) / 2) + 1`; choose the lowest normal Persona of the result Arcana at or above that level, or the strongest normal Persona if the target level exceeds all candidates. If the selected result is one of the ingredients, move up to the next Persona; if none remains, no result.
- Same Arcana: choose the strongest normal Persona of that Arcana at or below the calculated level, skipping both ingredients.
- Validation: all 15 derived recipe counts match the registered VelvetCalc P4G profile counts (2,331 pairs total). The four low-count profiles with all pairs displayed by VelvetCalc (Lachesis, Quetzalcoatl, Abaddon and Kumbhanda) match the displayed pair sets after normalizing ingredient order. The same formula also reproduces the 88 existing in-repo recipe sets exactly.
- No ArcanaFuse no-fallback count discrepancy appears in this 49–55 band.

## Fixed special fusions

### Yatsufusa — Lv. 49, Hanged Man

Thoth × Orthrus × Makami × Narasimha × Mothman

### Tam Lin — Lv. 53, Sun

Gdon × Phoenix × Yatagarasu × Narasimha

The registered VelvetCalc special-fusion guide lists these exact ingredients. Special fusions bypass the normal arcana chart and require all listed ingredients in stock at once. Tam Lin's individual profile page remains inaccessible; only the fixed ingredient set is confirmed.

## Fortune party-evolution forms — no normal fusion recipe

Sukuna-Hikona, Yamato Takeru and Yamato Sumeragi are three distinct level-55 Fortune forms in one grouped roster row. The registered P4G roster lists the first as the initial party Persona and the later two as progression forms; section 27 records their individual profiles and progression metadata. Do not create normal fusion pairs for these forms.

## Full normal fusion pairs

The level shown is the target Persona's base level and minimum protagonist level for creating it. Pairs are sorted by combined ingredient base level, then maximum ingredient level, then alphabetically.

### Throne — Lv. 49, Justice — 302 normal recipes

```text
Pazuzu × Orthrus
Yamata-no-Orochi × Hanuman
Setanta × Leanan Sidhe
Mothman × Fuu-Ki
Mothman × Triglav
Pyro Jack × Gabriel
Kusi Mitama × Girimehkala
Incubus × Kikuri-Hime
Incubus × Kurama Tengu
Kusi Mitama × Kikuri-Hime
Lamia × Ganesha
Queen Mab × Pabilsag
Queen Mab × Quetzalcoatl
Shiisaa × Niddhoggr
Jack Frost × Mother Harlot
Berith × Belphegor
Titan × Jinn
Oberon × Cybele
Lilim × Hell Biker
Valkyrie × Seth
Nata Taishi × Alilat
Forneus × Hachiman
Ukobach × Arahabaki
Flauros × Hitokoto-Nushi
Gorgon × Triglav
Undine × Kushinada-Hime
Mothman × Succubus
Oni × Rangda
Unicorn × Kurama Tengu
Incubus × Yatsufusa
Nozuchi × Kali
Ares × Skadi
Hua Po × Skadi
Narcissus × Raphael
King Frost × Kumbhanda
Ippon-Datara × Daisoujou
Valkyrie × Surt
Pazuzu × Hitokoto-Nushi
Mothman × Hokuto Seikun
Undine × Thoth
Oni × Girimehkala
Oni × Kikuri-Hime
Take-Minakata × Pabilsag
Lamia × Cerberus
Vetala × Hariti
Ara Mitama × Mother Harlot
Ippon-Datara × Belphegor
Sarasvati × Belphegor
Anzu × Nebiros
Senri × Surt
Orobas × Alilat
Valkyrie × Tzitzimitl
Forneus × Atavaka
Parvati × Hanuman
Raja Naga × Leanan Sidhe
Pale Rider × Thoth
Ganga × Kali
Lamia × Lilith
Kaiwan × Niddhoggr
Jack Frost × Siegfried
Saki Mitama × Belial
Nata Taishi × Arahabaki
Neko Shogun × Kurama Tengu
Makami × Lilith
Lamia × Kin-Ki
Titania × Kin-Ki
Ares × Niddhoggr
Rakshasa × Sui-Ki
Yaksini × Jinn
Sarasvati × Siegfried
Oberon × Seiten Taisei
Lilim × Tzitzimitl
Omoikane × Arahabaki
Loa × Okuninushi
Dis × Hanuman
Parvati × Succubus
Setanta × Baphomet
Gorgon × Rangda
Ara Mitama × Nebiros
Lilim × Vasuki
Senri × Atavaka
Forneus × Saturnus
Pixie × Isis
Slime × Isis
Pyro Jack × Kali
Ganga × Lilith
Rakshasa × Hariti
Vetala × Nebiros
Ame-no-Uzume × Cybele
Ippon-Datara × Thor
Titan × Seth
Eligor × Alilat
Forneus × Kohryu
Sandman × Baal Zebul
Ukobach × Scathach
Alraune × Hanuman
Okuninushi × Leanan Sidhe
Dis × Gabriel
Orthrus × Succubus
Mothman × Ganesha
Incubus × Niddhoggr
Lamia × Garuda
Queen Mab × Kingu
High Pixie × Belphegor
Yomotsu-Ikusa × Belphegor
Andras × Siegfried
Yaksini × Thor
Berith × Belial
Titan × Surt
Oberon × Ishtar
Lilim × Arahabaki
Sandman × Mada
Hitokoto-Nushi × Fuu-Ki
Hitokoto-Nushi × Triglav
Flauros × Kurama Tengu
Yamata-no-Orochi × Kali
Undine × Pabilsag
Undine × Quetzalcoatl
Pyro Jack × Skadi
Sati × Raphael
Unicorn × Niddhoggr
Incubus × Taowu
King Frost × Chernobog
Shiisaa × Nebiros
Ippon-Datara × Kartikeya
Titan × Tzitzimitl
Sandman × Scathach
Slime × Ongyo-Ki
Hitokoto-Nushi × Succubus
Loa × Thoth
Pazuzu × Kikuri-Hime
Pazuzu × Kurama Tengu
Pale Rider × Pabilsag
Mothman × Cerberus
Kusi Mitama × Sui-Ki
Ares × Mother Harlot
Hua Po × Mother Harlot
Rakshasa × Jinn
High Pixie × Siegfried
Gurr × Barong
Vetala × Hell Biker
Ippon-Datara × Belial
Sarasvati × Belial
Eligor × Arahabaki
Valkyrie × Baal Zebul
Nata Taishi × Isis
Ukobach × Attis
Ukobach × Ongyo-Ki
Leanan Sidhe × Kushinada-Hime
Hitokoto-Nushi × Hokuto Seikun
Pazuzu × Yatsufusa
Mothman × Lilith
Lamia × Daisoujou
King Frost × Cybele
Jack Frost × Alilat
Valkyrie × Mada
Forneus × Futsunushi
Triglav × Gabriel
Leanan Sidhe × Thoth
Parvati × Kali
Setanta × Raphael
Mothman × Kin-Ki
Neko Shogun × Niddhoggr
Oni × Sui-Ki
Incubus × Hariti
Kusi Mitama × Hariti
Lamia × Belphegor
Kaiwan × Nebiros
Yaksini × Surt
Ippon-Datara × Hachiman
Senri × Mada
Orobas × Isis
Valkyrie × Scathach
Forneus × Beelzebub
Okuninushi × Baphomet
Gorgon × Kin-Ki
Makami × Belphegor
Titania × Jinn
Ares × Nebiros
Hua Po × Siegfried
Narcissus × Cybele
Ara Mitama × Alilat
Anzu × Arahabaki
Nata Taishi × Ongyo-Ki
Hanuman × Rangda
Dis × Kali
Setanta × Kumbhanda
Oni × Hariti
Vetala × Tzitzimitl
Ame-no-Uzume × Ishtar
Ippon-Datara × Atavaka
Oberon × Magatsu-Izanagi
Lilim × Scathach
Senri × Futsunushi
Omoikane × Ongyo-Ki
Sandman × Sandalphon
Hanuman × Girimehkala
Hanuman × Kikuri-Hime
Parvati × Lilith
Raja Naga × Raphael
Mothman × Garuda
Ganga × Belphegor
Kusi Mitama × Jinn
Nozuchi × Siegfried
Queen Mab × Barong
Queen Mab × Lakshmi
High Pixie × Belial
Yomotsu-Ikusa × Belial
King Frost × Seiten Taisei
Vetala × Vasuki
Yaksini × Atavaka
Gabriel × Rangda
Fuu-Ki × Kurama Tengu
Triglav × Kurama Tengu
Alraune × Kali
Hitokoto-Nushi × Ganesha
Loa × Pabilsag
Dis × Skadi
Flauros × Niddhoggr
Undine × Kingu
Incubus × Nebiros
Lamia × Thor
Titania × Thor
Rakshasa × Seth
Ara Mitama × Arahabaki
Titan × Baal Zebul
Eligor × Isis
Thoth × Baphomet
Succubus × Kikuri-Hime
Succubus × Kurama Tengu
Orthrus × Lilith
Pazuzu × Niddhoggr
Pyro Jack × Mother Harlot
Oni × Jinn
Ganga × Siegfried
Unicorn × Nebiros
Take-Minakata × Barong
Rakshasa × Surt
Vetala × Arahabaki
Ippon-Datara × Saturnus
Titan × Mada
Saki Mitama × Beelzebub
Lilim × Attis
Lilim × Ongyo-Ki
Valkyrie × Sandalphon
Pixie × Zaou-Gongen
Hokuto Seikun × Kurama Tengu
Succubus × Yatsufusa
Leanan Sidhe × Pabilsag
Leanan Sidhe × Quetzalcoatl
Hitokoto-Nushi × Cerberus
Pazuzu × Taowu
Mothman × Daisoujou
Lamia × Kartikeya
Rakshasa × Tzitzimitl
King Frost × Ishtar
Ippon-Datara × Kohryu
Titan × Scathach
Forneus × Helel
Hitokoto-Nushi × Lilith
Okuninushi × Raphael
Mothman × Belphegor
Incubus × Hell Biker
Lamia × Belial
Shiisaa × Arahabaki
Gurr × Odin
Eligor × Ongyo-Ki
Triglav × Skadi
Hitokoto-Nushi × Kin-Ki
Neko Shogun × Nebiros
Pyro Jack × Siegfried
Sati × Cybele
Makami × Belial
Titania × Surt
Ares × Alilat
Hua Po × Alilat
Narcissus × Ishtar
Jack Frost × Isis
Okuninushi × Kumbhanda
Dominion × Uriel
Pazuzu × Hariti
Setanta × Chernobog
Gorgon × Jinn
Kusi Mitama × Seth
Lamia × Hachiman
Yaksini × Mada
Berith × Beelzebub
Rangda × Kali
Kushinada-Hime × Raphael
Yamata-no-Orochi × Siegfried
Ganga × Belial
Kusi Mitama × Surt
Kaiwan × Arahabaki
Ara Mitama × Isis
Ippon-Datara × Futsunushi
Anzu × Ongyo-Ki
Virtue × Melchizedek
Power × Sraosha
Dominion × Melchizedek
Virtue × Sraosha
Dominion × Sraosha
Uriel × Melchizedek
```

### Kali — Lv. 50, Strength — 217 normal recipes

```text
Loa × Gabriel
Dis × Thoth
Dominion × Mot
Power × Sui-Ki
Lamia × Uriel
Queen Mab × Anubis
King Frost × Jinn
Legion × Nebiros
Obariyon × Vasuki
Archangel × Arahabaki
Omoikane × Suparna
Yatagarasu × Hokuto Seikun
Orthrus × Decarabia
Dominion × Rangda
Samael × Throne
Gdon × Kin-Ki
Sati × Kin-Ki
Nozuchi × Uriel
Power × White Rider
Nigi Mitama × Jinn
Phoenix × Thor
Jack Frost × Yurlungur
Xiezhai × Surt
Dis × Seiryu
Black Frost × Kurama Tengu
Dominion × Girimehkala
Dominion × Kurama Tengu
Pale Rider × Skadi
Pyro Jack × Suzaku
Ose × Niddhoggr
Ares × Jatayu
Yomotsu-Ikusa × Loki
Andras × Melchizedek
Ara Mitama × Horus
Yaksini × Seiten Taisei
Obariyon × Arahabaki
Eligor × Kaguya
Cu Sith × Kohryu
Senri × Magatsu-Izanagi
Angel × Ongyo-Ki
Triglav × Kushinada-Hime
Hitokoto-Nushi × Decarabia
Genbu × Rangda
Black Frost × Yatsufusa
Yamata-no-Orochi × Tam Lin
Ose × Taowu
Take-Minakata × Mother Harlot
Hua Po × Byakko
Legion × Hell Biker
Principality × Seth
Cu Sith × Baal Zebul
Alraune × Narasimha
Okuninushi × Rangda
Yatagarasu × Girimehkala
Dis × Throne
Virtue × Niddhoggr
Gdon × Sui-Ki
Nozuchi × Jatayu
Titania × Chernobog
Andras × Horus
Phoenix × Seth
Principality × Surt
Mokoi × Sraosha
Archangel × Baal Zebul
Angel × Sandalphon
Slime × Asura
Flauros × Tam Lin
Gorgon × Kumbhanda
Mothman × Shiki-Ouji
Power × Jinn
Narcissus × Thor
Shiisaa × Horus
Jack Frost × Vishnu
Eligor × Suparna
Archangel × Mada
Archangel × Mahakala
Sylph × Mada
Yomotsu-Shikome × Attis
Yomotsu-Shikome × Ongyo-Ki
Triglav × Narasimha
Alraune × Throne
Hitokoto-Nushi × Throne
Dis × Pabilsag
Virtue × Sui-Ki
Pyro Jack × Uriel
Unicorn × Jatayu
Power × Nebiros
Lamia × Loki
Ares × Lakshmi
Hua Po × Barong
Matador × Melchizedek
Gurr × Alilat
Phoenix × Hachiman
Ame-no-Uzume × Atavaka
Jack Frost × Odin
Jack Frost × Sraosha
Oberon × Mada
Cu Sith × Futsunushi
Gabriel × Baphomet
Raja Naga × Kin-Ki
Mothman × Uriel
Virtue × White Rider
Gdon × Daisoujou
Makami × Loki
Hua Po × Melchizedek
King Frost × Surt
Principality × Alice
Ippon-Datara × Sraosha
Hokuto Seikun × Narasimha
Thoth × Rangda
Yatagarasu × Cerberus
Loa × Skadi
Yamata-no-Orochi × Uriel
Undine × Anubis
Lamia × Melchizedek
Queen Mab × Trumpeter
Nigi Mitama × Surt
Legion × Vasuki
Phoenix × Atavaka
Principality × Arahabaki
Ara Mitama × Kaguya
Anzu × Suparna
Nata Taishi × Asura
Dis × Suzaku
Black Frost × Niddhoggr
Dominion × Niddhoggr
Mithra × Jinn
Nozuchi × Melchizedek
Ares × Horus
Archangel × Ongyo-Ki
Omoikane × Asura
Rangda × Seiryu
Decarabia × Kurama Tengu
Triglav × Quetzalcoatl
Alraune × Tam Lin
Yatagarasu × Kin-Ki
Black Frost × Taowu
Samael × Uriel
Pale Rider × Mother Harlot
Pyro Jack × Byakko
Ose × Nebiros
Titania × Seiten Taisei
Hua Po × Yurlungur
Legion × Arahabaki
Andras × Sraosha
Xiezhai × Mada
Cu Sith × Sandalphon
Narasimha × Girimehkala
Decarabia × Yatsufusa
Mot × Throne
Orthrus × Shiki-Ouji
Dominion × Sui-Ki
Yamata-no-Orochi × Jatayu
Virtue × Jinn
Nozuchi × Horus
Power × Seth
Ara Mitama × Suparna
Yaksini × Magatsu-Izanagi
Obariyon × Attis
Obariyon × Ongyo-Ki
Archangel × Sandalphon
Rangda × Throne
Triglav × Tam Lin
Dominion × White Rider
Gorgon × Chernobog
Setanta × Jinn
Virtue × Nebiros
Gdon × Thor
Sati × Thor
Power × Surt
Narcissus × Atavaka
Phoenix × Kohryu
Principality × Baal Zebul
Girimehkala × Throne
Kurama Tengu × Throne
Hitokoto-Nushi × Shiki-Ouji
Yatagarasu × Sui-Ki
Dis × Uriel
Flauros × Jatayu
Mothman × Loki
Pyro Jack × Barong
Ose × Hell Biker
Unicorn × Horus
Take-Minakata × Alilat
Queen Mab × Michael
Andras × Suparna
Phoenix × Baal Zebul
Principality × Mada
Principality × Mahakala
Rangda × Pabilsag
Hokuto Seikun × Tam Lin
Kushinada-Hime × Kin-Ki
Pyro Jack × Melchizedek
Hua Po × Vishnu
Matador × Sraosha
Shiisaa × Suparna
Ame-no-Uzume × Futsunushi
Eligor × Asura
Valkyrie × Zaou-Gongen
Baphomet × Skadi
Narasimha × Cerberus
Gabriel × Kumbhanda
Alraune × Uriel
Hitokoto-Nushi × Uriel
Mothman × Melchizedek
Gdon × Seth
Power × Alice
Ares × Kaguya
Hua Po × Odin
Hua Po × Sraosha
Gurr × Isis
Titan × Zaou-Gongen
Hanuman × Siegfried
Rakshasa × Zaou-Gongen
Kusi Mitama × Zaou-Gongen
Oni × Zaou-Gongen
Siegfried × Zaou-Gongen
```

### Ganesha — Lv. 50, Star — 137 normal recipes

```text
Hanuman × Clotho
Leanan Sidhe × Clotho
Genbu × Cu Chulainn
Taotie × Pabilsag
Mithra × Abaddon
Ose × Abaddon
Ganga × Sui-Ki
Kusi Mitama × Ananta
Incubus × White Rider
Nozuchi × Hariti
Titan × Norn
Sylph × Yoshitsune
Pixie × Sandalphon
Okuninushi × Cu Chulainn
Dis × Girimehkala
Fortuna × Skadi
Queen Mab × Mara
Oberon × Yoshitsune
Yomotsu-Shikome × Shiva
Clotho × Gabriel
Leanan Sidhe × Cu Chulainn
Leanan Sidhe × Mot
Alraune × Rangda
Fortuna × Raphael
Taotie × Raphael
Undine × Abaddon
Oni × Ananta
Matador × Cybele
Rakshasa × Atropos
Obariyon × Yoshitsune
Saki Mitama × Baal Zebul
Lilim × Mahakala
Alraune × Kikuri-Hime
Samael × Lilith
Samael × Raphael
Taotie × Suzaku
Setanta × Abaddon
Pyro Jack × Sui-Ki
Nozuchi × Jinn
Andras × Surt
Ippon-Datara × Michael
Forneus × Metatron
Succubus × Mot
Queen Mab × Atropos
High Pixie × Seth
Legion × Masakado
Andras × Tzitzimitl
Yaksini × Norn
Ghoul × Beelzebub
Thoth × Cu Chulainn
Taotie × Shiki-Ouji
Undine × Ananta
Undine × White Rider
Titania × Atropos
King Frost × Masakado
Vetala × Alice
Xiezhai × Yoshitsune
Sylph × Shiva
Cu Chulainn × Decarabia
Gorgon × Ananta
Mothman × Anubis
Matador × Belial
Nigi Mitama × Masakado
Oberon × Shiva
Orobas × Sandalphon
Cu Chulainn × Seiryu
Hanuman × Lachesis
Leanan Sidhe × Lachesis
Black Frost × Abaddon
Yamata-no-Orochi × Hariti
Mithra × Mara
Ose × Mara
Kusi Mitama × Atropos
Lamia × Trumpeter
Hua Po × Seth
Ippon-Datara × Satan
Jack Frost × Baal Zebul
Obariyon × Shiva
Clotho × Kali
Parvati × Sui-Ki
Queen Mab × Masakado
Sarasvati × Baal Zebul
Rangda × Girimehkala
Gabriel × Lachesis
Genbu × Abaddon
Pazuzu × White Rider
Fortuna × Mother Harlot
Undine × Mara
Oni × Atropos
Matador × Ishtar
Rakshasa × Norn
Mokoi × Beelzebub
Saki Mitama × Sandalphon
Girimehkala × Kikuri-Hime
Clotho × Skadi
Okuninushi × Abaddon
Dis × Sui-Ki
Yamata-no-Orochi × Jinn
Setanta × Mara
Nozuchi × Surt
Legion × Yoshitsune
Xiezhai × Shiva
Forneus × Ardha
Cu Chulainn × Pabilsag
Clotho × Raphael
Leanan Sidhe × Abaddon
Samael × Belphegor
Taotie × Byakko
Ganga × Seth
Nozuchi × Tzitzimitl
Queen Mab × Alice
Queen Mab × Norn
King Frost × Yoshitsune
Vetala × Mahakala
Fortuna × Siegfried
Undine × Atropos
Lamia × Michael
Titania × Norn
Nigi Mitama × Yoshitsune
Andras × Mada
Cu Chulainn × Raphael
Mot × Lilith
Mot × Raphael
Fortuna × Cybele
Taotie × Cybele
Taotie × Loki
Gorgon × Atropos
Neko Shogun × Kartikeya
Kaiwan × Saturnus
High Pixie × Baal Zebul
Andras × Scathach
Forneus × Lucifer
Fuu-Ki × Garuda
Neko Shogun × Saturnus
Fuu-Ki × Kartikeya
Kaiwan × Helel
Garuda × Kartikeya
```

### Pabilsag — Lv. 51, Emperor — 163 normal recipes

```text
Kushinada-Hime × Cu Chulainn
Succubus × Cu Chulainn
Leanan Sidhe × Kikuri-Hime
Dis × Quetzalcoatl
Parvati × Raphael
Yamata-no-Orochi × Shiki-Ouji
Neko Shogun × Ananta
Pyro Jack × Kingu
Pyro Jack × White Rider
Unicorn × Belphegor
Incubus × Mara
Hua Po × Lakshmi
Rakshasa × Kartikeya
Jack Frost × Kaguya
Obariyon × Baal Zebul
Lilim × Shiva
Ukobach × Helel
Kushinada-Hime × Rangda
Fuu-Ki × Girimehkala
Fuu-Ki × Kikuri-Hime
Alraune × Ganesha
Yamata-no-Orochi × Garuda
Neko Shogun × Hariti
Nozuchi × Loki
Vetala × Norn
Yomotsu-Shikome × Sandalphon
Hanuman × Ganesha
Leanan Sidhe × Kali
Pazuzu × Abaddon
Raja Naga × Abaddon
Fortuna × Garuda
Pale Rider × Uriel
Undine × Hariti
Kusi Mitama × Cybele
Kaiwan × Belial
Kaiwan × Seth
Sarasvati × Saturnus
Mokoi × Mada
Sandman × Helel
Mot × Rangda
Fuu-Ki × Kali
Dominion × Kumbhanda
Taotie × Kingu
Neko Shogun × Belphegor
Sati × Jinn
Sati × Mara
Ganga × Cybele
Incubus × Atropos
Take-Minakata × Melchizedek
Narcissus × Masakado
Matador × Surt
Narcissus × Surt
High Pixie × Ishtar
Ame-no-Uzume × Yoshitsune
Decarabia × Girimehkala
Clotho × Ganesha
Succubus × Ganesha
Fuu-Ki × Lachesis
Parvati × Garuda
Pazuzu × Garuda
Oni × Cybele
Nozuchi × Kartikeya
Kaiwan × Tzitzimitl
Rakshasa × Ishtar
Gurr × Sraosha
Vetala × Saturnus
Vetala × Yoshitsune
Jack Frost × Mahakala
Succubus × Lachesis
Hanuman × Raphael
Black Frost × Sui-Ki
Pazuzu × Ananta
Virtue × Chernobog
Neko Shogun × Siegfried
Incubus × Kartikeya
Kusi Mitama × Kartikeya
Power × Seiten Taisei
Queen Mab × Tzitzimitl
Andras × Saturnus
Vetala × Kohryu
Valkyrie × Helel
Baphomet × Throne
Succubus × Cerberus
Fuu-Ki × Lilith
Fortuna × Belphegor
Taotie × Belphegor
Undine × Siegfried
Ganga × Kartikeya
Kaiwan × Norn
Principality × Magatsu-Izanagi
Ame-no-Uzume × Mada
Anzu × Beelzebub
Cu Chulainn × Quetzalcoatl
Clotho × Lilith
Alraune × Shiki-Ouji
Dis × Kingu
Dis × White Rider
Pazuzu × Daisoujou
Flauros × Belphegor
Neko Shogun × Atropos
Pyro Jack × Lakshmi
Oni × Kartikeya
Unicorn × Belial
Incubus × Masakado
Hua Po × Alice
High Pixie × Saturnus
Obariyon × Sandalphon
Lilim × Helel
Girimehkala × Ganesha
Kikuri-Hime × Ganesha
Rangda × Quetzalcoatl
Hokuto Seikun × Lilith
Alraune × Garuda
Loa × Uriel
Samael × Jinn
Yamata-no-Orochi × Loki
Incubus × Hachiman
Rakshasa × Saturnus
Legion × Baal Zebul
Ame-no-Uzume × Shiva
Saki Mitama × Helel
Cu Chulainn × Lilith
Kushinada-Hime × Abaddon
Succubus × Abaddon
Hanuman × Garuda
Raja Naga × Jinn
Pazuzu × Mara
Raja Naga × Mara
Ose × Seth
Kusi Mitama × Ishtar
Hua Po × Kaguya
Narcissus × Yoshitsune
Vetala × Shiva
Ganesha × Kali
Fuu-Ki × Sui-Ki
Dominion × Chernobog
Taotie × Lakshmi
Pale Rider × Melchizedek
Neko Shogun × Belial
Neko Shogun × Seth
Sati × Masakado
Sati × Surt
Ganga × Ishtar
Incubus × Norn
Ganesha × Lachesis
Kikuri-Hime × Raphael
Clotho × Garuda
Succubus × Garuda
Fuu-Ki × Ananta
Leanan Sidhe × Hariti
Parvati × Cybele
Yamata-no-Orochi × Kartikeya
Virtue × Seiten Taisei
Oni × Ishtar
Take-Minakata × Sraosha
Kaiwan × Baal Zebul
Titan × Helel
Okuninushi × Barong
Setanta × Odin
Thoth × Barong
Okuninushi × Odin
Thoth × Odin
Barong × Odin
```

### Lachesis — Lv. 51, Fortune — 5 normal recipes

```text
Fortuna × Atropos
Clotho × Ananta
Fortuna × Norn
Clotho × Atropos
Ananta × Atropos
```

### Quetzalcoatl — Lv. 51, Aeon — 6 normal recipes

```text
Kushinada-Hime × Kingu
Raja Naga × Lakshmi
Sati × Kaguya
Kushinada-Hime × Lakshmi
Raja Naga × Kaguya
Kingu × Lakshmi
```

### Cerberus — Lv. 52, Hierophant — 183 normal recipes

```text
Fuu-Ki × Seiryu
Hanuman × Kurama Tengu
Genbu × Ganesha
Pazuzu × Raphael
Pazuzu × Tam Lin
Mithra × Hariti
Oni × Mother Harlot
Makami × Siegfried
Queen Mab × Thor
Nigi Mitama × Kartikeya
Legion × Yurlungur
Vetala × Ishtar
Sarasvati × Vishnu
Sylph × Scathach
Valkyrie × Attis
Valkyrie × Ongyo-Ki
Succubus × Narasimha
Triglav × Kikuri-Hime
Hanuman × Yatsufusa
Hitokoto-Nushi × Kali
Parvati × Kin-Ki
Parvati × Suzaku
Ganga × Byakko
Kusi Mitama × Nebiros
High Pixie × Yurlungur
Xiezhai × Saturnus
Eligor × Scathach
Saki Mitama × Futsunushi
Cu Sith × Beelzebub
Apsaras × Helel
Kushinada-Hime × Girimehkala
Alraune × Quetzalcoatl
Black Frost × Suzaku
Yamata-no-Orochi × Kingu
Gdon × Belphegor
Incubus × Cybele
Nozuchi × Lakshmi
Ares × Kartikeya
Narcissus × Seth
Decarabia × Seiryu
Triglav × Ganesha
Genbu × Raphael
Yatagarasu × Lilith
Ose × Byakko
Oni × Nebiros
Queen Mab × Belial
Hua Po × Seiten Taisei
Kaiwan × Yurlungur
Rakshasa × Alilat
Nigi Mitama × Tzitzimitl
Ara Mitama × Saturnus
Jack Frost × Magatsu-Izanagi
Titan × Isis
Nata Taishi × Helel
Baphomet × Rangda
Gabriel × Kali
Hanuman × Skadi
Dis × Kumbhanda
Raja Naga × Sui-Ki
Undine × Belphegor
Neko Shogun × Byakko
Pyro Jack × Chernobog
Ganga × Thor
Kusi Mitama × Hell Biker
Queen Mab × Yurlungur
Nigi Mitama × Ishtar
Rakshasa × Vasuki
High Pixie × Atavaka
Legion × Vishnu
Andras × Kaguya
Seiryu × Kikuri-Hime
Leanan Sidhe × Lilith
Undine × Byakko
Mithra × Cybele
Mithra × Loki
Ares × Tzitzimitl
High Pixie × Vishnu
Ame-no-Uzume × Baal Zebul
Xiezhai × Scathach
Triglav × Raphael
Leanan Sidhe × Kin-Ki
Leanan Sidhe × Suzaku
Genbu × Shiki-Ouji
Pale Rider × Jinn
Mothman × Siegfried
Oni × Hell Biker
Incubus × Horus
Take-Minakata × Surt
Ares × Ishtar
Kaiwan × Atavaka
Rakshasa × Arahabaki
Vetala × Suparna
Titan × Attis
Titan × Ongyo-Ki
Lilim × Asura
Forneus × Zaou-Gongen
Seiryu × Ganesha
Succubus × Raphael
Succubus × Tam Lin
Fuu-Ki × Kin-Ki
Fuu-Ki × Suzaku
Hanuman × Niddhoggr
Genbu × Garuda
Gorgon × Siegfried
Neko Shogun × Thor
Queen Mab × Atavaka
Kaiwan × Vishnu
Ara Mitama × Scathach
Sarasvati × Futsunushi
Kurama Tengu × Kali
Hanuman × Taowu
Pazuzu × Jatayu
Undine × Thor
Mithra × Kartikeya
Ganga × Yurlungur
Kusi Mitama × Alilat
Queen Mab × Vishnu
Nigi Mitama × Saturnus
Gurr × Mada
Sylph × Helel
Yatsufusa × Kali
Girimehkala × Quetzalcoatl
Alraune × Kingu
Genbu × Hariti
Parvati × Byakko
Yamata-no-Orochi × Lakshmi
Gdon × Belial
Sati × Seth
Incubus × Ishtar
Kusi Mitama × Vasuki
Eligor × Helel
Senri × Zaou-Gongen
Narasimha × Lilith
Seiryu × Raphael
Decarabia × Suzaku
Triglav × Garuda
Black Frost × Byakko
Pyro Jack × Seiten Taisei
Ose × Yurlungur
Oni × Alilat
Ares × Saturnus
Kushinada-Hime × Sui-Ki
Yatagarasu × Belphegor
Dis × Chernobog
Pazuzu × Cybele
Undine × Belial
Neko Shogun × Yurlungur
Mithra × Tzitzimitl
Oni × Vasuki
Ganga × Atavaka
Kusi Mitama × Arahabaki
Nozuchi × Kaguya
Narcissus × Baal Zebul
Phoenix × Beelzebub
Kali × Skadi
Kikuri-Hime × Kin-Ki
Kikuri-Hime × Suzaku
Rangda × Kumbhanda
Triglav × Hariti
Hanuman × Mother Harlot
Loa × Jinn
Orthrus × Siegfried
Parvati × Thor
Undine × Yurlungur
Mithra × Ishtar
Ganga × Vishnu
Hua Po × Magatsu-Izanagi
Rakshasa × Isis
Nigi Mitama × Scathach
High Pixie × Futsunushi
Ame-no-Uzume × Sandalphon
Seiryu × Shiki-Ouji
Leanan Sidhe × Belphegor
Pale Rider × Surt
Oni × Arahabaki
Xiezhai × Helel
Hokuto Seikun × Daisoujou
Unicorn × Kohryu
Flauros × Hachiman
Flauros × Kohryu
Hokuto Seikun × Hachiman
Daisoujou × Hachiman
Daisoujou × Kohryu
```

### Raphael — Lv. 53, Lovers — 220 normal recipes

```text
Dominion × Cu Chulainn
Fortuna × Throne
Taotie × Throne
Virtue × Lachesis
Virtue × Quetzalcoatl
Hua Po × Anubis
Principality × Atropos
Principality × Lakshmi
Ame-no-Uzume × Melchizedek
Oberon × Michael
Oberon × Norn
Ghoul × Saturnus
Ghoul × Yoshitsune
Orobas × Satan
Angel × Shiva
Alraune × Clotho
Okuninushi × Clotho
Setanta × Lachesis
Yamata-no-Orochi × Lachesis
Nozuchi × Ananta
Power × Ananta
Power × Kingu
Andras × Atropos
Archangel × Kaguya
Pixie × Metatron
Raja Naga × Throne
Samael × Ganesha
Fortuna × Pabilsag
Gdon × Kumbhanda
Power × Anubis
Matador × Mara
Principality × Trumpeter
Archangel × Yoshitsune
Yatagarasu × Baphomet
Loa × Narasimha
Pale Rider × Tam Lin
King Frost × Atropos
Archangel × Satan
Cu Sith × Magatsu-Izanagi
Angel × Metatron
Virtue × Abaddon
Take-Minakata × Jatayu
Gurr × Horus
Phoenix × Seiten Taisei
Principality × Masakado
Jack Frost × Michael
Jack Frost × Norn
Oberon × Satan
Clotho × Thoth
Fuu-Ki × Mot
Dominion × Lachesis
Dominion × Quetzalcoatl
Sati × Uriel
Power × Mara
King Frost × Trumpeter
Mokoi × Saturnus
Mokoi × Yoshitsune
Ghoul × Shiva
Dis × Lachesis
Pyro Jack × Ananta
Neko Shogun × White Rider
Hua Po × Atropos
Narcissus × Melchizedek
Clotho × Rangda
Samael × Abaddon
Virtue × Ananta
Virtue × Kingu
Pyro Jack × Anubis
Matador × Kartikeya
Principality × Michael
Principality × Norn
Archangel × Shiva
Orobas × Metatron
Cu Chulainn × Mot
Clotho × Girimehkala
Alraune × Lachesis
Okuninushi × Lachesis
Fortuna × Sui-Ki
Setanta × Ananta
Yamata-no-Orochi × Ananta
Virtue × Anubis
Nozuchi × Atropos
Power × Atropos
Power × Lakshmi
Hua Po × Trumpeter
Andras × Norn
Ame-no-Uzume × Sraosha
Jack Frost × Satan
Pixie × Ardha
Clotho × Throne
Kushinada-Hime × Throne
Loa × Tam Lin
Dominion × Abaddon
Samael × Garuda
Fortuna × Uriel
Taotie × Uriel
Taotie × White Rider
Setanta × Anubis
Gdon × Chernobog
Matador × Masakado
Principality × Kaguya
Baphomet × Narasimha
Power × Trumpeter
King Frost × Michael
King Frost × Norn
Principality × Yoshitsune
Mokoi × Shiva
Archangel × Metatron
Angel × Ardha
Cu Chulainn × Throne
Clotho × Pabilsag
Yatagarasu × Kumbhanda
Raja Naga × Uriel
Pale Rider × Jatayu
Virtue × Mara
Take-Minakata × Horus
Principality × Satan
Oberon × Metatron
Pixie × Lucifer
Mot × Ganesha
Thoth × Lachesis
Dominion × Ananta
Dominion × Kingu
Power × Masakado
Kaiwan × Alice
Ghoul × Helel
Dis × Ananta
Dominion × Anubis
Fortuna × Jinn
Pyro Jack × Atropos
Sati × Melchizedek
Hua Po × Michael
Hua Po × Norn
Gurr × Suparna
Phoenix × Magatsu-Izanagi
Angel × Lucifer
Rangda × Lachesis
Dis × Anubis
Samael × Mara
Virtue × Atropos
Virtue × Lakshmi
Narcissus × Sraosha
King Frost × Satan
Orobas × Ardha
Girimehkala × Lachesis
Alraune × Ananta
Okuninushi × Ananta
Setanta × Atropos
Yamata-no-Orochi × Atropos
Pyro Jack × Trumpeter
Gdon × Seiten Taisei
Power × Michael
Nozuchi × Norn
Power × Norn
Matador × Saturnus
Matador × Yoshitsune
Principality × Shiva
Jack Frost × Metatron
Throne × Lachesis
Throne × Quetzalcoatl
Baphomet × Tam Lin
Okuninushi × Anubis
Dominion × Mara
Fortuna × Barong
Virtue × Trumpeter
Mot × Abaddon
Clotho × Sui-Ki
Fuu-Ki × White Rider
Loa × Jatayu
Fortuna × Melchizedek
Taotie × Melchizedek
Setanta × Trumpeter
Power × Kaguya
Hua Po × Satan
Mokoi × Helel
Archangel × Ardha
Orobas × Lucifer
Lachesis × Pabilsag
Narasimha × Kumbhanda
Clotho × Uriel
Kushinada-Hime × Uriel
Yatagarasu × Chernobog
Pale Rider × Horus
Virtue × Masakado
Power × Yoshitsune
Kaiwan × Mahakala
Principality × Metatron
Oberon × Ardha
Mot × Garuda
Thoth × Ananta
Dominion × Atropos
Dominion × Lakshmi
Raja Naga × Melchizedek
Samael × Kartikeya
Fortuna × Seth
Power × Satan
Throne × Abaddon
Cu Chulainn × Uriel
Cu Chulainn × White Rider
Thoth × Anubis
Dis × Atropos
Fortuna × Surt
Undine × Ishtar
Neko Shogun × Alice
Pyro Jack × Michael
Pyro Jack × Norn
Take-Minakata × Suparna
Matador × Shiva
Archangel × Lucifer
Rangda × Ananta
Dominion × Trumpeter
Samael × Masakado
Virtue × Michael
Virtue × Norn
Sati × Sraosha
King Frost × Metatron
Oberon × Lucifer
Leanan Sidhe × Cybele
Leanan Sidhe × Ishtar
Cybele × Ishtar
```

### Skadi — Lv. 52, Empress — 244 normal recipes

```text
Leanan Sidhe × Decarabia
Hitokoto-Nushi × Rangda
Black Frost × Ganesha
Parvati × Pabilsag
Neko Shogun × Shiki-Ouji
Neko Shogun × Taowu
Ose × Garuda
Nozuchi × Belphegor
Lamia × Jinn
Hua Po × Nebiros
Kaiwan × Loki
Nigi Mitama × Lakshmi
King Frost × Hell Biker
Legion × Kartikeya
Andras × Belial
Obariyon × Saturnus
Oberon × Kohryu
Cu Sith × Mahakala
Izanagi × Helel
Fuu-Ki × Decarabia
Hanuman × Baphomet
Alraune × Kurama Tengu
Hitokoto-Nushi × Girimehkala
Okuninushi × Kikuri-Hime
Orthrus × Ganesha
Samael × Tam Lin
Yamata-no-Orochi × Niddhoggr
Undine × Shiki-Ouji
Gdon × White Rider
Mithra × Kingu
Queen Mab × Loki
Yomotsu-Ikusa × Kartikeya
Yomotsu-Ikusa × Trumpeter
Shiisaa × Seth
Ippon-Datara × Norn
Jack Frost × Arahabaki
Anzu × Odin
Berith × Odin
Hokuto Seikun × Thoth
Fuu-Ki × Baphomet
Okuninushi × Yatsufusa
Loa × Ganesha
Loa × Kali
Orthrus × Pabilsag
Fortuna × Niddhoggr
Setanta × Taowu
Mothman × Sui-Ki
Kusi Mitama × Chernobog
Nozuchi × Nebiros
Take-Minakata × Siegfried
Kaiwan × Hell Biker
Andras × Hachiman
Xiezhai × Kaguya
Berith × Saturnus
Orobas × Ongyo-Ki
Forneus × Sandalphon
Kushinada-Hime × Seiryu
Genbu × Quetzalcoatl
Black Frost × Raphael
Raja Naga × Suzaku
Pale Rider × Garuda
Mothman × Ananta
Lamia × Atropos
Rakshasa × Seiten Taisei
Ame-no-Uzume × Vishnu
Sarasvati × Odin
Berith × Satan
Titan × Magatsu-Izanagi
Mokoi × Suparna
Oberon × Scathach
Omoikane × Sandalphon
Clotho × Kurama Tengu
Succubus × Girimehkala
Fuu-Ki × Yatsufusa
Hitokoto-Nushi × Lachesis
Oni × Chernobog
Makami × Barong
Matador × Horus
Kaiwan × Seiten Taisei
King Frost × Hachiman
King Frost × Tzitzimitl
Legion × Ishtar
Phoenix × Alice
Anzu × Baal Zebul
Mot × Narasimha
Hokuto Seikun × Girimehkala
Thoth × Kikuri-Hime
Alraune × Cerberus
Okuninushi × Cerberus
Flauros × Sui-Ki
Setanta × Hariti
Sati × Byakko
Narcissus × Yurlungur
King Frost × Vasuki
Andras × Arahabaki
Thoth × Yatsufusa
Alraune × Lilith
Dis × Niddhoggr
Pazuzu × Sui-Ki
Setanta × Daisoujou
Yamata-no-Orochi × Daisoujou
Neko Shogun × Chernobog
Ganga × Barong
Unicorn × Barong
Makami × Kartikeya
Take-Minakata × Kartikeya
Makami × Trumpeter
Lamia × Seth
Yomotsu-Ikusa × Michael
Ippon-Datara × Baal Zebul
Oberon × Attis
Lilim × Sandalphon
Yomotsu-Shikome × Helel
Rangda × Kurama Tengu
Black Frost × Garuda
Yamata-no-Orochi × Belphegor
Mothman × Jinn
Pyro Jack × Nebiros
Ose × Cybele
Nozuchi × Belial
Lamia × Surt
Kaiwan × Vasuki
Shiisaa × Odin
Gurr × Saturnus
Ippon-Datara × Mada
Ghoul × Asura
Girimehkala × Kurama Tengu
Decarabia × Ganesha
Hokuto Seikun × Pabilsag
Alraune × Niddhoggr
Orthrus × Garuda
Neko Shogun × Loki
Mithra × Lakshmi
Incubus × Seth
Kusi Mitama × Seiten Taisei
High Pixie × Odin
Yomotsu-Ikusa × Odin
Legion × Saturnus
Andras × Kohryu
Vetala × Baal Zebul
Baphomet × Ganesha
Baphomet × Kali
Thoth × Cerberus
Hanuman × Kumbhanda
Okuninushi × Taowu
Loa × Garuda
Samael × Jatayu
Yamata-no-Orochi × Nebiros
Pale Rider × Siegfried
Undine × Loki
Unicorn × Seth
Nozuchi × Hachiman
Narcissus × Vishnu
Nigi Mitama × Kaguya
Yomotsu-Ikusa × Saturnus
Seiryu × Quetzalcoatl
Kushinada-Hime × Suzaku
Fuu-Ki × Kumbhanda
Leanan Sidhe × Shiki-Ouji
Hitokoto-Nushi × Sui-Ki
Genbu × Kingu
Yatagarasu × White Rider
Orthrus × Anubis
Fortuna × Nebiros
Mothman × Atropos
Neko Shogun × Hell Biker
Ose × Kartikeya
Oni × Seiten Taisei
Lamia × Norn
Hua Po × Arahabaki
King Frost × Kohryu
Yomotsu-Ikusa × Satan
Shiisaa × Baal Zebul
Phoenix × Mahakala
Jack Frost × Ongyo-Ki
Berith × Metatron
Yatsufusa × Ganesha
Kikuri-Hime × Pabilsag
Kurama Tengu × Lachesis
Decarabia × Raphael
Mot × Tam Lin
Clotho × Niddhoggr
Fuu-Ki × Shiki-Ouji
Fuu-Ki × Taowu
Hitokoto-Nushi × Ananta
Raja Naga × Byakko
Makami × Michael
Anzu × Sandalphon
Yatsufusa × Pabilsag
Girimehkala × Cerberus
Okuninushi × Hariti
Setanta × Hell Biker
Neko Shogun × Seiten Taisei
Sati × Yurlungur
Nozuchi × Arahabaki
Rakshasa × Magatsu-Izanagi
Mokoi × Asura
Obariyon × Helel
Girimehkala × Lilith
Thoth × Taowu
Succubus × Sui-Ki
Alraune × Daisoujou
Okuninushi × Daisoujou
Flauros × Barong
Pale Rider × Kartikeya
Mothman × Seth
Makami × Odin
Kaiwan × Magatsu-Izanagi
Matador × Suparna
King Frost × Scathach
Andras × Beelzebub
Ippon-Datara × Sandalphon
Rangda × Niddhoggr
Hokuto Seikun × Sui-Ki
Alraune × Belphegor
Dis × Nebiros
Black Frost × Cybele
Parvati × Barong
Yamata-no-Orochi × Belial
Mothman × Surt
Ose × Ishtar
Makami × Saturnus
Take-Minakata × Saturnus
Andras × Ongyo-Ki
Berith × Helel
Pabilsag × Cerberus
Girimehkala × Niddhoggr
Decarabia × Garuda
Hitokoto-Nushi × Jinn
Loa × Siegfried
Neko Shogun × Vasuki
Gdon × Alice
Ganga × Odin
Unicorn × Odin
Nozuchi × Kohryu
Makami × Satan
Lamia × Baal Zebul
Vetala × Sandalphon
Gabriel × Mother Harlot
Gorgon × Alilat
Titania × Isis
Gorgon × Isis
Gabriel × Alilat
Mother Harlot × Alilat
```

### Lilith — Lv. 53, Devil — 214 normal recipes

```text
Loa × Kikuri-Hime
Yatagarasu × Kikuri-Hime
Samael × Cerberus
Gorgon × Suzaku
Makami × Jatayu
Titania × Byakko
Nigi Mitama × Atropos
King Frost × Melchizedek
Xiezhai × Norn
Saki Mitama × Magatsu-Izanagi
Saki Mitama × Suparna
Leanan Sidhe × Narasimha
Yatagarasu × Yatsufusa
Dominion × Pabilsag
Fortuna × Kin-Ki
Fortuna × Suzaku
Mithra × Ananta
Legion × Horus
Cu Sith × Scathach
Okuninushi × Throne
Parvati × Tam Lin
Fortuna × Kumbhanda
Gdon × Hariti
Ganga × Jatayu
Ares × Atropos
High Pixie × Horus
High Pixie × Seiten Taisei
Yomotsu-Ikusa × Horus
Shiisaa × Surt
Gurr × Tzitzimitl
Phoenix × Tzitzimitl
Ara Mitama × Norn
Mokoi × Kohryu
Obariyon × Suparna
Sylph × Isis
Hokuto Seikun × Mot
Clotho × Baphomet
Kushinada-Hime × Baphomet
Clotho × Seiryu
Gabriel × Seiryu
Genbu × Lachesis
Loa × Lachesis
Loa × Quetzalcoatl
Dis × Cerberus
Black Frost × Tam Lin
Mithra × Mother Harlot
Ganga × Chernobog
Unicorn × Jinn
Phoenix × Ishtar
Phoenix × Vasuki
Yaksini × Vishnu
Hokuto Seikun × Rangda
Genbu × Skadi
Orthrus × Tam Lin
Parvati × Kumbhanda
Raja Naga × Kumbhanda
Pale Rider × Ananta
Pale Rider × Kingu
Setanta × Uriel
Pyro Jack × Daisoujou
Ose × Jatayu
Take-Minakata × Atropos
Power × Barong
Take-Minakata × Lakshmi
Narcissus × Seiten Taisei
Gurr × Norn
Jack Frost × Kohryu
Berith × Suparna
Cu Sith × Attis
Decarabia × Narasimha
Yatagarasu × Raphael
Pale Rider × Hariti
Sati × Chernobog
Queen Mab × Horus
Nigi Mitama × Alilat
Shiisaa × Alice
Principality × Odin
Anzu × Mada
Anzu × Mahakala
Yomotsu-Shikome × Asura
Thoth × Throne
Triglav × Lachesis
Flauros × White Rider
Undine × Jatayu
Matador × Hachiman
Gurr × Kaguya
Sarasvati × Magatsu-Izanagi
Sarasvati × Suparna
Baphomet × Kikuri-Hime
Narasimha × Kikuri-Hime
Leanan Sidhe × Tam Lin
Gdon × Cybele
Gdon × Loki
Makami × Horus
Titania × Yurlungur
Hua Po × Hachiman
Nigi Mitama × Norn
Ame-no-Uzume × Magatsu-Izanagi
Xiezhai × Isis
Narasimha × Yatsufusa
Yatagarasu × Shiki-Ouji
Yatagarasu × Taowu
Samael × Daisoujou
Gorgon × Byakko
Mithra × Atropos
King Frost × Sraosha
Fortuna × Byakko
Fortuna × Chernobog
Gdon × Hell Biker
Ganga × Horus
Ganga × Seiten Taisei
Take-Minakata × Tzitzimitl
Ares × Norn
Saki Mitama × Asura
Baphomet × Lachesis
Baphomet × Quetzalcoatl
Seiryu × Lachesis
Mot × Cerberus
Clotho × Kin-Ki
Clotho × Suzaku
Gabriel × Suzaku
Genbu × Ananta
Loa × Ananta
Loa × Kingu
Parvati × Jatayu
Flauros × Jinn
Virtue × Barong
Unicorn × Surt
Legion × Suparna
Rangda × Cerberus
Seiryu × Skadi
Decarabia × Tam Lin
Clotho × Kumbhanda
Kushinada-Hime × Kumbhanda
Okuninushi × Uriel
Loa × Hariti
Yatagarasu × Hariti
Dis × Daisoujou
Black Frost × Jatayu
Parvati × Chernobog
Raja Naga × Chernobog
Pale Rider × Atropos
Pale Rider × Lakshmi
Ose × Horus
Sati × Seiten Taisei
Take-Minakata × Norn
Titania × Vishnu
High Pixie × Magatsu-Izanagi
High Pixie × Suparna
Yomotsu-Ikusa × Suparna
Shiisaa × Mada
Shiisaa × Mahakala
Gurr × Scathach
Phoenix × Scathach
Obariyon × Asura
Throne × Pabilsag
Narasimha × Raphael
Genbu × Mother Harlot
Orthrus × Jatayu
Fortuna × Thor
Setanta × Melchizedek
Matador × Kohryu
Kikuri-Hime × Tam Lin
Triglav × Ananta
Undine × Horus
Mithra × Alilat
Gdon × Tzitzimitl
Unicorn × Alice
Take-Minakata × Kaguya
Power × Odin
Hua Po × Kohryu
Narcissus × Magatsu-Izanagi
Berith × Asura
Yatsufusa × Tam Lin
Pyro Jack × Hachiman
Gdon × Ishtar
Gdon × Vasuki
Queen Mab × Suparna
Nigi Mitama × Isis
Phoenix × Attis
Kikuri-Hime × Kumbhanda
Narasimha × Shiki-Ouji
Narasimha × Taowu
Hokuto Seikun × White Rider
Thoth × Uriel
Leanan Sidhe × Jatayu
Dominion × Barong
Fortuna × Seiten Taisei
Gorgon × Yurlungur
Mithra × Norn
Sarasvati × Asura
Yatagarasu × Cybele
Yatagarasu × Loki
Fortuna × Yurlungur
Pale Rider × Tzitzimitl
Makami × Suparna
Lachesis × Kin-Ki
Lachesis × Suzaku
Baphomet × Ananta
Seiryu × Ananta
Baphomet × Kingu
Succubus × Belphegor
Genbu × Atropos
Loa × Atropos
Loa × Lakshmi
Pazuzu × Belial
Parvati × Horus
Parvati × Seiten Taisei
Raja Naga × Seiten Taisei
Flauros × Surt
Incubus × Beelzebub
Succubus × Belial
Pazuzu × Beelzebub
Belphegor × Belial
```

### Kin-Ki — Lv. 54, Chariot — 262 normal recipes

```text
Gurr × Triglav
Take-Minakata × Triglav
Pale Rider × Triglav
Loa × Triglav
Hanuman × Kushinada-Hime
Yatagarasu × Cu Chulainn
Genbu × Mot
Dis × Narasimha
Taotie × Lachesis
Gdon × Abaddon
Kusi Mitama × Kingu
Take-Minakata × Anubis
Hua Po × Jatayu
Matador × Byakko
Ara Mitama × Seiten Taisei
Fuu-Ki × Gabriel
Fuu-Ki × Kushinada-Hime
Yatagarasu × Rangda
Raja Naga × Ganesha
Raja Naga × Kali
Pale Rider × Lilith
Setanta × Tam Lin
Ares × Chernobog
Narcissus × Siegfried
Gurr × Trumpeter
Vetala × Seiten Taisei
Anzu × Michael
Mokoi × Vishnu
Lilim × Magatsu-Izanagi
Senri × Mahakala
Okuninushi × Narasimha
Samael × Skadi
Taotie × Tam Lin
Sati × Garuda
Oni × Kingu
Unicorn × Anubis
Take-Minakata × Belphegor
Rakshasa × Lakshmi
Shiisaa × Trumpeter
Gurr × Belial
Xiezhai × Alice
Titan × Kaguya
Cu Sith × Mada
Ghoul × Isis
Pixie × Asura
Mithra × White Rider
Kaiwan × Lakshmi
Phoenix × Masakado
Phoenix × Surt
Obariyon × Kohryu
Eligor × Magatsu-Izanagi
Oberon × Suparna
Sylph × Mahakala
Clotho × Cu Chulainn
Gabriel × Mot
Triglav × Baphomet
Black Frost × Cerberus
Samael × Suzaku
Fortuna × Abaddon
Neko Shogun × Kingu
Incubus × Chernobog
King Frost × Horus
Yaksini × Alice
Cu Sith × Shiva
Omoikane × Metatron
Hokuto Seikun × Decarabia
Succubus × Baphomet
Yatagarasu × Pabilsag
Gorgon × Garuda
Ose × Daisoujou
Narcissus × Kartikeya
Legion × Hachiman
Anzu × Satan
Thoth × Narasimha
Dis × Tam Lin
Pazuzu × Kumbhanda
Flauros × Shiki-Ouji
Gorgon × White Rider
Neko Shogun × Mother Harlot
Take-Minakata × Thor
Gurr × Atavaka
Gurr × Michael
Cu Chulainn × Narasimha
Mot × Seiryu
Hanuman × Quetzalcoatl
Loa × Lilith
Taotie × Ananta
Pale Rider × Anubis
Pyro Jack × Jatayu
Gdon × Jinn
Gdon × Mara
Unicorn × Loki
Kusi Mitama × Lakshmi
Titania × Kartikeya
Ares × Seiten Taisei
Hua Po × Horus
Matador × Yurlungur
Shiisaa × Michael
Ame-no-Uzume × Saturnus
Yaksini × Saturnus
Jack Frost × Suparna
Mokoi × Isis
Narasimha × Rangda
Gabriel × Ganesha
Kushinada-Hime × Ganesha
Kushinada-Hime × Kali
Fuu-Ki × Quetzalcoatl
Okuninushi × Tam Lin
Raja Naga × Garuda
Sati × Siegfried
Take-Minakata × Trumpeter
Kaiwan × Alilat
Matador × Alilat
Phoenix × Odin
Xiezhai × Mahakala
Orobas × Asura
Fuu-Ki × Skadi
Yatagarasu × Abaddon
Flauros × Anubis
Pale Rider × Belphegor
Setanta × Jatayu
Oni × Lakshmi
Take-Minakata × Belial
Nigi Mitama × Alice
Phoenix × Yoshitsune
Ara Mitama × Magatsu-Izanagi
Samael × Mother Harlot
Taotie × Jatayu
Gdon × Barong
Unicorn × Trumpeter
Incubus × Seiten Taisei
Gurr × Satan
Vetala × Magatsu-Izanagi
Yaksini × Mahakala
Senri × Helel
Cu Chulainn × Lachesis
Fortuna × Mara
Neko Shogun × Lakshmi
Matador × Vishnu
Rakshasa × Kaguya
Legion × Kohryu
Shiisaa × Satan
Omoikane × Ardha
Narasimha × Pabilsag
Decarabia × Cerberus
Mot × Skadi
Thoth × Tam Lin
Triglav × Kumbhanda
Genbu × White Rider
Black Frost × Daisoujou
Samael × Byakko
Sati × Kartikeya
Titania × Alice
Kaiwan × Kaguya
Phoenix × Mada
Anzu × Metatron
Oberon × Asura
Cu Chulainn × Tam Lin
Clotho × Abaddon
Succubus × Kumbhanda
Loa × Anubis
Pazuzu × Chernobog
Pale Rider × Thor
Take-Minakata × Atavaka
Take-Minakata × Michael
Narcissus × Saturnus
King Frost × Suparna
Baphomet × Lilith
Rangda × Tam Lin
Mot × Suzaku
Hanuman × Kingu
Dis × Jatayu
Raja Naga × Siegfried
Flauros × Loki
Taotie × Atropos
Pyro Jack × Horus
Gdon × Masakado
Gdon × Surt
Gurr × Futsunushi
Phoenix × Shiva
Omoikane × Lucifer
Ganesha × Quetzalcoatl
Kali × Quetzalcoatl
Hokuto Seikun × Shiki-Ouji
Gabriel × Garuda
Kushinada-Hime × Garuda
Fuu-Ki × Kingu
Loa × Belphegor
Gorgon × Kartikeya
Pale Rider × Trumpeter
Ose × Hachiman
Unicorn × Michael
Titania × Saturnus
Nigi Mitama × Mahakala
Gurr × Beelzebub
Ganesha × Skadi
Narasimha × Abaddon
Gabriel × White Rider
Okuninushi × Jatayu
Yatagarasu × Jinn
Yatagarasu × Mara
Pale Rider × Belial
Setanta × Horus
Neko Shogun × Alilat
Kusi Mitama × Kaguya
Ares × Magatsu-Izanagi
Hua Po × Suparna
Jack Frost × Asura
Fuu-Ki × Mother Harlot
Flauros × Trumpeter
Taotie × Horus
Mithra × Alice
Take-Minakata × Satan
Kaiwan × Isis
Matador × Isis
Gurr × Metatron
Pabilsag × Tam Lin
Cu Chulainn × Ananta
Hokuto Seikun × Anubis
Raja Naga × Kartikeya
Fortuna × Masakado
Oni × Kaguya
Titania × Mahakala
Shiisaa × Metatron
Seiryu × White Rider
Triglav × Chernobog
Yatagarasu × Barong
Loa × Thor
Pazuzu × Seiten Taisei
Samael × Yurlungur
Gdon × Odin
Unicorn × Satan
Incubus × Magatsu-Izanagi
Ame-no-Uzume × Helel
Yaksini × Helel
Anzu × Ardha
Lachesis × Abaddon
Baphomet × Anubis
Decarabia × Daisoujou
Mot × Mother Harlot
Thoth × Jatayu
Succubus × Chernobog
Clotho × Mara
Samael × Alilat
Gorgon × Alice
Pale Rider × Atavaka
Pale Rider × Michael
Neko Shogun × Kaguya
Gdon × Yoshitsune
Sati × Saturnus
Cu Chulainn × Jatayu
Kushinada-Hime × Siegfried
Hanuman × Lakshmi
Loa × Trumpeter
Dis × Horus
Taotie × Norn
Ose × Kohryu
Take-Minakata × Futsunushi
Triglav × Thor
Triglav × Atavaka
Triglav × Futsunushi
Thor × Atavaka
```

### Suzaku — Lv. 54, Temperance — 183 normal recipes

```text
Hokuto Seikun × Throne
Triglav × Pabilsag
Hitokoto-Nushi × Tam Lin
Flauros × Uriel
Yamata-no-Orochi × Mother Harlot
Mothman × Jatayu
Virtue × Jatayu
Gdon × Nebiros
Gdon × Siegfried
Kusi Mitama × Melchizedek
Lamia × Horus
Titania × Seth
Ares × Surt
Narcissus × Alilat
King Frost × Atavaka
Phoenix × Sraosha
Ara Mitama × Satan
Ippon-Datara × Suparna
Berith × Isis
Obariyon × Beelzebub
Valkyrie × Asura
Angel × Zaou-Gongen
Narasimha × Kurama Tengu
Gabriel × Quetzalcoatl
Hanuman × Tam Lin
Okuninushi × Kin-Ki
Yatagarasu × Niddhoggr
Dis × Shiki-Ouji
Unicorn × Melchizedek
Power × Horus
Shiisaa × Sraosha
Principality × Kohryu
Yaksini × Baal Zebul
Eligor × Metatron
Slime × Lucifer
Narasimha × Throne
Kushinada-Hime × Skadi
Virtue × Siegfried
Pyro Jack × Loki
Oni × Melchizedek
Kusi Mitama × Horus
Principality × Suparna
Ara Mitama × Mada
Jack Frost × Futsunushi
Nata Taishi × Ardha
Narasimha × Kali
Raja Naga × Mother Harlot
Pyro Jack × Thor
Gdon × Melchizedek
Makami × Alilat
Nozuchi × Alilat
Power × Hachiman
Titania × Vasuki
Ares × Michael
Hua Po × Atavaka
Rakshasa × Sraosha
Ame-no-Uzume × Isis
Archangel × Asura
Loa × White Rider
Yatagarasu × Uriel
Dominion × Daisoujou
Samael × Chernobog
Virtue × Thor
Oni × Horus
Gurr × Mahakala
Throne × Kali
Decarabia × Lilith
Thoth × Kin-Ki
Orthrus × Mother Harlot
Black Frost × Belphegor
Dominion × Jatayu
Gorgon × Lakshmi
Setanta × Thor
Ose × Belial
Take-Minakata × Alice
Power × Atavaka
Ares × Odin
Ares × Sraosha
Legion × Mada
Andras × Isis
Principality × Futsunushi
Nata Taishi × Lucifer
Girimehkala × Skadi
Gabriel × Taowu
Succubus × Shiki-Ouji
Hanuman × Uriel
Black Frost × Jinn
Gorgon × Hell Biker
Ose × Surt
Titania × Kaguya
Rakshasa × Suparna
Yaksini × Attis
Titan × Asura
Cu Sith × Zaou-Gongen
Throne × Cerberus
Yatsufusa × Skadi
Kurama Tengu × Tam Lin
Rangda × Kin-Ki
Mot × Kumbhanda
Gabriel × Sui-Ki
Triglav × Uriel
Alraune × Mother Harlot
Dominion × Siegfried
Pazuzu × Loki
Mothman × Horus
Virtue × Horus
Sati × Alilat
Ares × Satan
Matador × Magatsu-Izanagi
Yomotsu-Ikusa × Isis
Ara Mitama × Metatron
Archangel × Zaou-Gongen
Throne × Tam Lin
Narasimha × Niddhoggr
Gabriel × Kingu
Triglav × Anubis
Hitokoto-Nushi × Jatayu
Flauros × Melchizedek
Gorgon × Seth
Kusi Mitama × Sraosha
King Frost × Futsunushi
Legion × Beelzebub
Phoenix × Ongyo-Ki
Yaksini × Sandalphon
Eligor × Ardha
Quetzalcoatl × Skadi
Kali × Tam Lin
Throne × Kin-Ki
Rangda × Shiki-Ouji
Hokuto Seikun × Uriel
Hanuman × Jatayu
Yatagarasu × Nebiros
Yatagarasu × Siegfried
Dis × Loki
Dominion × Thor
Virtue × Hachiman
Unicorn × Sraosha
Power × Kohryu
Titania × Baal Zebul
Lamia × Suparna
Ares × Mada
Narcissus × Isis
Ippon-Datara × Asura
Kushinada-Hime × Mother Harlot
Dis × Thor
Samael × Seiten Taisei
Yamata-no-Orochi × Alilat
Pyro Jack × Atavaka
Gdon × Arahabaki
Oni × Sraosha
Power × Suparna
Pabilsag × Kin-Ki
Baphomet × White Rider
Narasimha × Uriel
Triglav × Jinn
Gorgon × Vasuki
Virtue × Atavaka
Gdon × Sraosha
Kusi Mitama × Suparna
Take-Minakata × Mahakala
Hua Po × Futsunushi
Principality × Asura
Eligor × Lucifer
Okuninushi × Thor
Yatagarasu × Melchizedek
Black Frost × Belial
Dominion × Horus
Pale Rider × Alice
Setanta × Atavaka
Makami × Isis
Nozuchi × Isis
Decarabia × Belphegor
Black Frost × Surt
Raja Naga × Alilat
Oni × Suparna
Power × Futsunushi
Seiryu × Byakko
Genbu × Yurlungur
Genbu × Vishnu
Seiryu × Yurlungur
Seiryu × Vishnu
Byakko × Yurlungur
Byakko × Vishnu
```

### Abaddon — Lv. 55, Tower — 6 normal recipes

```text
Cu Chulainn × Mara
Taotie × Yoshitsune
Cu Chulainn × Masakado
Taotie × Shiva
Cu Chulainn × Yoshitsune
Mara × Masakado
```

### Niddhoggr — Lv. 55, Hermit — 183 normal recipes

```text
Seiryu × Throne
Fuu-Ki × Raphael
Alraune × Kumbhanda
Black Frost × White Rider
Yamata-no-Orochi × Chernobog
Gorgon × Mara
Pale Rider × Mara
Neko Shogun × Cybele
Kusi Mitama × Belial
Makami × Masakado
Take-Minakata × Masakado
Power × Yurlungur
Titania × Tzitzimitl
Matador × Atavaka
Matador × Norn
High Pixie × Sraosha
Ara Mitama × Mahakala
Sarasvati × Isis
Kikuri-Hime × Throne
Mot × Lachesis
Loa × Sui-Ki
Dominion × Hariti
Parvati × Mother Harlot
Taotie × Chernobog
Setanta × Siegfried
Mithra × Melchizedek
Incubus × Yurlungur
Power × Tzitzimitl
Ares × Alice
Nigi Mitama × Sraosha
Rakshasa × Odin
Yomotsu-Ikusa × Yoshitsune
Andras × Magatsu-Izanagi
Gurr × Baal Zebul
Yaksini × Scathach
Xiezhai × Beelzebub
Sylph × Asura
Cu Chulainn × Skadi
Succubus × Suzaku
Genbu × Uriel
Oni × Belial
Principality × Scathach
Yaksini × Shiva
Gabriel × Abaddon
Leanan Sidhe × Garuda
Pazuzu × Byakko
Mithra × Belial
Mithra × Horus
Ganga × Alilat
Legion × Mahakala
Kikuri-Hime × Skadi
Seiryu × Lilith
Seiryu × Tam Lin
Mot × Kin-Ki
Dominion × Byakko
Pazuzu × Siegfried
Samael × Loki
Undine × Kartikeya
Gdon × Yurlungur
Power × Vishnu
Queen Mab × Saturnus
Nigi Mitama × Suparna
Gurr × Shiva
Lilim × Zaou-Gongen
Kali × Pabilsag
Narasimha × Suzaku
Cu Chulainn × Kumbhanda
Triglav × White Rider
Genbu × Belphegor
Genbu × Jatayu
Orthrus × Mara
Samael × Atropos
Samael × Thor
Taotie × Hell Biker
Incubus × Vishnu
Titania × Yoshitsune
High Pixie × Isis
Baphomet × Abaddon
Cu Chulainn × Taowu
Mot × Shiki-Ouji
Clotho × White Rider
Yatagarasu × Byakko
Loa × Mara
Pale Rider × Seth
Yamata-no-Orochi × Seiten Taisei
Virtue × Yurlungur
Kusi Mitama × Odin
Makami × Yoshitsune
Take-Minakata × Yoshitsune
Yomotsu-Ikusa × Shiva
Xiezhai × Asura
Oberon × Zaou-Gongen
Ganesha × Raphael
Kali × Lilith
Throne × Suzaku
Girimehkala × Kumbhanda
Gabriel × Hariti
Hanuman × Belphegor
Alraune × Chernobog
Parvati × Melchizedek
Taotie × Seiten Taisei
Gorgon × Masakado
Pale Rider × Masakado
Virtue × Tzitzimitl
Neko Shogun × Ishtar
Ose × Alice
Ganga × Sraosha
Ares × Mahakala
Yatsufusa × Abaddon
Baphomet × Sui-Ki
Mot × Ananta
Decarabia × White Rider
Okuninushi × Siegfried
Gorgon × Tzitzimitl
Gdon × Vishnu
Oni × Odin
Take-Minakata × Baal Zebul
Nozuchi × Magatsu-Izanagi
Matador × Futsunushi
Nigi Mitama × Beelzebub
Rakshasa × Beelzebub
Gurr × Sandalphon
Seiryu × Uriel
Taotie × Alilat
Mithra × Sraosha
Titania × Scathach
Kikuri-Hime × Uriel
Cu Chulainn × Mother Harlot
Succubus × Byakko
Gabriel × Mara
Genbu × Melchizedek
Pazuzu × Yurlungur
Taotie × Vasuki
Virtue × Vishnu
Power × Scathach
Titania × Shiva
Lilith × Suzaku
Tam Lin × Suzaku
Skadi × Abaddon
Succubus × Siegfried
Fuu-Ki × Cybele
Hanuman × Barong
Dominion × Yurlungur
Parvati × Alilat
Fortuna × Alice
Makami × Shiva
Take-Minakata × Shiva
Throne × Hariti
Kikuri-Hime × Mother Harlot
Seiryu × Belphegor
Seiryu × Jatayu
Cu Chulainn × Chernobog
Thoth × Siegfried
Genbu × Belial
Genbu × Horus
Loa × Seth
Orthrus × Masakado
Dominion × Tzitzimitl
Samael × Atavaka
Samael × Norn
Undine × Saturnus
Mithra × Suparna
Ganga × Isis
Lamia × Ongyo-Ki
Lachesis × White Rider
Baphomet × Mara
Narasimha × Byakko
Leanan Sidhe × Kartikeya
Alraune × Seiten Taisei
Loa × Masakado
Yatagarasu × Yurlungur
Gorgon × Yoshitsune
Pale Rider × Yoshitsune
Ose × Mahakala
Kusi Mitama × Beelzebub
Nigi Mitama × Asura
Vetala × Zaou-Gongen
Kurama Tengu × Nebiros
Hitokoto-Nushi × Arahabaki
Mothman × Ongyo-Ki
Kurama Tengu × Arahabaki
Hitokoto-Nushi × Ongyo-Ki
Nebiros × Arahabaki
```

### Kumbhanda — Lv. 55, Jester — 6 normal recipes

```text
Loa × Seiten Taisei
Baphomet × Chernobog
Pale Rider × Magatsu-Izanagi
Baphomet × Seiten Taisei
Loa × Magatsu-Izanagi
Chernobog × Seiten Taisei
```

## Recipe-count reconciliation

| Persona | Level | VelvetCalc count | Derived pairs |
|---|---:|---:|---:|
| Throne | 49 | 302 | 302 |
| Kali | 50 | 217 | 217 |
| Ganesha | 50 | 137 | 137 |
| Pabilsag | 51 | 163 | 163 |
| Lachesis | 51 | 5 | 5 |
| Quetzalcoatl | 51 | 6 | 6 |
| Cerberus | 52 | 183 | 183 |
| Raphael | 53 | 220 | 220 |
| Skadi | 52 | 244 | 244 |
| Lilith | 53 | 214 | 214 |
| Kin-Ki | 54 | 262 | 262 |
| Suzaku | 54 | 183 | 183 |
| Abaddon | 55 | 6 | 6 |
| Niddhoggr | 55 | 183 | 183 |
| Kumbhanda | 55 | 6 | 6 |

## Remaining profile limitations

- The recipe pairs are formula-derived and count-matched; direct North American Switch verification of every pair remains outstanding.
- The roster source supplies dungeon names or Fusion, not exact floor/encounter conditions; see section 41.
- Tam Lin's VelvetCalc profile page remains inaccessible; ArcanaFuse now supplies stats, affinities and natural skills, but these fields remain single-source and still need independent/direct Switch corroboration.
- The three Fortune forms have no normal fusion route in the roster; their independent corroboration and direct Switch verification remain open.


## ArcanaFuse first-pair validation — 2026-12-04

The first-listed normal recipe pair on each of the 15 ArcanaFuse profile pages for this band is present in the corresponding full derived pair list above (15/15). This complements the 15/15 VelvetCalc recipe-count match and the exact pair-set match for the four low-count profiles. Source display ordering may differ; see section 43 of PERSONA_DATABASE_RESEARCH.md.
