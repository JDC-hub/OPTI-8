import React from 'react';
import {
  Compass,
  Crown,
  Egg,
  Flame,
  Gem,
  Gift,
  Pickaxe,
  ShieldAlert,
  Sparkles,
  Swords,
  X,
} from 'lucide-react';
import { NavTab } from '../types/game';
import { COMPANION_NAME } from '../data/storyData';
import { CompanionSprite } from './GameArt';
import { MercenaryLogo } from './MercenaryLogo';
import { SanctuaryTab } from './SanctuaryView';

interface Act1UnlockGuideModalProps {
  isTerravora?: boolean;
  onClose: () => void;
  onNavigateTab: (tab: NavTab) => void;
  onOpenSanctuaryTab?: (tab: SanctuaryTab) => void;
  onOpenClass?: () => void;
  onOpenMines?: () => void;
}

interface UnlockFeatureCard {
  id: string;
  title: string;
  badge: string;
  desc: string;
  accentBorder: string;
  accentText: string;
  ctaLabel: string;
  onSelect: () => void;
  icon: React.ReactNode;
}

export const Act1UnlockGuideModal: React.FC<Act1UnlockGuideModalProps> = ({
  isTerravora = false,
  onClose,
  onNavigateTab,
  onOpenSanctuaryTab,
  onOpenClass,
  onOpenMines,
}) => {
  const pelagosFeatures: UnlockFeatureCard[] = [
    {
      id: 'world_map',
      title: 'The Pelagos Archipelago',
      badge: 'WORLD MAP',
      desc: 'Chart the sea lanes beyond Valenport. Reclaim fallen ports, fortify coastal towns, and rally garrisons against incoming raids.',
      accentBorder: 'border-sky-500/60',
      accentText: 'text-sky-300',
      ctaLabel: 'Open Map',
      onSelect: () => {
        onClose();
        onNavigateTab('map');
      },
      icon: <Compass className="w-5 h-5 text-sky-300" />,
    },
    {
      id: 'directory',
      title: 'Dungeons & Spire Trials',
      badge: 'TRIALS & REALMS',
      desc: 'Gather timber and stone in the Material Realms, test your build in regional trials, and ascend the Glass-Tide Cathedral.',
      accentBorder: 'border-amber-400/60',
      accentText: 'text-amber-300',
      ctaLabel: 'Open Directory',
      onSelect: () => {
        onClose();
        onNavigateTab('arena');
      },
      icon: <Swords className="w-5 h-5 text-amber-300" />,
    },
    {
      id: 'mercenaries',
      title: 'Copper Seal Mercenaries',
      badge: 'BOUNTIES & AMBUSHES',
      desc: 'Rival bounty hunters prowl the Pelagos roads. Track them down for guild rewards and warband crests, or buy them off before they strike.',
      accentBorder: 'border-rose-500/60',
      accentText: 'text-rose-300',
      ctaLabel: 'View Bounties',
      onSelect: () => {
        onClose();
        onNavigateTab('mercenaries');
      },
      icon: (
        <MercenaryLogo
          sealId="copper_1"
          weaponStyle="halberd"
          crestPrimary="#E11D48"
          crestAccent="#FBBF24"
          discovered
          size={22}
        />
      ),
    },
    {
      id: 'familiars',
      title: 'Companion Spirit Grove',
      badge: 'SANCTUARY · GROVE',
      desc: 'Hatch wild Spirit Eggs in the Sanctuary, deepen your bond with loyal companions, and awaken passive combat talents.',
      accentBorder: 'border-emerald-400/60',
      accentText: 'text-emerald-300',
      ctaLabel: 'Hatch Eggs',
      onSelect: () => {
        onClose();
        if (onOpenSanctuaryTab) onOpenSanctuaryTab('familiar');
        else onNavigateTab('sanctuary');
      },
      icon: <Egg className="w-5 h-5 text-emerald-300" />,
    },
    {
      id: 'fortune_chest',
      title: 'Valenport Fortune Vault',
      badge: 'HARBOR TREASURE',
      desc: 'Unlock Guild Chests with Fortune Keys or harbor gold for Pelagos arms, crafting ores, and rare Relics.',
      accentBorder: 'border-yellow-400/70',
      accentText: 'text-yellow-300',
      ctaLabel: 'Open Chests',
      onSelect: () => {
        onClose();
        if (onOpenSanctuaryTab) onOpenSanctuaryTab('camp');
        else onNavigateTab('sanctuary');
      },
      icon: <Gift className="w-5 h-5 text-yellow-300" />,
    },
    {
      id: 'order',
      title: 'The Abyssal Order',
      badge: 'SHADOW NETWORK',
      desc: 'Stolen sea charts point to commanders orchestrating the siege from the shadows. Follow their trail across the islands to unmask them.',
      accentBorder: 'border-fuchsia-400/60',
      accentText: 'text-fuchsia-300',
      ctaLabel: 'Inspect Order',
      onSelect: () => {
        onClose();
        onNavigateTab('order');
      },
      icon: <ShieldAlert className="w-5 h-5 text-fuchsia-300" />,
    },
    {
      id: 'faction_wars',
      title: 'Faction Wars (Cities & Capitals)',
      badge: 'WORLD MAP · WAR',
      desc: 'After capturing 2 settlements, rival factions can declare war on your cities. Prepare before the timer ends, enact balancing War Decrees (every buff has a real tradeoff!), rally T1–T3 troops, and fight 5 live multi-wave BattleArena engagements.',
      accentBorder: 'border-rose-500/70',
      accentText: 'text-rose-300',
      ctaLabel: 'Open War Map',
      onSelect: () => {
        onClose();
        onNavigateTab('map');
      },
      icon: <Swords className="w-5 h-5 text-rose-300" />,
    },
    {
      id: 'reputation_harbour',
      title: 'Reputation & Valenport Harbour',
      badge: 'REPUTATION · TRADE',
      desc: 'Build standing across liberated lands for milestone rewards and discounts in the Reputation tab, and spend goods in the separate Harbour tab for daily trade offers and eastern fleet readiness prep.',
      accentBorder: 'border-cyan-400/60',
      accentText: 'text-cyan-300',
      ctaLabel: 'View Reputation',
      onSelect: () => {
        onClose();
        onNavigateTab('reputation');
      },
      icon: <Compass className="w-5 h-5 text-cyan-300" />,
    },
    {
      id: 'outposts_dispatches',
      title: 'Outposts, Convoys & Town Sieges',
      badge: 'WORLD MAP · OUTPOSTS',
      desc: 'Open the Outposts button on the bottom-right of the World Map to claim roving corsair/shipwreck encounters, send idle troops on timed dispatches, and repel town raids for permanent regional bonuses.',
      accentBorder: 'border-amber-400/60',
      accentText: 'text-amber-300',
      ctaLabel: 'Go to Outposts',
      onSelect: () => {
        onClose();
        onNavigateTab('map');
      },
      icon: <Sparkles className="w-5 h-5 text-amber-300" />,
    },
    {
      id: 'combat_and_sanctuary',
      title: 'Stagger, Parry & Sanctuary Altar',
      badge: 'COMBAT · GACHA',
      desc: 'Exploit boss elemental weaknesses to fill the Stagger bar, guard telegraphed hits to Parry counter, and click your Hero in battle to inspect live stats. All gacha (Prayer with live Altar Odds, Relics Wishlist, Familiar Evolutions, and Camp) lives in the Sanctuary tab.',
      accentBorder: 'border-lime-400/60',
      accentText: 'text-lime-300',
      ctaLabel: 'Open Sanctuary',
      onSelect: () => {
        onClose();
        if (onOpenSanctuaryTab) onOpenSanctuaryTab('prayer');
        else onNavigateTab('sanctuary');
      },
      icon: <Sparkles className="w-5 h-5 text-lime-300" />,
    },
  ];

  const terravoraFeatures: UnlockFeatureCard[] = [
    {
      id: 'terra_world_map',
      title: 'Terravora Canyons & Gorge Bridges',
      badge: 'WORLD MAP · ACT II',
      desc: 'March across Sandstone Crossing toward Split Mesa Crag. Repair collapsed gorge spans, activate Earth shrines, reclaim strongholds, and hold capitals against Earth-front Faction Wars.',
      accentBorder: 'border-amber-500/70',
      accentText: 'text-amber-300',
      ctaLabel: 'Open Map',
      onSelect: () => {
        onClose();
        onNavigateTab('map');
      },
      icon: <Compass className="w-5 h-5 text-amber-300" />,
    },
    {
      id: 'terra_ascension',
      title: 'Class Ascension (Knight · Assassin · Cleric · Sorcerer)',
      badge: 'HERO · ASCENSION',
      desc: 'Awaken your Act II specialization at Lv.30+! Unlock unique combat perks including Knight Guard-Parry Aegis, Assassin REND! amplification, Sorcerer elemental Resonance, or Cleric Sanctuary cleansing.',
      accentBorder: 'border-orange-400/70',
      accentText: 'text-orange-300',
      ctaLabel: 'Open Class',
      onSelect: () => {
        onClose();
        if (onOpenClass) onOpenClass();
        else onNavigateTab('character');
      },
      icon: <Crown className="w-5 h-5 text-orange-300" />,
    },
    {
      id: 'terra_deep_mines',
      title: 'Terravora Deep Mines & Quarry Excavations',
      badge: 'ENDURANCE · MINES',
      desc: 'Descend 100 endless sub-floors beneath Iron Bastion for Ochre Shards, Ironroot Amber, Slag-Quartz, Basalt Cores, Lockstones, and stacked Floor Blessings.',
      accentBorder: 'border-yellow-500/70',
      accentText: 'text-yellow-300',
      ctaLabel: 'Open Mines',
      onSelect: () => {
        onClose();
        if (onOpenMines) onOpenMines();
        else onNavigateTab('arena');
      },
      icon: <Pickaxe className="w-5 h-5 text-yellow-300" />,
    },
    {
      id: 'terra_gear_gems',
      title: 'Weapon Gems, Tier 3 Forging & Mythic 4pc Sets',
      badge: 'GEAR · SOCKET & REROLL',
      desc: 'Socket up to 3 Earth-born Weapon Gems into Tier 2+ gear, synthesize Tier 3 relics & weapons, forge Mythic 4pc set effects, and customize substats using Lockstones and Reroll Crystals.',
      accentBorder: 'border-rose-500/70',
      accentText: 'text-rose-300',
      ctaLabel: 'Inspect Gear',
      onSelect: () => {
        onClose();
        onNavigateTab('character');
      },
      icon: <Gem className="w-5 h-5 text-rose-300" />,
    },
    {
      id: 'terra_combat_mastery',
      title: 'Elemental Combos, Stagger Breaks & Guard Parry',
      badge: 'COMBAT · MASTERY',
      desc: 'Trigger MELT, OVERLOAD, SHATTER, VAPORIZE, and REND! reactions for massive burst & Stagger gauges, exploit Earth/Void boss weaknesses, and time Guard-Parry counters.',
      accentBorder: 'border-cyan-400/70',
      accentText: 'text-cyan-300',
      ctaLabel: 'Enter Battle',
      onSelect: () => {
        onClose();
        onNavigateTab('portal');
      },
      icon: <Swords className="w-5 h-5 text-cyan-300" />,
    },
    {
      id: 'terra_sanctuary',
      title: 'Special Prayer Altar & Terravora Relic Vault',
      badge: 'SANCTUARY · ALTAR & VAULT',
      desc: 'Channel Special Prayer Seals for targeted Ascension skills and rarity evolutions, unlock Relic Slots 4–5 (up to Lv.5 Resonance), and awaken 5★ Mythic Terravora Relics.',
      accentBorder: 'border-emerald-400/70',
      accentText: 'text-emerald-300',
      ctaLabel: 'Open Sanctuary',
      onSelect: () => {
        onClose();
        if (onOpenSanctuaryTab) onOpenSanctuaryTab('prayer');
        else onNavigateTab('sanctuary');
      },
      icon: <Sparkles className="w-5 h-5 text-emerald-300" />,
    },
    {
      id: 'terra_bounties_order',
      title: 'Silver/Gold Mercenaries & Abyssal Order',
      badge: 'BOUNTIES · CIPHER',
      desc: 'Confront Silver & Gold Seal Mercenaries prowling Terravora caravan trails, brew Earthhearth cauldrons, and decode Order ciphers leading straight to General Bramok and Nyxor.',
      accentBorder: 'border-fuchsia-400/70',
      accentText: 'text-fuchsia-300',
      ctaLabel: 'Inspect Order',
      onSelect: () => {
        onClose();
        onNavigateTab('order');
      },
      icon: <ShieldAlert className="w-5 h-5 text-fuchsia-300" />,
    },
    {
      id: 'terra_coop_maelstrom',
      title: 'Co-op Gear Dungeons & 10-Wave Umbral Maelstrom',
      badge: 'DIRECTORY · ENDGAME',
      desc: 'Challenge Solo or 4-Player Co-op Terravora Dungeons (Sun Pyramid, Jade Fault, Obsidian Sunforge) and brace for the 10-Wave Erratic Umbral Maelstrom against Chaos hordes and Nyxor’s Proxies!',
      accentBorder: 'border-purple-400/70',
      accentText: 'text-purple-300',
      ctaLabel: 'Open Directory',
      onSelect: () => {
        onClose();
        onNavigateTab('arena');
      },
      icon: <Flame className="w-5 h-5 text-purple-300" />,
    },
  ];

  const features = isTerravora ? terravoraFeatures : pelagosFeatures;

  return (
    <div className="fixed inset-0 z-[85] bg-black/80 flex items-center justify-center p-3">
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-[#101522] border-2 border-[#0B0E14] pixel-panel text-white overflow-hidden shadow-2xl">
        {/* Top Banner */}
        <div
          className={`px-4 py-3 border-b-2 border-[#0B0E14] flex items-center justify-between gap-3 ${
            isTerravora
              ? 'bg-gradient-to-r from-[#24160C] via-[#1C1B26] to-[#172133]'
              : 'bg-gradient-to-r from-[#1A2438] via-[#172133] to-[#231B12]'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                isTerravora
                  ? 'bg-orange-500/20 border-amber-400/80'
                  : 'bg-amber-400/20 border-amber-400/70'
              }`}
            >
              {isTerravora ? (
                <Flame className="w-5 h-5 text-amber-300" />
              ) : (
                <Crown className="w-5 h-5 text-amber-300" />
              )}
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-extrabold font-pixel text-amber-300 uppercase tracking-wider">
                {isTerravora ? 'Terravora Frontier Unlocked' : 'Valenport Bastion Saved'}
              </div>
              <h2 className="text-sm sm:text-base font-extrabold font-pixel text-white leading-snug">
                {isTerravora ? 'Terravora · Field Guide' : 'Pelagos Isles · Field Guide'}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isTerravora ? 'Close Terravora Guide' : 'Close Pelagos Guide'}
            className="w-8 h-8 rounded-lg bg-[#0B0E14] border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Companion Welcome */}
        <div className="px-4 py-2.5 bg-[#0C101A] border-b border-slate-800 flex items-center gap-3">
          <CompanionSprite size={38} lanternTone={isTerravora ? 'amber' : 'cyan'} />
          <p className="text-xs text-slate-200 leading-relaxed">
            <span
              className={`font-extrabold ${isTerravora ? 'text-amber-300' : 'text-cyan-300'}`}
            >
              {COMPANION_NAME}:
            </span>{' '}
            {isTerravora
              ? '“The Eastern Storm-Wall has shattered! Across the Amberfin Strait rise Sandstone canyons, Sunforged dungeons, your Class Ascension path, and darker Chaos tremors stirring beneath Split Mesa.”'
              : '“Valenport’s sea-chains held, and the harbor lanterns are burning bright again! Beyond the breakwater waits all of Pelagos: fallen ports to reclaim, rival hunters on the road, and old vaults ready to be opened.”'}
          </p>
        </div>

        {/* Unlocked Systems Grid */}
        <div className="p-3.5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {features.map((feat) => (
            <div
              key={feat.id}
              className={`rounded-xl bg-[#161C2B] border-2 ${feat.accentBorder} p-3 flex flex-col justify-between gap-2.5`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-[#0B0E14] border border-slate-700 flex items-center justify-center shrink-0">
                      {feat.icon}
                    </div>
                    <div className="min-w-0">
                      <div className={`text-[9px] font-extrabold font-pixel ${feat.accentText}`}>
                        {feat.badge}
                      </div>
                      <h3 className="text-xs font-extrabold text-white leading-snug break-words">
                        {feat.title}
                      </h3>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{feat.desc}</p>
              </div>

              <button
                type="button"
                onClick={feat.onSelect}
                className="pixel-btn self-start px-3 py-1 rounded-lg bg-[#232D42] hover:bg-[#2C3952] border border-slate-600 text-[10px] font-extrabold text-white"
              >
                {feat.ctaLabel} →
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Continue Footer */}
        <div className="px-4 py-3 bg-[#141A28] border-t-2 border-[#0B0E14] flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>Revisit this guide anytime from the Chronicle or Town.</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn px-4 py-2 rounded-xl bg-[#B9D86A] border-2 border-[#0B0E14] text-[#0B0E14] text-xs font-extrabold font-pixel whitespace-nowrap"
          >
            {isTerravora ? 'March into Terravora' : 'Set Sail for Pelagos'}
          </button>
        </div>
      </div>
    </div>
  );
};

