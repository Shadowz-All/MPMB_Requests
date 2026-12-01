/*	-INFORMATION-
	Subject:	Sharkin Race & Subraces
	Effect:		This script adds the "Sharkin" race and all 23 of its subraces
				(13 modern sharks and 10 prehistoric sharks) from D&D Wiki.
				Compatible with MPMB v14 (2014 ruleset).
	Code by:	ShadowzAll
	Updated:	v14.2.0 syntax (2014 ruleset)
*/

var iFileName = "Sharkin_Race_v14.js";
RequiredSheetVersion(14);

SourceList["DW:Shk"] = {
	name: "D&D Wiki: Sharkin (5e Race)",
	abbreviation: "DW:Shk",
	group: "Homebrew",
	url: "https://www.dandwiki.com/wiki/Sharkin_(5e_Race)",
	date: "2026/11/29"
};

// Base Race (requires selecting one of the 23 subraces via forceVariantSelection)
RaceList["sharkin"] = {
	regExpSearch: /sharkin/i,
	name: "Sharkin",
	sortname: "Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Sharkin",
	size: 3,
	speed: {
		walk: { spd: 30, enc: 20 },
		swim: { spd: 60, enc: 50 }
	},
	languageProfs: ["Common", "Aquan"],
	vision: [["Darkvision", 60]],
	age: " reach maturity at age 15 and live to be around 360 years old",
	scores: [2, 0, 1, 0, 0, 0],
	forceVariantSelection: true,
	variants: [],
	trait: [
		"##\u25C6Sharkin##. (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. All have disadvantage on Charisma (Intimidation) checks made against me."
	]
};

// Vicious Bite scaling (1dX at 1st, 2dX at 5th, 3dX at 10th, 4dX at 20th)
function sharkinBiteCalc(dieSize) {
	return {
		atkAdd: [
			function (fields, v) {
				if (/vicious bite/i.test(v.WeaponTextName)) {
					var dice = classes.totallevel < 5 ? 1 : classes.totallevel < 10 ? 2 : classes.totallevel < 20 ? 3 : 4;
					fields.Damage_Die = dice + "d" + dieSize;
				}
			},
			"My Vicious Bite damage increases to 2d" + dieSize + " at 5th level, 3d" + dieSize + " at 10th level, and 4d" + dieSize + " at 20th level."
		]
	};
}

// 1. Blue Shark
AddRacialVariant("sharkin", "blue shark", {
	regExpSearch: /blue shark/i,
	name: "Blue Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Blue Sharkin",
	size: 3,
	height: " range from 5 to 6 feet tall",
	weight: " weigh between 190 and 270 lb",
	speed: {
		walk: { spd: 30, enc: 20 },
		swim: { spd: 90, enc: 80 }
	},
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 6, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(6),
	trait: [
		"Blue Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. All have disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Graceful Swimmer##. My swimming speed is 90 feet.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d6 piercing; 2d6 at 5th, 3d6 at 10th, 4d6 at 20th level)."
	]
});

// 2. Basking Shark
AddRacialVariant("sharkin", "basking shark", {
	regExpSearch: /basking shark/i,
	name: "Basking Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Basking Sharkin",
	size: 2,
	height: " range from 10 to 13 feet tall",
	weight: " weigh between 3,800 and 5,200 lb (1.9–2.6 tons)",
	extraAC: [{
		mod: 1,
		text: "I gain a +1 bonus to AC from Tough Hide.",
		stopeval: function (v) { return false; }
	}],
	dmgres: [["Piercing", "Piercing (nonmagical)"], "Poison"],
	savetxt: {
		adv_vs: ["poisoned"]
	},
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 8, "bludgeoning"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(8),
	trait: [
		"Basking Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Tough Hide##. I gain a +1 bonus to AC and resistance to non-magical piercing damage.",
		"##\u25C6Huge Liver##. I have resistance to poison damage and advantage on saving throws against being poisoned.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 3. Bull Shark
AddRacialVariant("sharkin", "bull shark", {
	regExpSearch: /bull shark/i,
	name: "Bull Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Bull Sharkin",
	size: 3,
	height: " range from 4 to 5 feet tall",
	weight: " weigh between 150 and 200 lb",
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 6, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(6),
	features: {
		"oceanic rage": {
			name: "Oceanic Rage",
			minlevel: 1,
			usages: 1,
			recovery: "long rest",
			action: [["bonus action", "Oceanic Rage (start/end)"]],
			additional: levels.map(function (n) {
				return "+" + (n < 9 ? 2 : n < 16 ? 3 : 4) + " melee damage";
			}),
			tooltip: "Enter a rage as a bonus action for 1 minute: adv. on Str checks/saves, +2/+3/+4 damage (at 1st/9th/16th level), and resistance to bludgeoning, piercing, and slashing damage. Can't cast or concentrate on spells while raging."
		}
	},
	trait: [
		"Bull Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Oceanic Rage (1/long rest)##. Bonus Action: rage for 1 min (+2 dmg at 1st, +3 at 9th, +4 at 16th; adv. on Str checks/saves; resistance to B/P/S damage; no spellcasting/concentration).",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 4. Cookie Cutter Shark
AddRacialVariant("sharkin", "cookie cutter shark", {
	regExpSearch: /cookie cutter shark/i,
	name: "Cookie Cutter Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Cookie Cutter Sharkin",
	size: 5,
	height: " range from 1 to 2 feet tall",
	weight: " weigh between 15 and 26 lb",
	skills: ["Stealth"],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 4, "slashing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(4),
	trait: [
		"Cookie Cutter Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Photophores##. My chest and stomach can emit 5 feet of dim light in the dark. While underwater, I have advantage on Dexterity (Stealth) checks.",
		"##\u25C6Stealth and Subterfuge##. I gain proficiency in the Stealth skill.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 5. Goblin Shark
AddRacialVariant("sharkin", "goblin shark", {
	regExpSearch: /goblin shark/i,
	name: "Goblin Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Goblin Sharkin",
	size: 3,
	height: " range from 5 to 6 feet tall",
	weight: " weigh between 190 and 270 lb",
	skills: ["Investigation"],
	vision: [["Darkvision", "fixed 120"]],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 6, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(6),
	trait: [
		"Goblin Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Ampullae of Lorenzini##. I gain proficiency in Investigation, and I have advantage on Wisdom (Perception) and Intelligence (Investigation) checks.",
		"##\u25C6Superior Darkvision##. My darkvision has a radius of 120 feet.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 6. Hammerhead Shark
AddRacialVariant("sharkin", "hammerhead shark", {
	regExpSearch: /hammerhead shark/i,
	name: "Hammerhead Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Hammerhead Sharkin",
	size: 3,
	height: " range from 5 to 8 feet tall",
	weight: " weigh between 270 and 450 lb",
	skills: ["Investigation"],
	addMod: [{
		type: "skill",
		field: "Passive Perception",
		mod: 2,
		text: "I gain a +2 bonus to my passive Perception from Lateral Vision."
	}],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 6, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(6),
	trait: [
		"Hammerhead Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Ampullae of Lorenzini##. I gain proficiency in Investigation, and I have advantage on Wisdom (Perception) and Intelligence (Investigation) checks.",
		"##\u25C6Lateral Vision##. I gain a +2 bonus to my passive Wisdom (Perception) score.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 7. Leopard Shark
AddRacialVariant("sharkin", "leopard shark", {
	regExpSearch: /leopard shark/i,
	name: "Leopard Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Leopard Sharkin",
	size: 4,
	height: " range from 3 to 4 feet tall",
	weight: " weigh between 120 and 190 lb",
	savetxt: {
		adv_vs: ["blinded"]
	},
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 4, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(4),
	trait: [
		"Leopard Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Nictitating Membrane##. I can see in murky environments and have advantage on saving throws against being blinded.",
		"##\u25C6Oxygen Efficient##. My short and long rest times are cut in half.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 8. Mako Shark
AddRacialVariant("sharkin", "mako shark", {
	regExpSearch: /mako shark/i,
	name: "Mako Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Mako Sharkin",
	size: 3,
	height: " range from 5 to 6 feet tall",
	weight: " weigh between 190 and 270 lb",
	speed: {
		walk: { spd: 30, enc: 20 },
		swim: { spd: 120, enc: 110 }
	},
	dmgres: ["Cold"],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 6, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(6),
	trait: [
		"Mako Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Endothermy##. I have resistance to cold damage.",
		"##\u25C6Speedy Swimmer##. My swimming speed is 120 feet.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 9. Nurse Shark
AddRacialVariant("sharkin", "nurse shark", {
	regExpSearch: /nurse shark/i,
	name: "Nurse Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Nurse Sharkin",
	size: 3,
	height: " range from 3 to 5 feet tall",
	weight: " weigh between 200 and 320 lb",
	skills: ["Investigation"],
	vision: [["Darkvision", "fixed 90"]],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 6, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(6),
	trait: [
		"Nurse Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Ampullae of Lorenzini##. I gain proficiency in Investigation, and I have advantage on Wisdom (Perception) and Intelligence (Investigation) checks.",
		"##\u25C6Modified Darkvision##. My darkvision has a radius of 90 feet.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 10. Thresher Shark
AddRacialVariant("sharkin", "thresher shark", {
	regExpSearch: /thresher shark/i,
	name: "Thresher Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Thresher Sharkin",
	size: 3,
	height: " range from 6 to 9 feet tall",
	weight: " weigh between 280 and 360 lb",
	dmgres: ["Cold"],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 6, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(6),
	features: {
		"whiplash": {
			name: "Whiplash",
			minlevel: 1,
			usages: "Proficiency bonus per ",
			usagescalc: "event.value = How('Proficiency Bonus');",
			recovery: "long rest",
			action: [["bonus action", "Whiplash (Stun)"]],
			tooltip: "As a bonus action, strike a creature with my tail; Con save (DC 8 + Con mod + PB) or Stunned until the end of its next turn."
		}
	},
	trait: [
		"Thresher Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Endothermy##. I have resistance to cold damage.",
		"##\u25C6Whiplash (PB/long rest)##. As a bonus action, strike a creature with my tail; Con save (DC 8 + Con mod + PB) or Stunned until the end of its next turn.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 11. Tiger Shark
AddRacialVariant("sharkin", "tiger shark", {
	regExpSearch: /tiger shark/i,
	name: "Tiger Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Tiger Sharkin",
	size: 3,
	height: " range from 6 to 7 feet tall",
	weight: " weigh between 280 and 360 lb",
	vision: [["Darkvision", "fixed 90"]],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 6, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(6),
	trait: [
		"Tiger Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Modified Darkvision##. My darkvision has a radius of 90 feet.",
		"##\u25C6Shell Crusher##. I gain a +2 bonus to attack and damage rolls against armored creatures.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 12. Whale Shark
AddRacialVariant("sharkin", "whale shark", {
	regExpSearch: /whale shark/i,
	name: "Whale Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Whale Sharkin",
	size: 2,
	height: " range from 14 to 16 feet tall",
	weight: " weigh between 4,200 and 7,200 lb (2.1–3.6 tons)",
	dmgres: [["Bludgeoning", "Bludgeoning (nonmagical)"]],
	calcChanges: {
		hp: function (totalHD) {
			return [totalHD, "Whale Toughness"];
		},
		atkAdd: [
			function (fields, v) {
				if (/vicious bite/i.test(v.WeaponTextName)) {
					var dice = classes.totallevel < 5 ? 1 : classes.totallevel < 10 ? 2 : classes.totallevel < 20 ? 3 : 4;
					fields.Damage_Die = dice + "d8";
				}
			},
			"My Vicious Bite damage increases to 2d8 at 5th level, 3d8 at 10th level, and 4d8 at 20th level."
		]
	},
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 8, "bludgeoning"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	trait: [
		"Whale Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Blubbery Body##. I have resistance to non-magical bludgeoning damage.",
		"##\u25C6Whale Toughness##. My hit point maximum increases by 1, and it increases by 1 every time I gain a level.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 13. White Shark (Great White)
AddRacialVariant("sharkin", "white shark", {
	regExpSearch: /white shark|great white/i,
	name: "White Sharkin (Great White)",
	source: [["DW:Shk", 1]],
	plural: "White Sharkin",
	size: 2,
	height: " range from 8 to 10 feet tall",
	weight: " weigh between 450 and 600 lb",
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 8, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(8),
	features: {
		"blood frenzy": {
			name: "Blood Frenzy",
			minlevel: 1,
			usages: "Proficiency bonus per ",
			usagescalc: "event.value = How('Proficiency Bonus');",
			recovery: "long rest",
			tooltip: "I can smell blood from 3 miles away. When I make an attack against a creature missing any HP, I can choose to make the attack with advantage."
		}
	},
	trait: [
		"White Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Blood Frenzy (PB/long rest)##. I can smell blood up to 3 miles away. When attacking a creature missing any HP, I can choose to gain advantage on the attack.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 piercing; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 14. Cladoselache
AddRacialVariant("sharkin", "cladoselache", {
	regExpSearch: /cladoselache/i,
	name: "Cladoselache Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Cladoselache Sharkin",
	size: 4,
	height: " range from 2 to 3 feet tall",
	weight: " weigh between 40 and 70 lb",
	speed: {
		walk: { spd: 30, enc: 20 },
		swim: { spd: 90, enc: 80 }
	},
	skills: ["Investigation"],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 4, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(4),
	trait: [
		"Cladoselache Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Ampullae of Lorenzini##. I gain proficiency in Investigation, and I have advantage on Wisdom (Perception) and Intelligence (Investigation) checks.",
		"##\u25C6Speedy Swimmer##. My swimming speed is 90 feet.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 15. Cretoxyrhina
AddRacialVariant("sharkin", "cretoxyrhina", {
	regExpSearch: /cretoxyrhina/i,
	name: "Cretoxyrhina Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Cretoxyrhina Sharkin",
	size: 2,
	height: " range from 12 to 15 feet tall",
	weight: " weigh between 3,000 and 5,000 lb (1.5–2.5 tons)",
	skills: ["Investigation"],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 8, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(8),
	features: {
		"blood frenzy": {
			name: "Blood Frenzy",
			minlevel: 1,
			usages: "Proficiency bonus per ",
			usagescalc: "event.value = How('Proficiency Bonus');",
			recovery: "long rest",
			tooltip: "I can smell blood from 3 miles away. When I make an attack against a creature missing any HP, I can choose to make the attack with advantage."
		}
	},
	trait: [
		"Cretoxyrhina Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Ampullae of Lorenzini##. I gain proficiency in Investigation, and I have advantage on Wisdom (Perception) and Intelligence (Investigation) checks.",
		"##\u25C6Blood Frenzy (PB/long rest)##. I can smell blood up to 3 miles away. When attacking a creature missing any HP, I can choose to gain advantage on the attack.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 piercing; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 16. Edestus
AddRacialVariant("sharkin", "edestus", {
	regExpSearch: /edestus/i,
	name: "Edestus Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Edestus Sharkin",
	size: 2,
	height: " range from 8 to 10 feet tall",
	weight: " weigh between 550 and 750 lb",
	skills: ["Investigation"],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 6, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(6),
	trait: [
		"Edestus Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Ampullae of Lorenzini##. I gain proficiency in Investigation, and I have advantage on Wisdom (Perception) and Intelligence (Investigation) checks.",
		"##\u25C6Razored Teeth##. I gain a +2 bonus to attack and damage rolls against unarmored creatures.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 17. Helicoprion
AddRacialVariant("sharkin", "helicoprion", {
	regExpSearch: /helicoprion/i,
	name: "Helicoprion Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Helicoprion Sharkin",
	size: 2,
	height: " range from 16 to 19 feet tall",
	weight: " weigh between 570 and 810 lb",
	skills: ["Investigation"],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 8, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; +1d4 slashing vs wounded; scales at 5th/10th/20th",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(8),
	trait: [
		"Helicoprion Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Ampullae of Lorenzini##. I gain proficiency in Investigation, and I have advantage on Wisdom (Perception) and Intelligence (Investigation) checks.",
		"##\u25C6Hacksaw Jaw##. I deal an extra 1d4 slashing damage against creatures that don't have all their hit points.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 piercing; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 18. Hybodus
AddRacialVariant("sharkin", "hybodus", {
	regExpSearch: /hybodus/i,
	name: "Hybodus Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Hybodus Sharkin",
	size: 4,
	height: " range from 2 to 3 feet tall",
	weight: " weigh between 50 and 90 lb",
	action: [["bonus action", "Dorsal Stinger / Stream Burst (in water)"]],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 4, "bludgeoning"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}, {
		regExpSearch: /dorsal stinger/i,
		name: "Dorsal Stinger",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 6, "piercing"],
		range: "Melee",
		description: "Bonus action attack; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite", "Dorsal Stinger"],
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				var dice = classes.totallevel < 5 ? 1 : classes.totallevel < 10 ? 2 : classes.totallevel < 20 ? 3 : 4;
				if (/vicious bite/i.test(v.WeaponTextName)) {
					fields.Damage_Die = dice + "d4";
				} else if (/dorsal stinger/i.test(v.WeaponTextName)) {
					fields.Damage_Die = dice + "d6";
				}
			},
			"My Vicious Bite (d4s) and Dorsal Stinger (d6s) increase to 2 dice at 5th level, 3 dice at 10th level, and 4 dice at 20th level."
		]
	},
	trait: [
		"Hybodus Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Dorsal Stinger##. As a bonus action, I can pierce a foe with my fin stingers for 1d6 piercing damage (2d6 at 5th, 3d6 at 10th, 4d6 at 20th level).",
		"##\u25C6Stream Burst##. While swimming in a body of water, I can take the Dash action as a bonus action.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d4 bludgeoning; 2d4 at 5th, 3d4 at 10th, 4d4 at 20th level)."
	]
});

// 19. Megaladon
AddRacialVariant("sharkin", "megaladon", {
	regExpSearch: /megaladon|megalodon/i,
	name: "Megaladon Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Megaladon Sharkin",
	size: 1,
	height: " range from 20 to 28 feet tall",
	weight: " weigh between 24,000 and 32,000 lb (12–16 tons)",
	skills: ["Investigation"],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 10, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(10),
	features: {
		"blood frenzy": {
			name: "Blood Frenzy",
			minlevel: 1,
			usages: "Proficiency bonus per ",
			usagescalc: "event.value = How('Proficiency Bonus');",
			recovery: "long rest",
			tooltip: "I can smell blood from 3 miles away. When I make an attack against a creature missing any HP, I can choose to make the attack with advantage."
		}
	},
	trait: [
		"Megaladon Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Ampullae of Lorenzini##. I gain proficiency in Investigation, and I have advantage on Wisdom (Perception) and Intelligence (Investigation) checks.",
		"##\u25C6Blood Frenzy (PB/long rest)##. I can smell blood up to 3 miles away. When attacking a creature missing any HP, I can choose to gain advantage on the attack.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d10 piercing; 2d10 at 5th, 3d10 at 10th, 4d10 at 20th level)."
	]
});

// 20. Ptychodus
AddRacialVariant("sharkin", "ptychodus", {
	regExpSearch: /ptychodus/i,
	name: "Ptychodus Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Ptychodus Sharkin",
	size: 2,
	height: " range from 12 to 15 feet tall",
	weight: " weigh between 750 and 860 lb",
	action: [["bonus action", "Stream Burst (in water)"]],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 8, "bludgeoning"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(8),
	trait: [
		"Ptychodus Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Shell Crusher##. I gain a +2 bonus to attack and damage rolls against armored creatures.",
		"##\u25C6Stream Burst##. While swimming in a body of water, I can take the Dash action as a bonus action.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 21. Scapanorhynchus
AddRacialVariant("sharkin", "scapanorhynchus", {
	regExpSearch: /scapanorhynchus/i,
	name: "Scapanorhynchus Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Scapanorhynchus Sharkin",
	size: 4,
	height: " range from 2 to 4 feet tall",
	weight: " weigh between 80 and 100 lb",
	skills: ["Investigation"],
	vision: [["Darkvision", "fixed 120"]],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 6, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(6),
	trait: [
		"Scapanorhynchus Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Ampullae of Lorenzini##. I gain proficiency in Investigation, and I have advantage on Wisdom (Perception) and Intelligence (Investigation) checks.",
		"##\u25C6Superior Darkvision##. My darkvision has a radius of 120 feet.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 22. Stethacanthus
AddRacialVariant("sharkin", "stethacanthus", {
	regExpSearch: /stethacanthus/i,
	name: "Stethacanthus Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Stethacanthus Sharkin",
	size: 5,
	height: " range from 1 to 2 feet tall",
	weight: " weigh between 20 and 30 lb",
	vision: [["Darkvision", "fixed 120"]],
	action: [["bonus action", "Dorsal Stinger"]],
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 4, "piercing"],
		range: "Melee",
		description: "Follows one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}, {
		regExpSearch: /dorsal stinger/i,
		name: "Dorsal Stinger",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 6, "piercing"],
		range: "Melee",
		description: "Bonus action attack; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite", "Dorsal Stinger"],
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				var dice = classes.totallevel < 5 ? 1 : classes.totallevel < 10 ? 2 : classes.totallevel < 20 ? 3 : 4;
				if (/vicious bite/i.test(v.WeaponTextName)) {
					fields.Damage_Die = dice + "d4";
				} else if (/dorsal stinger/i.test(v.WeaponTextName)) {
					fields.Damage_Die = dice + "d6";
				}
			},
			"My Vicious Bite (d4s) and Dorsal Stinger (d6s) increase to 2 dice at 5th level, 3 dice at 10th level, and 4 dice at 20th level."
		]
	},
	trait: [
		"Stethacanthus Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. Everyone has disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Dorsal Stinger##. As a bonus action, I can pierce a foe with my fin stingers for 1d6 piercing damage (2d6 at 5th, 3d6 at 10th, 4d6 at 20th level).",
		"##\u25C6Superior Darkvision##. My darkvision has a radius of 120 feet.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});

// 23. Xenacanthus
AddRacialVariant("sharkin", "xenacanthus", {
	regExpSearch: /xenacanthus/i,
	name: "Xenacanthus Sharkin",
	source: [["DW:Shk", 1]],
	plural: "Xenacanthus Sharkin",
	size: 5,
	height: " range from 1 to 2 feet tall",
	weight: " weigh between 18 and 28 lb",
	speed: {
		walk: { spd: 30, enc: 20 },
		swim: { spd: 90, enc: 80 }
	},
	weaponOptions: [{
		regExpSearch: /vicious bite/i,
		name: "Vicious Bite",
		source: [["DW:Shk", 1]],
		ability: 1,
		type: "Natural",
		damage: [1, 4, "piercing"],
		range: "Melee",
		description: "Replaces one attack during Attack action; scales at 5th, 10th, and 20th level",
		abilitytodamage: false
	}],
	weaponsAdd: ["Vicious Bite"],
	calcChanges: sharkinBiteCalc(4),
	trait: [
		"Xenacanthus Sharkin (+2 Strength, +1 Constitution)",
		"##\u25C6Amphibious##. I can breathe air and water.",
		"##\u25C6Fearless##. All have disadvantage on Charisma (Intimidation) checks made against me.",
		"##\u25C6Graceful Swimmer##. My swimming speed is 90 feet.",
		"##\u25C6Vicious Bite##. When I take the Attack action, I can replace one attack with a bite (1d8 bludgeoning; 2d8 at 5th, 3d8 at 10th, 4d8 at 20th level)."
	]
});