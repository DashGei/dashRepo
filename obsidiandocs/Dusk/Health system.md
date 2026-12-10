## 1. Damage Resolution

### Defense

Instead of armor class, every creature has a Physical and Mental Defense (PD and MD)

Baseline mortal physical defense (PD) is **2+DEX**.

Baseline mortal MD is Mental Modifier+

When a creature rolls damage, the total is compared with the target’s relevant defense.

| Result     | Damage Category | Points Applied |
| ---------- | --------------- | -------------- |
| Total < PD | Miss            | o HP           |
| PDx1       | Minor           | 1 HP           |
| PDx2       | Moderate        | 2 HP           |
| PDx3       | Major           | 3 HP           |
An attacker can convert a Miss into Minor damage by spending 2 Stamina.

### Apply to Health Pools

Physical damage is applied in this order:

> **Stamina →  Flesh → Vitality**

## 2. Physical Health

### Damage Types

| Name     | Examples         |
| -------- | ---------------- |
| Blunt    | Blunt trauma     |
| Slash    | Claws, Axes      |
| Pierce   | Stabbing, Teeth  |
| Acid     | Corrosives       |
| Cold     | Frostbite        |
| Burn     | Flames, Scalding |
| Volt     | Electricity      |
| Toxic    | Venom, Poison    |
| Necrotic | Withering        |
| Radiant  | Holy fire        |
| Force    | Raw magic        |

### Stamina

Stamina represents dodging, parrying, rolling, twisting away, minor scrapes, and threats that don't deal lasting damage.

A creature who is unaware of a threat, or entirely unable to defend themselves cannot use Stamina, and the damage goes straight to Vitality.

A creature regains one Stamina per minute out of combat.

A normal mortal has 7 Stamina. 

### Flesh

Unless otherwise stated, a feature that effects Vitality effects Flesh first. Flesh is identical to Vitality but does not provide penalties when missing.

Frontline classes typically have 1 Flesh which replaces 1 Vitality.

### Vitality

Vitality represents real bodily harm: deep cuts, broken bones, punctured organs, internal bleeding.

A normal mortal has 3 Vitality, PCs typically have 4

For every point of Vitality you are missing, a creature has a -1 to their speed and all rolls. 

## 3. Mental Health

### Damage Types

| Name    | Examples                           |
| ------- | ---------------------------------- |
| Concuss | Explosions                         |
| Pain    | Persistent wounds                  |
| Numb    | Psychic assaults, the unfathomable |
| Stress  | Extreme circumstances, fatigue     |

### Health Bar

Most creatures have 9 bars of Mental health with a MD of 5.

At certain breakpoints, a creature suffers negative penalties to Mental Saves and Checks. 

| All  | 2/3rds | 1/3rd      | None      |
| ---- | ------ | ---------- | --------- |
| Fine | Irate  | Distressed | Miserable |
|      | -1     | -2         | -3        |

### Pain

When a creature takes any amount of Vitality damage, they take 1d20 Pain damage for each hit point removed.

## 5. Healing

When a creature is healed, a Healing Test is made. This test is different in that rolling less than or equal to the DT 

The DT for a Healing Test is always 5.

| Result     | Healing Category | Points Regained |
| ---------- | ---------------- | --------------- |
| Total < PD | Miss             | o HP            |
| PDx1       | Minor            | 1 HP            |
| PDx2       | Moderate         | 2 HP            |
| PDx3       | Major            | 2 HP            |


## 6. Recovery

| Rest                 | Effect                                                                    |
| -------------------- | ------------------------------------------------------------------------- |
| Minor Rest  (1hr)    | Restore all Stamina, Flesh, 5 Strain, 2 Spirit, and 2 Mental              |
| Moderate Rest (8hrs) | Restore all Stamina, Flesh, 10 Strain, 5 Spirit, 5 Mental, and 2 Vitality |
| Major Rest (12hrs)   | Restore all Hit Points and Strain                                         |

Sometimes when a creature takes Vitality damage the bar becomes blocked from healing, meaning the wound will not naturally close. A blocked Vitality bar means the creature cannot recover that Vitality until the bar is unblocked.

A blocked wound can be removed with a successful DT 2 Medicine check with Healer's tools. Doing so results in 1d12 Pain damage.

## 7. Dying

Whenever a creature starts  its turn with 0 Vitality Points it rolls a d4 to determine its condition. Rolling a **1 or 2** puts a mark towards death's door, a **3 or 4** puts a mark towards life.

| 1                                  | 2    | 3     | 4     |
| ---------------------------------- | ---- | ----- | ----- |
| 0 Actions, falls Prone on turn end | 1 A◈ | 1 A◈, | 2 A◈◈ |
Creatures who start their turn with 4 death marks meet their end and die, whereas 4 life marks stabilizes a creature and prevents them from needing to roll for their life. A creature can be stabilized by anyone who makes a DT 3  Check (1 A◈).


 

Try to soak in all facets of this system and think about what assumptions you are making, afterwards I will show you the foundations of the martial combat system, and we can move onto the basics of the perk system after that.

A creature starts their turn with two actions and a reaction.


# Instant Kills

Dealing damage equal to a creature's maximum Stamina + Health + Flesh instantly brings the creature to 0 Hit Points













Daggerheart style system where you calculate hit point loss based on damage thresholds. This allows us to have different sets of hit point bars without making it complicated to track. Also allows us to remove AC and therefore attack rolls, "misses" are represented by chunking into stamina and forcing the enemy to dodge/parry, hits happen once a creature runs out of the stamina required to defend themself and you hit their body.

Flow of attacking looks like this - Attack on a creature declared - damage is rolled - hit points are calculated

Positives > Hit points make much more sense in this system. If someone is unaware of an attacker then stamina is bypassed and you can go straight for vitals since nothing is being parried or dodged. - Getting stabbed or otherwise wounded is actually dangerous, but stamina means death is only as much of a threat as in other heroic TTRPGs. - Minor creatures aren't sustaining ridiculous amounts of major wounds like in systems where HP directly translates to wounds. - don't have to worry about calculating AC or bothering with attack rolls. - Much harder to end your turn having had no impact on the encounter.

Miss damage deals 0 HP, Minor damage deals 1 HP bar, Moderate damage deals 2, Major damage deals 3 HP - this can be expanded or changed. 

Negatives > Needs to be balanced in such a way where Vitality isn't easily accessible in direct combat. - Need to make sure at most 4 hit point types have major impact for most combats otherwise it could get hard to track. - loses some of the complexity of a system with damage rolls. I'll have to make sure other features let players make similar tactical choices with buffs and such, don't want to remove power fantasies like the precision warrior either. - Damage dice and weapons might need some thought, a battle axe doesn't necessarily have a higher chance to hit than a rapier. 

Maybe precision attacks increase your damage by a bit if you miss.

Crits are reserved for classes that get them, and they occur by rolling a d12 whenever a character takes an offensive action.

Not sure about the order of Hit points but initial thought is:

Stamina / Armor / Flesh / Vitality /

Mental and Spirit sit in their own spot since they are only targetable by non-physical damage. Some Temporary hit points might let you choose where to put them, and some such as bravery/willpower might sit in front of Mental/Spirit.

All in all Vitality and Flesh represent damage to your body, Armor and Stamina represent avoiding damage to the body, Mental and Spirit represent your Mind and Soul



| 7   | 10  | 14  |
| --- | --- | --- |

| V   | V   | V   |     | S   | S   | S   | S   | S   | S   | S   | S   |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|     |     |     |     |     |     |     |     |     |     |     |     |



**Vulnerabilities and Resistance**

Simply increase the amount of damage dealt by 1 Hit Point


**Physical**

Blunt

Slashing

Piercing

**Elemental**

Acid

Cold

Fire

Poison

Lightning

Thunder

**Mystical**

Force

Psychic

Necrotic

Radiant


### Hit Point Types


##### Finished Hit Points:







##### Needs Work:

Flesh - might get hit in situations where an attack hits vitality, but acts as a small buffer that turns moderate wounds into minor cuts - could be reserved for brawny unarmored fighters, or maybe they just get more - doesn't come with the drawbacks for being hit like with Vitality - if issued to everybody it probably comes in very small amounts, maybe just one hit point per person

Armor - doesn't get depleted, makes it harder to get to vitality once stamina is down or ignored. - Could work like this: medium armor means you have to do at least moderate damage to effect vitality, heavy armor means you have to do major, light armor could have a different effect.

Vitality - represents actual severe harm to a creature's body - each point of Vitality taken probably comes with a drawback, /falling prone on turn end/speed reduction/less damage/ eventually culminating in death - creatures probably get 4 hit points of vitality or some other smallish number - effectively stands in for death saving throws, 

Stamina - represents a creature's ability to dodge, parry, or otherwise deflect harm away from their body - might regenerate a little on start of turn, more if you spend an action to get your bearings  - could also be spendable to use certain abilities or enhance attacks.

##### Maybe?:

Mental Fortitude for psychic damage - has its own effects when depleted similar to Vitality but doesn't kill unless you make a character designed to do so. - Can make "save or suck" spells and features a little more reliable. First you break a creature's mental barrier, then you can hit them with a mind control spell. That's much better than flipping a coin to see if your attack did something, a success on the save might deplete 1 HP anyway.

Spirit

Temporary hit point types, probably added via class features or abilities

 - Luck



 - Bravery/Willpower/Faith
While you have these hit points you gain bonuses to fear effects, might let you ignore some of the effects of having damage to your Vitality, Spirit, or Mental


 - 



 - 





Possible additional system - Body part targeting once you reach vitality - add penalty dice according to how hard the body part is to hit, let players hack off limbs, stab eyes, 


# Health & Damage

Creatures have Physical and Mental Defense, which determine how much damage they can withstand. Damage reduces a creature's health, while serious injuries and mental distress can impose lasting consequences.

## Defense

Every creature has **Physical Defense (PD)** and **Mental Defense (MD)**. A mortal's baseline PD is **2 + their Physical Modifier**, while their baseline MD is their **Mental Modifier**.

When an attack deals damage, compare its total against the target's relevant Defense.

|Degree|Damage Total|Health Lost|
|---|---|---|
|**Miss**|Below Defense|0|
|**Minor**|Defense|1|
|**Moderate**|2× Defense|2|
|**Major**|3× Defense or higher|3|

An attacker may spend **2 Stamina** to turn a Miss into Minor damage.

## Physical Health

Physical damage is applied to a creature's health in the following order:

**Stamina → Flesh → Vitality**

### Stamina

Stamina represents a creature's ability to avoid or mitigate harm through dodging, parrying, and other defensive movements. It also accounts for minor scrapes and exhaustion that do not cause lasting injury.

A creature cannot use Stamina against threats it is unaware of or entirely unable to defend against. Such damage is applied directly to Vitality.

A creature regains **1 Stamina per minute** outside of combat. A normal mortal has **7 Stamina**.

### Flesh

Flesh represents physical harm that does not yet cause lasting impairment. It functions like Vitality, but losing Flesh does not impose penalties.

Unless otherwise stated, effects that restore or remove Vitality affect Flesh first. Frontline characters typically have **1 Flesh**, replacing 1 of their starting Vitality.

### Vitality

Vitality represents serious bodily harm, such as deep cuts, broken bones, punctured organs, and internal bleeding.

A normal mortal has **3 Vitality**, while player characters typically have **4**.

For every missing Vitality, a creature suffers **-1 Speed and -1 to all rolls**.

### Physical Damage Types

|Damage Type|Examples|
|---|---|
|Blunt|Blunt trauma|
|Slash|Claws, axes|
|Pierce|Stabbing, teeth|
|Acid|Corrosives|
|Cold|Frostbite|
|Burn|Flames, scalding|
|Volt|Electricity|
|Toxic|Venom, poison|
|Necrotic|Withering|
|Radiant|Holy fire|
|Force|Raw magic|

## Mental Health

Mental Health represents a creature's psychological well-being and ability to endure distress, pain, and extraordinary experiences.

Most creatures have **9 Mental Health** and an MD of **5**.

As Mental Health decreases, a creature's Mental State deteriorates, imposing penalties to Mental Checks and Saves.

|Mental State|Mental Health Remaining|Penalty|
|---|---|---|
|**Fine**|Full|—|
|**Irate**|6 or less|-1|
|**Distressed**|3 or less|-2|
|**Miserable**|0|-3|

### Mental Damage Types

|Damage Type|Examples|
|---|---|
|Concuss|Explosions|
|Pain|Persistent wounds|
|Numb|Psychic assaults, the unfathomable|
|Stress|Extreme circumstances, fatigue|

### Pain

Whenever a creature loses Vitality to damage, it also takes **1d20 Pain damage for each Vitality lost**.

## Healing

When a creature receives healing, make a **Healing Test** against **DT 5**. Healing Tests use the same resolution procedure as other Tests, but succeed by rolling equal to or below the DT.

Healing restores the appropriate health according to the degree of the Test.

## Recovery

Rest restores health and other resources according to its degree.

|Rest|Recovery|
|---|---|
|**Minor Rest**|Restore all Stamina and Flesh, 5 Strain, and 2 Mental Health.|
|**Moderate Rest**|Restore all Stamina and Flesh, 10 Strain, 5 Mental Health, and 2 Vitality.|
|**Major Rest**|Restore all health and Strain.|

### Blocked Wounds

Vitality lost to serious injuries may become **Blocked**, preventing that Vitality from being restored through ordinary recovery.

A creature can remove a Blocked Wound with a successful **DT 2 Medicine Check** using Healer's Tools. Doing so causes **1d12 Pain damage**.

## Dying

A creature that begins its turn with **0 Vitality** must roll 1d4 to determine its condition.

|Roll|Condition|
|---|---|
|**1**|Take a Death Mark. Take no Actions and fall Prone at the end of the turn.|
|**2**|Take a Death Mark. Gain 1 Action.|
|**3**|Take a Life Mark. Gain 1 Action.|
|**4**|Take a Life Mark. Gain 2 Actions.|

A creature that accumulates **4 Death Marks** dies. A creature that accumulates **4 Life Marks** stabilizes and no longer needs to roll.

Another creature can stabilize a dying creature by succeeding on a **DT 3 Check** using 1 Action.