// The player's guide: what a member needs to play, in plain words. Every [[term]] opens a pop-up.
// The full numbers live in tech-rules.ts. Both follow Max's Hardset Register; if they ever disagree, the Register wins.
import type { Rulebook } from "./types";

export const playerRules: Rulebook = {
  title: "Faction War: Player's Guide",
  subtitle: "How to play, in plain words. Tap any underlined word to see what it means.",
  asOf: "9 November 2026",
  sections: [
    {
      id: "one-minute",
      title: "The war in one minute",
      lead: "Three kingdoms fight for one month. The first to complete a victory wins. If nobody does, the kingdom with the most land on day 30 wins.",
      blocks: [
        { type: "p", text: "You belong to one of three [[kingdom|kingdoms]]: the Crusaders of [[svaroth|Svaroth]], the Samurai of [[kogahara|Kōgahara]] or the Berserkrs of [[valdyruus|Valdyruus]]. Together you earn [[gold|Gold]], grow your [[territory|territories]] and take land from your enemies." },
        {
          type: "list",
          ordered: true,
          items: [
            "Earn Gold every [[war-day|war day]], and more by playing [[war-game|war games]].",
            "Build up your territories, from [[town-hall|Town Hall]] to [[castle|Castle]] to [[fortress|Fortress]].",
            "Move [[troops]] and goods with [[envoy|Envoys]], and win [[attack|Attacks]] on enemy land.",
            "Race for one of four [[victory|victories]]: [[faith-win|Faith]], [[fame-win|Fame]], [[trade-win|Trade]] or [[domination|Domination]].",
          ],
        },
      ],
    },
    {
      id: "map",
      title: "The map",
      lead: "Each kingdom has a capital and twelve numbered territories. Two neutral places sit between them.",
      blocks: [
        { type: "p", text: "The Berserkrs hold the frozen north. The Crusaders hold the western island and the southern coast. The Samurai hold the east. Each kingdom's [[capital]] is marked with a star." },
        { type: "p", text: "Two places belong to nobody ([[neutral|neutral ground]]). [[grimgarth|Grimgarth]] is home to the [[mercenary|Mercenaries]]. [[xibalba|Xibalba]] is where [[vaelith|Vaelith]] runs the [[black-market|Black Market]]." },
        { type: "callout", tone: "tip", text: "Open the war map to see who holds what. Log in to see your own kingdom's numbers, territories and Envoys. Other kingdoms' details stay secret." },
      ],
    },
    {
      id: "roles",
      title: "Who you are",
      lead: "Your role decides what you can buy and do.",
      blocks: [
        {
          type: "table",
          head: ["Role", "What you do"],
          rows: [
            ["[[member|Member]]", "Play war games. Earn Gold, Faith and Fame. Buy contracts and bounties. Gift Gold to your kingdom."],
            ["[[territory-owner|Territory owner]]", "Run a territory. Build on it, sell its Stone and Lumber, send Envoys, hire Mercenaries and trade with any territory."],
            ["[[faction-leader|Faction leader]]", "Run the kingdom. Spend AP on Attacks, Ambushes, Tax and Harvest. Buy troops. Hand out territories."],
            ["[[mercenary|Mercenary]]", "Fight for whoever pays. Raid Envoys, guard them and claim bounties."],
            ["[[staff|Staff]]", "Run the war. Approve every trade and action, and keep the record."],
          ],
        },
      ],
    },
    {
      id: "gold",
      title: "Your Gold",
      lead: "You earn 50 Gold a day. Every war game you play adds 100, or 200 if you win.",
      blocks: [
        { type: "p", text: "New members start with 575 Gold. You can spend it on [[contract|contracts]], [[characters|Wu Lin and Outlander characters]] and [[bounty|bounties]]. You can also gift it to your territory owner or leader, or offer it at a shrine for [[faith|Faith]]." },
        { type: "p", text: "Switching kingdoms costs 600 Gold. This is a [[faction-swap|faction swap]], and you start playing for your new kingdom at the next [[quarter]]." },
      ],
    },
    {
      id: "territories",
      title: "Territories",
      lead: "Territories earn Gold every day, cost upkeep, and can be upgraded twice.",
      blocks: [
        { type: "p", text: "Every territory starts as a [[town-hall|Town Hall]], earning about 1,550 Gold a day. It can be upgraded to a [[castle|Castle]], then a [[fortress|Fortress]]. Each step earns more, builds faster and is harder to capture. The catch: anything you buy there costs 2.5 times as much at a Castle, and 5 times at a Fortress." },
        { type: "p", text: "Owners [[build]] with Gold, [[stone-lumber|Stone and Lumber]]. They can build [[goldmine|Goldmines]], quarries, mills, resource buildings, troop buildings and [[faith-site|Faith buildings]]. Several builds can run at once. Cancel one and you get half your money back." },
        { type: "p", text: "Every territory pays [[upkeep]] each day. If it can't, the capital pays for it, and the territory only produces half until it pays the capital back." },
      ],
    },
    {
      id: "resources",
      title: "Resources and trade",
      lead: "Resource sites produce goods every day. Sell them to grow your Gold.",
      blocks: [
        {
          type: "list",
          items: [
            "[[goldmine|Goldmines]] add Gold to their territory's daily income.",
            "Quarries and forests produce [[stone-lumber|Stone and Lumber]] for building. The Store buys and sells them at fixed prices.",
            "[[economic-goods|Economic goods]] and [[luxury-goods|Luxury goods]] can only be traded at the [[black-market|Black Market]], where prices change every hour.",
          ],
        },
        { type: "p", text: "Any territory can trade with any other territory, in any kingdom. Goods travel by Envoy. To find a new resource site, pay [[grape|Grape]] for a [[resource-discovery|resource discovery]]." },
      ],
    },
    {
      id: "military",
      title: "Troops, Envoys and Attacks",
      lead: "Send troops to the front with Envoys, then spend them on Attacks.",
      blocks: [
        { type: "p", text: "[[troops|Troops]] are kept on territories. A [[guild-hall|Guild Hall]] produces them. Leaders can buy more at the [[store|Store]], and any territory can buy them at the Black Market for double the price." },
        { type: "p", text: "An [[envoy|Envoy]] carries troops, goods or Gold to any territory. The trip takes real time. Enemies who find it can [[ambush]] it, and Mercenaries can [[raid]] it. To keep it safe, hire an [[escort]], insure it against raids, or hide it with [[smuggling|Smuggling]]." },
        { type: "p", text: "An [[attack|Attack]] is one war game against an enemy territory next to yours. It costs troops and [[ap|AP]]. Three wins capture a territory, or four for a Fortress. At a Castle or Fortress, the owner gets one last chance: a [[last-stand-duel|Last Stand Duel]]. Winning an Attack gives you [[momentum]]." },
        { type: "callout", tone: "warn", text: "Enemies can drop [[obstacle|obstacles]] on your land. A [[hachiman-toll|Hachiman's Toll]] makes your Attacks cost more troops. A Plague halves your output. God's Wrath burns your troops." },
      ],
    },
    {
      id: "war-games",
      title: "War games",
      lead: "Every Attack, Ambush, raid and duel is decided by a For Honor match.",
      blocks: [
        { type: "p", text: "The modes, from smallest to biggest: Duel, Brawl, Skirmish, Elimination, Dominion, Breach. Attacks and Ambushes are Skirmishes, unless a leader pays for a [[match-upgrade|match upgrade]] or downgrade." },
        { type: "p", text: "A game must start within 30 minutes of being called. Each kingdom plays its own heroes, unless a [[contract|contract]] changes that. In the lobby, things happen in this order: bans, hero contracts, the map, then [[forced-service|Forced Service]]. Staff post the [[hero-tier|hero tier list]] at the start of each war." },
      ],
    },
    {
      id: "black-market",
      title: "The Black Market",
      lead: "Vaelith sells goods, secrets and dirty tricks at Xibalba.",
      blocks: [
        {
          type: "list",
          items: [
            "Trade goods. Prices rise and fall with how much he has in stock.",
            "Buy information, or trade what you know. He knows everything that happens in the war.",
            "Buy [[contract|contracts]] that change a war game, [[obstacle|obstacles]] to drop on the map, and [[sabotage|Sabotage]].",
            "Make a [[blood-pact|blood pact]], if you dare.",
          ],
        },
      ],
    },
    {
      id: "faith-fame",
      title: "Faith and Fame",
      lead: "Faith and Fame are two of the four ways to win. Both come mostly from what members do.",
      blocks: [
        { type: "p", text: "[[faith|Faith]] comes from prayers, bumping and boosting the server, helping others, [[faith-site|Faith buildings]] (Church, Horgr or Jinja, depending on your kingdom) and [[offering|offerings]] of your [[sacred-good|sacred good]]. You can spend it on titles and [[relic|relics]], but every point you spend puts the Faith victory further away." },
        { type: "p", text: "[[fame|Fame]] comes from promoting the server: reels, edits, events, recruits, contests, art and duels. It can't be spent or lost." },
      ],
    },
    {
      id: "winning",
      title: "How to win",
      lead: "Be the first to complete any victory. If nobody does, the kingdom with the most land on day 30 wins.",
      blocks: [
        {
          type: "table",
          head: ["Victory", "What it takes (with 20 active members)"],
          rows: [
            ["[[faith-win|Faith]]", "25,000 Faith, 500 Faith for every owner and the leader, and 300,000 Gold"],
            ["[[fame-win|Fame]]", "21,000 Fame, 15 public posts, one event per owner, and 125,000 Gold"],
            ["[[trade-win|Trade]]", "425,000 Gold of Black Market sales, every good traded, two services, a Diamond, and 500,000 Gold"],
            ["[[domination|Domination]]", "A rival's capital plus 3 of its territories, 200,000 Gold, and a win in the Domination duel"],
            ["Nobody wins by day 30", "The kingdom with the most territory wins"],
          ],
        },
        { type: "p", text: "Each kingdom has a natural victory that costs it only half the Gold: Faith for Svaroth, Fame for Kōgahara, Trade for Valdyruus. Bigger kingdoms need more Faith and Fame to win." },
      ],
    },
  ],
};
