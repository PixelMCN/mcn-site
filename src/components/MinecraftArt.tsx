/**
 * 32x32 pixel-authored Minecraft-inspired item sprites and guild crests.
 * Strict dark outer contours, 4-tone material ramps, riveted hardware details,
 * top-left specular highlights, and exact integer path coordinates for razor-sharp
 * rendering via shape-rendering="crispEdges".
 */

function ShieldFrame({
  rim,
  rimLight,
  inner,
  corner,
}: {
  rim: string;
  rimLight: string;
  inner: string;
  corner: string;
}) {
  return (
    <>
      {/* Outer dark silhouette */}
      <path
        fill="#06080E"
        d="M5 2h22v15h-1v3h-1v2h-2v2h-2v2h-2v1h-2v2h-2v-2h-2v-1H9v-2H7v-2H5v-2H4v-3H5V2z"
      />
      {/* Double-beveled forged iron frame */}
      <path
        fill="#344158"
        d="M6 3h20v14h-1v3h-1v2h-2v2h-2v1h-2v2h-4v-2h-2v-1H8v-2H6v-2H5v-3h1V3z"
      />
      <path fill={rim} d="M7 4h18v12h-1v3h-1v2h-2v2h-2v1h-2v1h-2v-1h-2v-1H9v-2H7v-2H6v-3h1V4z" />
      {/* Top-left bright steel edge */}
      <path fill={rimLight} d="M6 3h20v1H7v12H6V3zm1 1h1v11H7V4z" />
      {/* Corner rivets */}
      <path fill={corner} d="M7 4h1v1H7V4zm17 0h1v1h-1V4zM7 15h1v1H7v-1zm17 0h1v1h-1v-1z" />
      {/* Recessed obsidian shield field */}
      <path
        fill={inner}
        d="M8 5h16v11h-1v3h-1v2h-2v1h-2v1h-4v-1h-2v-1h-2v-2H9v-3H8V5z"
      />
      {/* Subtle inner upper shadow lip */}
      <path fill="rgba(0,0,0,0.4)" d="M8 5h16v1H9v10H8V5z" />
    </>
  );
}

export function RankCrestArt({ tier }: { tier: 'vip' | 'mvp' | 'maze' }) {
  if (tier === 'maze') {
    // 32x32 Royal Forged Gold Crown inside a gold-cornered Deepslate Shield
    return (
      <svg className="voxel-art voxel-art--rank" viewBox="0 0 32 32" aria-hidden="true">
        <ShieldFrame rim="#4E5F7B" rimLight="#9FB0C8" inner="#121014" corner="#F0CC3C" />
        {/* Drop shadow inside shield */}
        <path fill="#06080E" d="M10 21h12v2H10v-2zm2 2h8v1h-8v-1z" />
        {/* Inner gold corner brackets */}
        <path fill="#E49C0C" d="M8 5h3v1H9v2H8V5zm13 0h3v3h-1V6h-2V5z" />
        {/* Crown outer dark contour */}
        <path
          fill="#2D1004"
          d="M15 7h2v2h1v3h2v1h1v-2h1V9h2v2h1v9h-1v1H8v-1H7v-9h1V9h2v2h1v2h1v-1h2V9h1V7z"
        />
        {/* Crown pearl/gold tip orbs */}
        <path fill="#FCF078" d="M15 8h2v2h-2V8zM8 10h2v2H8v-2zm14 0h2v2h-2v-2z" />
        <path fill="#FFFFFF" d="M15 8h1v1h-1V8zM8 10h1v1H8v-1zm14 0h1v1h-1v-1z" />
        {/* Deep bronze-gold base */}
        <path fill="#8F3B09" d="M8 18h16v2H8v-2z" />
        {/* Mid forged gold body */}
        <path
          fill="#E49C0C"
          d="M8 12h2v3h3v-2h1v-3h4v3h1v2h3v-3h2v6H8v-6z"
        />
        {/* Bright sunlit gold face */}
        <path
          fill="#F0CC3C"
          d="M8 12h2v4h3v-3h1v-3h3v3h1v3h3v-4h2v5H8v-5z"
        />
        {/* Specular ridges */}
        <path
          fill="#FCF078"
          d="M14 10h1v6h-1v-6zm-6 2h1v4H8v-4zm14 0h1v4h-1v-4zm-12 4h12v1H10v-1z"
        />
        {/* Crimson inner band */}
        <path fill="#7A1419" d="M9 18h14v1H9v-1z" />
        <path fill="#C52D33" d="M10 18h12v1H10v-1z" />
        {/* Center ruby gem */}
        <path fill="#4A0A0D" d="M14 13h4v4h-4v-4z" />
        <path fill="#C52D33" d="M15 14h2v2h-2v-2z" />
        <path fill="#FCA5A5" d="M15 14h1v1h-1v-1z" />
        {/* Side diamond/sapphire studs */}
        <path fill="#0284C7" d="M10 15h2v2h-2v-2zm10 0h2v2h-2v-2z" />
        <path fill="#BAE6FD" d="M10 15h1v1h-1v-1zm10 0h1v1h-1v-1z" />
      </svg>
    );
  }

  if (tier === 'mvp') {
    // 32x32 Crisp 45-degree Minecraft Diamond Sword on Deepslate-Blue Shield
    return (
      <svg className="voxel-art voxel-art--rank" viewBox="0 0 32 32" aria-hidden="true">
        <ShieldFrame rim="#3E5874" rimLight="#8AB4D8" inner="#0A1624" corner="#38BDF8" />
        {/* Subtle drop shadow behind sword */}
        <path
          fill="#050C14"
          d="M10 21h2v1h-2v-1zm2-2h2v1h-2v-1zm2-2h2v1h-2v-1zm2-2h2v1h-2v-1zm2-2h2v1h-2v-1z"
        />
        {/* Sword dark contour */}
        <path
          fill="#051B2C"
          d="M21 6h4v4h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h1v1h1v2h-2v1h-2v-1h-1v-1h-1v2h-1v1h-1v2H7v-3h2v-1h1v-1h2v-1h-1v-1h-1v-2h1v-2h2v1h1v1h1v-1h1v-1h1v-1h1v-1h1v-1h1V9h1V8h1V7h1V6z"
        />
        {/* Blade deep cyan edge */}
        <path
          fill="#0284C7"
          d="M22 7h2v2h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h1v-1h1v-1h1v-1h1v-1h1V9h1V8h1V7z"
        />
        {/* Blade flat sky cyan */}
        <path
          fill="#38BDF8"
          d="M22 7h1v2h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h1v-1h1v-1h1v-1h1V9h1V8h1V7z"
        />
        {/* Crisp white-ice blade bevel highlight */}
        <path
          fill="#E0F2FE"
          d="M23 7h1v1h-1V7zm-1 1h1v1h-1V8zm-1 1h1v1h-1V9zm-1 1h1v1h-1v-1zm-1 1h1v1h-1v-1zm-1 1h1v1h-1v-1zm-1 1h1v1h-1v-1zm-1 1h1v1h-1v-1z"
        />
        {/* Blade core glint ridge */}
        <path fill="#7DD3FC" d="M21 8h1v1h-1V8zm-2 2h1v1h-1v-1zm-2 2h1v1h-1v-1zm-2 2h1v1h-1v-1z" />
        {/* Sculpted crossguard */}
        <path fill="#0C4A6E" d="M11 14h2v2h-1v1h-1v-3zm5 5h3v2h-2v-1h-1v-1z" />
        <path fill="#0284C7" d="M12 14h2v1h1v1h1v1h1v1h1v2h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1z" />
        <path fill="#7DD3FC" d="M12 14h1v1h1v1h1v1h1v1h1v1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1z" />
        {/* Leather-wrapped wooden grip */}
        <path fill="#4A2711" d="M10 18h2v2h-1v1h-1v-3z" />
        <path fill="#8A5A24" d="M12 17h1v2h-2v-1h1v-1z" />
        <path fill="#B9812F" d="M11 18h1v1h-1v-1z" />
        {/* Beveled diamond pommel */}
        <path fill="#0C4A6E" d="M8 20h3v3H8v-3z" />
        <path fill="#38BDF8" d="M9 20h2v2H9v-2z" />
        <path fill="#BAE6FD" d="M9 20h1v1H9v-1z" />
      </svg>
    );
  }

  // 32x32 Classic Faceted Minecraft Emerald inside Deepslate-Green Shield
  return (
    <svg className="voxel-art voxel-art--rank" viewBox="0 0 32 32" aria-hidden="true">
      <ShieldFrame rim="#3C5950" rimLight="#88B5A5" inner="#0A1A14" corner="#34D375" />
      {/* Subtle bottom shadow */}
      <path fill="#06080E" d="M13 23h6v2h-6v-2z" />
      {/* Outer emerald contour */}
      <path
        fill="#062A16"
        d="M12 6h8v1h2v2h1v11h-1v2h-2v1h-8v-1h-2v-2H9V9h1V7h2V6z"
      />
      {/* Deep base emerald bevel */}
      <path
        fill="#115E32"
        d="M12 7h8v1h2v12h-2v2h-8v-2h-2V8h2V7z"
      />
      {/* Main emerald midtone body */}
      <path
        fill="#1FA858"
        d="M13 8h6v1h2v10h-2v2h-6v-2h-2V9h2V8z"
      />
      {/* Diagonal upper-left bright facet */}
      <path
        fill="#34D375"
        d="M13 8h5v1h1v7h-1v1h-1v1h-4v-2h-2V9h2V8z"
      />
      {/* Inner emerald table */}
      <path fill="#10B968" d="M13 10h6v8h-6v-8z" />
      <path fill="#34D375" d="M13 10h5v5h-2v2h-3v-7z" />
      <path fill="#6EE7A0" d="M13 9h4v4h-1v2h-3V9zm-1 2h1v4h-1v-4z" />
      {/* Crisp white upper-left specular sparkle */}
      <path fill="#ECFDF5" d="M13 10h2v2h-2v-2zm1-1h2v1h-2V9z" />
      {/* Lower-right dark facet contrast */}
      <path fill="#0D4B28" d="M18 16h2v4h-2v-4zm-4 4h5v1h-5v-1z" />
    </svg>
  );
}

export function VoteKeyArt() {
  // 32x32 Ornate Gilded Dungeon Vault Key
  return (
    <svg className="voxel-art voxel-art--item" viewBox="0 0 32 32" aria-hidden="true">
      {/* Dark outline */}
      <path
        fill="#2A1205"
        d="M6 10h7v1h2v2h1v1h12v4h-2v4h-2v-1h-1v-3h-1v3h-2v-3h-4v1h-1v2h-2v1H6v-1H4v-2H3v-6h1v-2h2v-1z"
      />
      {/* Deep bronze underside shadow */}
      <path
        fill="#661E0C"
        d="M6 20h7v1H6v-1zm10-3h11v1H16v-1zm8 1h1v3h-1v-3zm-4 0h1v2h-1v-2z"
      />
      {/* Gold body */}
      <path
        fill="#E49C0C"
        d="M5 11h8v1h1v1h1v6h-1v1h-1v1H5v-1H4v-8h1v-1zm10 4h12v2H15v-2zm5 2h1v3h-1v-3zm4 0h1v4h-1v-4z"
      />
      {/* Sunlit gold flat */}
      <path
        fill="#F0CC3C"
        d="M6 12h6v1h1v6h-1v1H6v-1H5v-6h1v-1zm10 3h11v1H16v-1zm8 2h1v3h-1v-3z"
      />
      {/* Specular rim pixels */}
      <path fill="#FCF078" d="M6 12h5v1H6v-1zm-1 1h1v4H5v-4zm11 2h9v1h-9v-1z" />
      <path fill="#FFFFFF" d="M6 12h2v1H6v-1z" />
      {/* Bow cutout */}
      <path fill="#0B0E16" d="M7 14h4v4H7v-4z" />
      {/* Glowing emerald collar gem */}
      <path fill="#115E32" d="M13 14h2v4h-2v-4z" />
      <path fill="#34D375" d="M13 15h2v2h-2v-2z" />
      <path fill="#A7F3D0" d="M13 15h1v1h-1v-1z" />
    </svg>
  );
}

export function MazeCoinArt() {
  // 32x32 Stamped Gold Mazecraft Medallion with raised rim and labyrinth glyph
  return (
    <svg className="voxel-art voxel-art--item" viewBox="0 0 32 32" aria-hidden="true">
      {/* Outer dark outline */}
      <path
        fill="#2A1205"
        d="M10 3h12v1h2v1h2v2h1v2h1v12h-1v2h-1v2h-2v1h-2v1H10v-1H8v-1H6v-2H5v-2H4V9h1V7h1V5h2V4h2V3z"
      />
      {/* Deep forged rim */}
      <path
        fill="#8A4407"
        d="M10 4h12v1h2v1h1v2h1v2h1v12h-1v2h-1v2h-2v1h-2v1H10v-1H8v-1H7v-2H6v-2H5V10h1V8h1V6h1V5h2V4z"
      />
      {/* Outer milled gold ring */}
      <path
        fill="#E49C0C"
        d="M10 5h12v1h2v2h1v2h1v12h-1v2h-1v2h-2v1H10v-1H8v-2H7v-2H6V10h1V8h1V6h2V5z"
      />
      {/* Inner recessed coin disk */}
      <path
        fill="#F0CC3C"
        d="M11 7h10v1h2v2h1v12h-1v2h-2v1H11v-1H9v-2H8V10h1V8h2V7z"
      />
      {/* Specular top-left bevel */}
      <path fill="#FCF078" d="M10 5h12v1H10V5zM7 8h1v8H7V8zm1-2h2v1H8V6zm3 1h9v1h-9V7z" />
      <path fill="#FFFFFF" d="M11 5h4v1h-4V5z" />
      {/* Stamped labyrinth glyph */}
      <path
        fill="#661E0C"
        d="M10 10h12v12H10v-9h2v7h8v-7h-6v2h4v3h-4v-2h-1v3h6v-5h-7v-2h8v-2H10z"
      />
      <path fill="#B46908" d="M12 12h1v7h-1v-7zm2 7h6v1h-6v-1z" />
      <path fill="#FCF078" d="M15 15h2v2h-2v-2z" />
      {/* Bottom shadow rim */}
      <path fill="#661E0C" d="M11 26h10v1H11v-1z" />
    </svg>
  );
}

export function CrateChestArt({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  // 32x32 Reinforced Minecraft Supply Chest with riveted iron straps & beveled gold clasp
  return (
    <svg
      className={`voxel-art voxel-art--chest-${size}`}
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      {/* Outer dark silhouette */}
      <path fill="#180D05" d="M3 5h26v22H3V5z" />
      {/* Upper lid oak planks */}
      <path fill="#7B4E1E" d="M4 6h24v8H4V6z" />
      <path fill="#9A642B" d="M5 6h22v5H5V6z" />
      <path fill="#BE823B" d="M5 6h22v2H5V6z" />
      {/* Plank vertical dividers */}
      <path fill="#5E3913" d="M10 7h1v6h-1V7zm11 0h1v6h-1V7z" />
      {/* Lid side iron bands & rivets */}
      <path fill="#2B364A" d="M4 6h3v8H4V6zm21 0h3v8h-3V6z" />
      <path fill="#465672" d="M5 6h2v7H5V6zm20 0h2v7h-2V6z" />
      <path fill="#8594A6" d="M5 6h1v6H5V6zm21 0h1v6h-1V6z" />
      <path fill="#F4F6F8" d="M5 8h1v1H5V8zm21 0h1v1h-1V8z" />
      {/* Deep recessed lid seam */}
      <path fill="#1B0F06" d="M4 13h24v2H4v-2z" />
      {/* Lower body oak planks */}
      <path fill="#663E16" d="M4 15h24v11H4V15z" />
      <path fill="#825220" d="M6 16h20v8H6v-8z" />
      <path fill="#9A642B" d="M6 16h20v2H6v-2z" />
      <path fill="#543211" d="M10 17h1v7h-1v-7zm11 0h1v7h-1v-7z" />
      {/* Lower forged iron frame & bottom band */}
      <path fill="#2B364A" d="M4 15h3v11H4V15zm21 0h3v11h-3V15zM4 24h24v2H4v-2z" />
      <path fill="#465672" d="M5 15h2v10H5V15zm20 0h2v10h-2V15zM5 24h22v1H5v-1z" />
      <path fill="#8594A6" d="M5 15h1v8H5v-8zm21 0h1v8h-1v-8z" />
      {/* Iron corner rivets */}
      <path fill="#C4CED8" d="M5 17h1v1H5v-1zm21 0h1v1h-1v-1zM5 22h1v1H5v-1zm21 0h1v1h-1v-1z" />
      {/* Heavy beveled gold lock latch */}
      <path fill="#3A1506" d="M13 11h6v8h-6v-8z" />
      <path fill="#E49C0C" d="M14 12h4v6h-4v-6z" />
      <path fill="#F0CC3C" d="M14 12h3v4h-3v-4z" />
      <path fill="#FCF078" d="M14 12h3v1h-3v-1z" />
      {/* Keyhole */}
      <path fill="#180D05" d="M15 14h2v1h-2v-1zm0 1h1v2h-1v-2z" />
    </svg>
  );
}

export function TrophyCrownArt({ place }: { place: 1 | 2 | 3 }) {
  const p =
    place === 1
      ? {
        rim: '#2D1004',
        dark: '#7A2B0A',
        mid: '#E49C0C',
        hi: '#F0CC3C',
        spec: '#FCF078',
        gemDark: '#7A1419',
        gem: '#E5484D',
        gemHi: '#FCA5A5',
      }
      : place === 2
        ? {
          rim: '#090D16',
          dark: '#3A4A63',
          mid: '#8594A6',
          hi: '#C4CED8',
          spec: '#F4F6F8',
          gemDark: '#0C4A6E',
          gem: '#38BDF8',
          gemHi: '#BAE6FD',
        }
        : {
          rim: '#261008',
          dark: '#633018',
          mid: '#B46234',
          hi: '#D98656',
          spec: '#F5CAA8',
          gemDark: '#115E32',
          gem: '#34D375',
          gemHi: '#A7F3D0',
        };

  // 32x32 Twin-Handled Champion Chalice on Obsidian Plinth
  return (
    <svg className="voxel-art voxel-art--trophy" viewBox="0 0 32 32" aria-hidden="true">
      {/* Dark silhouette */}
      <path
        fill={p.rim}
        d="M8 3h16v3h4v7h-1v2h-2v2h-2v1h-2v2h-2v3h3v1h2v5H8v-5h2v-1h3v-3h-2v-2H9v-1H7v-2H5v-2H4V6h4V3z"
      />
      {/* Hollow handle cutouts */}
      <path fill="#111622" d="M6 8h2v4H6V8zm18 0h2v4h-2V8z" />
      {/* Handles metal */}
      <path fill={p.mid} d="M5 7h3v1H5V7zm0 1h1v4H5V8zm1 4h2v2H6v-2zm18-5h3v1h-3V7zm2 1h1v4h-1V8zm-2 4h2v2h-2v-2z" />
      {/* Cup base shadow */}
      <path fill={p.dark} d="M9 15h14v2h-2v2h-2v1h-6v-1h-2v-2H9v-2z" />
      {/* Cup midtone */}
      <path fill={p.mid} d="M9 4h14v11H9V4zm5 15h4v4h-4v-4z" />
      {/* Cup bright left face */}
      <path fill={p.hi} d="M10 4h8v11h-8V4zm4 16h2v3h-2v-3z" />
      {/* Top flared rim & vertical highlight */}
      <path fill={p.spec} d="M9 4h13v1H9V4zm1 2h2v7h-2V6zm3-1h2v1h-2V5z" />
      <path fill="#FFFFFF" d="M10 4h4v1h-4V4z" />
      {/* Fluting shadow line */}
      <path fill={p.dark} d="M20 6h1v7h-1V6zm-3 14h1v3h-1v-3z" />
      {/* Centered jeweled medallion */}
      <path fill={p.gemDark} d="M14 8h4v4h-4V8z" />
      <path fill={p.gem} d="M15 9h2v2h-2V9z" />
      <path fill={p.gemHi} d="M15 9h1v1h-1V9z" />
      {/* Obsidian tiered pedestal */}
      <path fill="#111622" d="M9 24h14v4H9v-4z" />
      <path fill="#252E3F" d="M9 24h14v1H9v-1z" />
      <path fill="#344158" d="M10 24h12v1H10v-1z" />
      {/* Metal nameplate */}
      <path fill={p.mid} d="M13 26h6v1h-6v-1z" />
      <path fill={p.spec} d="M13 26h2v1h-2v-1z" />
    </svg>
  );
}

export function RuleCategoryArt({
  category,
}: {
  category: 'Fair Play' | 'Claims & Builds' | 'Chat & Conduct';
}) {
  if (category === 'Fair Play') {
    // 32x32 Riveted Forged-Iron & Gold Cross Shield
    return (
      <svg className="voxel-art voxel-art--item" viewBox="0 0 32 32" aria-hidden="true">
        <ShieldFrame rim="#586A86" rimLight="#B7C5D8" inner="#222C3E" corner="#F0CC3C" />
        {/* Left-lit steel field */}
        <path fill="#465672" d="M9 6h6v15h-2v-1h-2v-2h-1v-3H9V6z" />
        <path fill="#60728E" d="M9 6h5v8H9V6z" />
        {/* Embossed gold cross */}
        <path fill="#661E0C" d="M15 6h3v16h-3V6zm-6 6h14v3H9v-3z" />
        <path fill="#E49C0C" d="M15 6h2v15h-2V6zm-6 6h14v2H9v-2z" />
        <path fill="#FCF078" d="M15 6h1v7h-1V6zm-6 6h6v1H9v-1z" />
        {/* Center boss rivet */}
        <path fill="#FCF078" d="M15 12h2v2h-2v-2z" />
      </svg>
    );
  }

  if (category === 'Claims & Builds') {
    // 32x32 Detailed Oak & Iron Manor Door
    return (
      <svg className="voxel-art voxel-art--item" viewBox="0 0 32 32" aria-hidden="true">
        <path fill="#1B0E05" d="M7 2h18v28H7V2z" />
        <path fill="#6E4218" d="M8 3h16v26H8V3z" />
        <path fill="#8A5A24" d="M9 4h14v24H9V4z" />
        <path fill="#A66D2E" d="M9 4h13v1H9V4zm0 11h14v1H9v-1z" />
        {/* Plank seams */}
        <path fill="#5C3612" d="M13 4h1v24h-1V4zm5 0h1v24h-1V4z" />
        {/* Upper recessed iron-grate windows */}
        <path fill="#111622" d="M10 6h4v6h-4V6zm8 0h4v6h-4V6z" />
        <path fill="#465672" d="M12 6h1v6h-1V6zm7 0h1v6h-1V6zm-9 3h4v1h-4V9zm8 0h4v1h-4V9z" />
        {/* Lower recessed wood panels */}
        <path fill="#5C3612" d="M10 18h12v8H10v-8z" />
        <path fill="#7A4C1D" d="M11 19h10v6H11v-6z" />
        {/* Iron strap hinges with rivets */}
        <path fill="#344158" d="M8 7h3v2H8V7zm0 16h3v2H8v-2z" />
        <path fill="#8594A6" d="M8 7h2v1H8V7zm0 16h2v1H8v-1z" />
        {/* Heavy brass handle & lock plate */}
        <path fill="#4A1708" d="M20 14h3v4h-3v-4z" />
        <path fill="#F0CC3C" d="M20 15h2v2h-2v-2z" />
        <path fill="#FCF078" d="M20 15h1v1h-1v-1z" />
      </svg>
    );
  }

  // 32x32 Classic Hanging Oak Sign with iron link chains
  return (
    <svg className="voxel-art voxel-art--item" viewBox="0 0 32 32" aria-hidden="true">
      {/* Crossbar beam */}
      <path fill="#1B0E05" d="M2 4h28v4H2V4z" />
      <path fill="#6E4218" d="M3 5h26v2H3V5z" />
      <path fill="#A66D2E" d="M3 5h25v1H3V5z" />
      {/* Linked iron hanging chains */}
      <path fill="#2B364A" d="M8 8h2v4H8V8zm14 0h2v4h-2V8z" />
      <path fill="#8594A6" d="M8 8h1v2H8V8zm1 2h1v2H9v-2zm13-2h1v2h-1V8zm1 2h1v2h-1v-2z" />
      {/* Sign outer contour */}
      <path fill="#1B0E05" d="M3 11h26v16H3V11z" />
      {/* Oak board shading */}
      <path fill="#6E4218" d="M4 12h24v14H4V12z" />
      <path fill="#9A642B" d="M5 13h22v12H5V13z" />
      <path fill="#BE823B" d="M5 13h21v1H5v-1z" />
      {/* Subtle plank line */}
      <path fill="#7A4C1D" d="M5 19h22v1H5v-1z" />
      {/* Corner rivets */}
      <path fill="#8594A6" d="M6 14h1v1H6v-1zm19 0h1v1h-1v-1zM6 23h1v1H6v-1zm19 0h1v1h-1v-1z" />
      {/* Engraved text rows */}
      <path fill="#2A1607" d="M9 15h14v2H9v-2zm0 5h10v1H9v-1zm0 2h13v1H9v-1z" />
    </svg>
  );
}

export function SupportCompassArt() {
  // 32x32 Authentic Forged-Steel Minecraft Navigation Compass
  return (
    <svg className="voxel-art voxel-art--item" viewBox="0 0 32 32" aria-hidden="true">
      {/* Dark silhouette */}
      <path
        fill="#06080E"
        d="M10 3h12v1h2v1h2v2h1v2h1v12h-1v2h-1v2h-2v1h-2v1H10v-1H8v-1H6v-2H5v-2H4V9h1V7h1V5h2V4h2V3z"
      />
      {/* Beveled steel casing */}
      <path
        fill="#3A4A63"
        d="M10 4h12v1h2v1h1v2h1v2h1v12h-1v2h-1v2h-2v1h-2v1H10v-1H8v-1H7v-2H6v-2H5V10h1V8h1V6h1V5h2V4z"
      />
      <path
        fill="#7E90A8"
        d="M10 5h12v1h2v2h1v2h1v12h-1v2h-1v2h-2v1H10v-1H8v-2H7v-2H6V10h1V8h1V6h2V5z"
      />
      {/* Top-left metallic sheen */}
      <path fill="#C4CED8" d="M10 5h11v1H10V5zM6 10h1v7H6v-7zm1-2h1v2H7V8zm1-2h2v1H8V6z" />
      {/* Brass cardinal bezel lugs */}
      <path fill="#E49C0C" d="M15 4h2v2h-2V4zm0 22h2v2h-2v-2zM4 15h2v2H4v-2zm22 0h2v2h-2v-2z" />
      {/* Recessed obsidian dial */}
      <path
        fill="#0E1420"
        d="M11 7h10v1h2v2h1v12h-1v2h-2v1H11v-1H9v-2H8V10h1V8h2V7z"
      />
      {/* Cardinal tick markers */}
      <path fill="#4E5F7B" d="M15 8h2v2h-2V8zm0 14h2v2h-2v-2zM9 15h2v2H9v-2zm12 0h2v2h-2v-2z" />
      {/* Diagonal glass reflection glint */}
      <path fill="#1E293B" d="M10 9h4v1h-2v2h-2V9z" />
      {/* Two-tone diagonal needle (redstone north / silver south) */}
      <path fill="#7A1419" d="M18 10h3v3h-1v1h-1v1h-1v-5z" />
      <path fill="#E5484D" d="M19 10h2v2h-1v1h-1v1h-2v-2h1v-1h1v-1z" />
      <path fill="#FCA5A5" d="M20 10h1v1h-1v-1zm-1 1h1v1h-1v-1z" />
      <path fill="#8594A6" d="M12 18h2v2h-1v1h-1v1h-2v-2h1v-1h1v-1z" />
      <path fill="#F4F6F8" d="M13 17h1v2h-2v-1h1v-1z" />
      {/* Center brass pivot pin */}
      <path fill="#661E0C" d="M14 14h4v4h-4v-4z" />
      <path fill="#F0CC3C" d="M15 15h2v2h-2v-2z" />
      <path fill="#FCF078" d="M15 15h1v1h-1v-1z" />
    </svg>
  );
}
