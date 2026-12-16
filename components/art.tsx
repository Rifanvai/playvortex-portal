"use client";
import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { Play, Sparkles, Heart } from "lucide-react";
import type { Game } from "@/lib/games";

/* Rich illustrated SVG cover art — original generic scenes per game type.
   No copyrighted thumbnails, characters, or hotlinks. */

function Scene({ game }: { game: Game }) {
  const s = game.slug;
  const common = (
    <>
      <circle cx="330" cy="52" r="70" fill="white" opacity=".14" />
      <circle cx="52" cy="250" r="86" fill="black" opacity=".18" />
      {Array.from({ length: 14 }).map((_, i) => (
        <circle key={i} cx={(i * 67) % 400} cy={(i * 43) % 210} r={i % 3 === 0 ? 3 : 1.8} fill="white" opacity=".5" />
      ))}
      <path d="M0 252 Q110 214 210 244 T400 232 V300 H0Z" fill="black" opacity=".28" />
    </>
  );
  let body: React.ReactNode = null;

  if (s === "moto-x3m") body = (<>
    <path d="M0 238 Q90 150 170 218 T400 190 V300 H0Z" fill="#2A1608" opacity=".55" />
    <path d="M0 238 Q90 150 170 218 T400 190" fill="none" stroke="#FFD166" strokeWidth="7" strokeLinecap="round" />
    <circle cx="150" cy="205" r="30" fill="none" stroke="#111827" strokeWidth="13" /><circle cx="150" cy="205" r="8" fill="#E5E7EB" />
    <circle cx="262" cy="192" r="30" fill="none" stroke="#111827" strokeWidth="13" /><circle cx="262" cy="192" r="8" fill="#E5E7EB" />
    <path d="M150 205 L205 150 L262 192 M205 150 L238 142 L262 192 M185 168 L232 168" stroke="#EF4444" strokeWidth="13" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="218" cy="96" r="19" fill="#FDE68A" /><path d="M218 114 L202 152 L232 146 L252 122" stroke="#1D4ED8" strokeWidth="15" fill="none" strokeLinecap="round" />
    <path d="M198 82 Q224 66 240 88 L218 96Z" fill="#111827" />
  </>);
  else if (["drift-boss", "smash-karts", "hexgl"].includes(s)) body = (<>
    <path d="M40 300 L150 120 H250 L360 300Z" fill="#111827" opacity=".72" />
    <path d="M200 300 L200 130" stroke="white" strokeWidth="8" strokeDasharray="26 22" opacity=".85" />
    <path d="M92 232 Q110 184 168 178 L196 140 Q210 124 240 140 L268 178 Q326 186 318 232 L306 252 H104Z" fill={s === "drift-boss" ? "#2563EB" : "#EC4899"} />
    <path d="M178 176 L202 146 H238 L262 176Z" fill="#BAE6FD" />
    <circle cx="132" cy="252" r="24" fill="#0B1220" /><circle cx="132" cy="252" r="10" fill="#CBD5E1" />
    <circle cx="284" cy="252" r="24" fill="#0B1220" /><circle cx="284" cy="252" r="10" fill="#CBD5E1" />
    <rect x="112" y="208" width="34" height="14" rx="7" fill="#FDE68A" /><rect x="272" y="208" width="34" height="14" rx="7" fill="#FDE68A" />
    <path d="M62 268 Q130 246 180 266 M230 266 Q300 244 348 264" stroke="white" strokeWidth="7" fill="none" opacity=".55" strokeLinecap="round" />
  </>);
  else if (game.category === "Shooting") body = (<>
    <rect x="48" y="196" width="76" height="62" rx="8" fill="#92400E" /><rect x="282" y="188" width="84" height="70" rx="8" fill="#78350F" />
    <path d="M48 196 L124 258 M124 196 L48 258 M282 188 L366 258 M366 188 L282 258" stroke="#F59E0B" strokeWidth="5" opacity=".7" />
    <circle cx="202" cy="112" r="58" fill="none" stroke="#F8FAFC" strokeWidth="7" opacity=".92" />
    <circle cx="202" cy="112" r="34" fill="none" stroke="#EF4444" strokeWidth="7" /><circle cx="202" cy="112" r="8" fill="#EF4444" />
    <path d="M202 34 V76 M202 148 V190 M124 112 H166 M238 112 H280" stroke="#F8FAFC" strokeWidth="7" strokeLinecap="round" />
    <ellipse cx="202" cy="252" rx="42" ry="34" fill="#FDE68A" /><path d="M168 238 Q202 214 238 238 L230 258 H176Z" fill="#38BDF8" />
  </>);
  else if (s === "2048") body = (<>
    <rect x="92" y="42" width="216" height="216" rx="22" fill="#7C4A21" />
    {[2,4,8,16,32,64,128,256,512].map((n,i)=>{const x=108+(i%3)*64,y=58+Math.floor(i/3)*64;const c=["#FDE68A","#FDBA74","#FB923C","#F97316","#EF4444","#EC4899","#A855F7","#6366F1","#06B6D4"][i];return <g key={n}><rect x={x} y={y} width="54" height="54" rx="12" fill={c}/><text x={x+27} y={y+35} textAnchor="middle" fontSize={n>99?17:21} fontWeight="900" fill="white">{n}</text></g>})}
  </>);
  else if (s === "blockrain") body = (<>
    <rect x="70" y="60" width="260" height="180" rx="16" fill="#1E1B4B" opacity=".9"/>
    {[[0,0,"#F472B6"],[1,0,"#F472B6"],[2,0,"#F472B6"],[1,1,"#F472B6"],[4,2,"#38BDF8"],[5,2,"#38BDF8"],[4,3,"#38BDF8"],[5,3,"#38BDF8"],[2,4,"#A3E635"],[3,4,"#A3E635"],[3,5,"#A3E635"],[4,5,"#A3E635"]].map(([x,y,c],i)=><rect key={i} x={88+(x as number)*38} y={76+(y as number)*26} width="34" height="22" rx="11" fill={c as string}/>)}
    <path d="M70 262 Q200 232 330 262" stroke="#FDE68A" strokeWidth="8" fill="none" strokeLinecap="round"/>
  </>);
  else if (s === "falling-blocks") body = (<>
    <rect x="118" y="34" width="164" height="232" rx="14" fill="#0B1220" opacity=".82"/>
    {[[0,0,"#22D3EE"],[1,0,"#22D3EE"],[2,0,"#22D3EE"],[3,0,"#22D3EE"],[0,2,"#FACC15"],[1,2,"#FACC15"],[0,3,"#FACC15"],[1,3,"#FACC15"],[2,4,"#EC4899"],[3,4,"#EC4899"],[3,5,"#EC4899"],[1,6,"#10B981"],[2,6,"#10B981"],[2,7,"#10B981"],[3,7,"#10B981"]].map(([x,y,c],i)=><rect key={i} x={130+(x as number)*38} y={46+(y as number)*26} width="34" height="22" rx="5" fill={c as string}/>)}
  </>);
  else if (s === "hex-2048") body = (<>
    {[[200,86],[142,120],[258,120],[142,188],[258,188],[200,222]].map(([x,y],i)=><g key={i}><polygon points={`${x},${y-42} ${x+37},${y-21} ${x+37},${y+21} ${x},${y+42} ${x-37},${y+21} ${x-37},${y-21}`} fill={["#F59E0B","#EC4899","#06B6D4","#10B981","#A855F7","#EF4444"][i]}/><text x={x} y={y+7} textAnchor="middle" fontSize="19" fontWeight="900" fill="white">{[2,4,8,16,32,64][i]}</text></g>)}
  </>);
  else if (s === "water-sort-puzzle") body = (<>
    {[92,178,264].map((x,i)=>(<g key={x}><path d={`M${x} 62 h44 v22 l12 28 v118 a18 18 0 0 1-18 18 h-32 a18 18 0 0 1-18-18 V112 l12-28Z`} fill="white" opacity=".2" stroke="white" strokeWidth="5"/>
      {[0,1,2,3].map(j=><rect key={j} x={x-6} y={206-j*28} width="56" height="26" fill={["#06B6D4","#EC4899","#F59E0B","#10B981"][(i+j)%4]} opacity=".92"/>)}
    </g>))}
  </>);

  else if (s === "dino-run") body = (<>
    <path d="M0 248 H400" stroke="#E7ECF5" strokeWidth="6"/>
    {[70,150,250,340].map((x,i)=><path key={i} d={`M${x} 262 h34`} stroke="white" strokeWidth="5" opacity=".55" strokeLinecap="round"/>)}
    <path d="M118 226 L138 150 Q142 118 178 112 L214 106 Q238 104 238 84 L238 66 L282 66 L282 92 L246 96 Q252 126 232 142 L206 162 L196 226 L172 226 L178 182 L150 196 L146 226Z" fill="#334155"/>
    <circle cx="262" cy="80" r="6" fill="white"/>
    <path d="M330 248 V188 M330 210 q-24 2-24-22 M330 198 q24 2 24-24" stroke="#22C55E" strokeWidth="13" fill="none" strokeLinecap="round"/>
    <ellipse cx="92" cy="66" rx="42" ry="17" fill="white" opacity=".8"/><ellipse cx="300" cy="48" rx="34" ry="14" fill="white" opacity=".65"/>
  </>);
  else if (s === "chess") body = (<>
    <g>{Array.from({length:16}).map((_,i)=>{const x=104+(i%4)*48,y=52+Math.floor(i/4)*48;return <rect key={i} x={x} y={y} width="48" height="48" fill={(i+Math.floor(i/4))%2?"#334155":"#E2E8F0"}/>})}</g>
    <path d="M176 196 v-34 h-16 v-22 l16 12 v-24 h14 v24 l16-12 v22 h-16 v34Z" fill="#F8FAFC" stroke="#0B1220" strokeWidth="4"/>
    <path d="M262 150 q28-34 8-62 q30 8 24 40 l18 10-20 14 q14 22-4 34 h-34 q-16-16 8-36Z" fill="#111827" stroke="#FDE68A" strokeWidth="4"/>
    <circle cx="284" cy="104" r="5" fill="#FDE68A"/>
  </>);
  else if (s === "baghchal") body = (<>
    <rect x="92" y="46" width="216" height="216" rx="14" fill="#92400E"/>
    {[0,1,2,3,4].map(i=><g key={i}><path d={`M${112+i*44} 66 V242 M112 ${66+i*44} H288`} stroke="#FDE68A" strokeWidth="4"/></g>)}
    <path d="M112 66 L288 242 M288 66 L112 242 M200 66 L288 154 L200 242 L112 154Z" stroke="#FDE68A" strokeWidth="3" fill="none" opacity=".8"/>
    <circle cx="200" cy="154" r="27" fill="#F97316"/><path d="M182 138 q18-14 36 0 M180 162 q20 12 40 0" stroke="#431407" strokeWidth="6" fill="none"/>
    {[[112,66],[288,66],[112,242],[288,242]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="15" fill="#F8FAFC"/>)}
  </>);
  else if (s === "guitar-bro") body = (<>
    <path d="M92 236 Q58 196 92 164 Q78 118 126 108 Q168 100 184 134 L300 44 L330 72 L224 168 Q258 188 244 230 Q228 274 172 262 Q128 276 92 236Z" fill="#EC4899"/>
    <circle cx="168" cy="188" r="34" fill="#431407"/><circle cx="168" cy="188" r="44" fill="none" stroke="#FDE68A" strokeWidth="6"/>
    <path d="M196 158 L306 62 M208 172 L318 76" stroke="#FDE68A" strokeWidth="5"/>
    {[[86,72],[330,150],[356,86]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y+16} r="11" fill="#22D3EE"/><path d={`M${x+10} ${y+16} V${y-22} q18 4 16 20`} stroke="#22D3EE" strokeWidth="6" fill="none"/></g>)}
  </>);
  else if (s === "beachy-ball") body = (<>
    <circle cx="200" cy="148" r="86" fill="#F8FAFC"/>
    <path d="M200 62 A86 86 0 0 1 274 190 L200 148Z" fill="#EF4444"/>
    <path d="M274 190 A86 86 0 0 1 126 190 L200 148Z" fill="#F59E0B"/>
    <path d="M126 190 A86 86 0 0 1 200 62 L200 148Z" fill="#06B6D4"/>
    <circle cx="200" cy="148" r="17" fill="#F8FAFC"/>
    <path d="M42 262 Q96 236 150 260 T258 260 T366 252" stroke="#7DD3FC" strokeWidth="9" fill="none" strokeLinecap="round"/>
    <circle cx="332" cy="58" r="27" fill="#FDE68A"/>
  </>);
  else if (s === "civis") body = (<>
    <path d="M36 258 L150 150 L238 214 L316 128 L372 258Z" fill="#14532D" opacity=".85"/>
    {[[118,196,54,66,"#F59E0B"],[182,168,62,94,"#E2E8F0"],[252,196,52,66,"#38BDF8"]].map(([x,y,w,h,c],i)=><g key={i}><rect x={x as number} y={y as number} width={w as number} height={h as number} rx="6" fill={c as string}/><path d={`M${(x as number)-6} ${y} L${(x as number)+(w as number)/2} ${(y as number)-30} L${(x as number)+(w as number)+6} ${y}Z`} fill="#92400E"/></g>)}
    <circle cx="322" cy="66" r="28" fill="#FDE68A"/>
    <path d="M64 262 h272" stroke="#FDE68A" strokeWidth="7" strokeLinecap="round"/>
  </>);
  else if (s === "idle-rpg") body = (<>
    <path d="M258 42 L292 76 L196 196 L162 162Z" fill="#E2E8F0"/>
    <path d="M162 162 L196 196 L176 216 L142 182Z" fill="#F59E0B"/>
    <path d="M142 182 L104 246" stroke="#92400E" strokeWidth="17" strokeLinecap="round"/>
    <path d="M104 92 L150 66 L196 92 V160 Q196 220 150 248 Q104 220 104 160Z" fill="#6366F1" stroke="#C7D2FE" strokeWidth="7"/>
    <path d="M150 96 l11 28 30 3-23 19 7 29-25-16-25 16 7-29-23-19 30-3Z" fill="#FDE68A"/>
  </>);
  else if (s === "untrusted") body = (<>
    <rect x="66" y="52" width="268" height="196" rx="18" fill="#0B1220" opacity=".92"/>
    <rect x="66" y="52" width="268" height="38" rx="18" fill="#1E293B"/>
    {[92,120,148].map((x,i)=><circle key={i} cx={x} cy="71" r="8" fill={["#EF4444","#F59E0B","#22C55E"][i]}/>)}
    <path d="M112 126 l-28 28 28 28 M288 126 l28 28-28 28" stroke="#22D3EE" strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M218 112 L182 196" stroke="#A3E635" strokeWidth="11" strokeLinecap="round"/>
  </>);
  else if (s === "darkstone") body = (<>
    <path d="M78 262 V128 Q78 58 150 58 H250 Q322 58 322 128 V262Z" fill="#1E293B"/>
    <path d="M132 262 V146 Q132 104 200 104 Q268 104 268 146 V262Z" fill="#020617"/>
    <path d="M78 128 H322 M110 262 V92 M290 262 V92" stroke="#475569" strokeWidth="7"/>
    <path d="M200 150 q-24 34 0 58 q24-24 0-58Z" fill="#F97316"/><path d="M200 176 q-12 18 0 30 q12-12 0-30Z" fill="#FDE68A"/>
    <path d="M200 208 v34" stroke="#92400E" strokeWidth="10" strokeLinecap="round"/>
  </>);

  else if (game.category === "Puzzle" || s === "candy-match") body = (<>
    {[[110,105,"#EC4899"],[200,82,"#06B6D4"],[292,112,"#F59E0B"],[150,190,"#10B981"],[252,196,"#A855F7"]].map(([x,y,c],i)=>(
      <g key={i}><circle cx={x as number} cy={y as number} r="42" fill={c as string}/><path d={`M${(x as number)-42} ${y} Q${x} ${(y as number)-34} ${(x as number)+42} ${y} Q${x} ${(y as number)+34} ${(x as number)-42} ${y}`} fill="white" opacity=".45"/><circle cx={(x as number)-14} cy={(y as number)-16} r="10" fill="white" opacity=".75"/></g>
    ))}
  </>);
  else if (s.includes("pool")) body = (<>
    <rect x="38" y="72" width="324" height="176" rx="34" fill="#065F46" stroke="#92400E" strokeWidth="18"/>
    {[[58,92],[342,92],[58,228],[342,228],[200,82],[200,238]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="14" fill="#0B1220"/>)}
    <circle cx="150" cy="160" r="24" fill="white"/><circle cx="248" cy="138" r="25" fill="#111827"/><text x="248" y="147" textAnchor="middle" fontSize="24" fontWeight="900" fill="white">8</text>
    <circle cx="292" cy="188" r="22" fill="#EF4444"/><path d="M58 238 L142 168" stroke="#FDE68A" strokeWidth="9" strokeLinecap="round"/>
  </>);
  else if (game.category === "Sports") body = (<>
    <path d="M0 226 H400 V300 H0Z" fill="#14532D" opacity=".8"/><path d="M200 226 V300 M110 262 a52 30 0 0 1 180 0" stroke="white" strokeWidth="5" fill="none" opacity=".75"/>
    <ellipse cx="202" cy="142" rx="72" ry="46" fill="#92400E" transform="rotate(-24 202 142)"/>
    <path d="M166 158 L238 118 M190 140 l10 14 M210 128 l10 14" stroke="white" strokeWidth="6" strokeLinecap="round"/>
    <path d="M292 58 V150 M292 150 h58" stroke="#E5E7EB" strokeWidth="9" strokeLinecap="round"/><rect x="322" y="118" width="58" height="42" fill="none" stroke="#F97316" strokeWidth="7"/>
  </>);
  else if (s === "slope") body = (<>
    <path d="M96 300 L178 42 H238 L330 300Z" fill="#111827" opacity=".85"/>
    <path d="M126 300 L196 42 M300 300 L226 42 M160 210 H268 M176 140 H248" stroke="#22D3EE" strokeWidth="6" opacity=".9"/>
    <circle cx="214" cy="176" r="27" fill="#A3E635"/><circle cx="204" cy="166" r="8" fill="white" opacity=".8"/>
    <path d="M52 258 L118 150 M356 250 L292 138" stroke="#EC4899" strokeWidth="8" strokeLinecap="round"/>
  </>);
  else if (["subway-surfers","temple-run-adventure"].includes(s)) body = (<>
    <path d="M70 300 L176 96 H228 L338 300Z" fill="#334155"/><path d="M132 300 L190 96 M278 300 L218 96" stroke="#CBD5E1" strokeWidth="7"/>
    {[0,1,2,3,4].map(i=><path key={i} d={`M${112+i*8} ${272-i*38} H${296-i*8}`} stroke="#92400E" strokeWidth="9"/>)}
    <rect x="252" y="72" width="92" height="112" rx="16" fill="#2563EB"/><rect x="266" y="88" width="64" height="42" rx="8" fill="#BAE6FD"/><circle cx="278" cy="162" r="10" fill="#FDE68A"/><circle cx="320" cy="162" r="10" fill="#FDE68A"/>
    <circle cx="168" cy="126" r="18" fill="#FDBA74"/><path d="M168 144 L150 190 L126 224 M150 190 L184 214 L188 252 M162 158 L124 176 M164 158 L198 142" stroke="#EF4444" strokeWidth="14" fill="none" strokeLinecap="round"/>
  </>);
  else if (game.category === "Multiplayer (.io)") body = (<>
    {Array.from({length:8}).map((_,i)=><path key={i} d={`M${i*52} 0 V300 M0 ${i*42} H400`} stroke="white" strokeWidth="1.5" opacity=".13"/>)}
    <path d="M54 214 Q70 118 166 104 Q252 92 286 154 Q330 232 238 258 Q112 282 54 214Z" fill="#22C55E" opacity=".92"/>
    <circle cx="166" cy="166" r="34" fill="#06B6D4"/><circle cx="292" cy="96" r="28" fill="#EC4899"/><circle cx="92" cy="82" r="22" fill="#F59E0B"/><circle cx="330" cy="224" r="20" fill="#A855F7"/>
    <circle cx="154" cy="156" r="6" fill="#0B1220"/><circle cx="180" cy="156" r="6" fill="#0B1220"/><path d="M154 180 Q168 192 184 180" stroke="#0B1220" strokeWidth="5" fill="none" strokeLinecap="round"/>
  </>);
  else if (["stickman-hook","vex-7"].includes(s)) body = (<>
    <path d="M42 252 H168 M226 196 H358 M92 132 H238" stroke="#E5E7EB" strokeWidth="14" strokeLinecap="round"/>
    <path d="M238 132 L286 58" stroke="#FDE68A" strokeWidth="6"/><circle cx="292" cy="52" r="12" fill="none" stroke="#FDE68A" strokeWidth="6"/>
    <circle cx="218" cy="104" r="19" fill="white"/><path d="M218 123 L206 166 L176 202 M206 166 L240 190 L252 226 M212 138 L248 116 M210 140 L176 158" stroke="white" strokeWidth="13" fill="none" strokeLinecap="round"/>
    <path d="M54 84 l18 18 M72 84 L54 102 M330 116 l18 18 M348 116 l-18 18" stroke="#EF4444" strokeWidth="7" strokeLinecap="round"/>
  </>);
  else if (s === "fireboy-and-watergirl") body = (<>
    <path d="M132 52 Q104 112 92 150 Q76 214 132 248 Q192 216 176 148 Q166 104 132 52Z" fill="#F97316"/><path d="M134 126 Q112 164 124 204 Q138 228 158 202 Q166 164 134 126Z" fill="#FDE68A"/>
    <path d="M278 48 Q226 128 224 178 Q224 242 278 252 Q334 240 332 176 Q330 124 278 48Z" fill="#06B6D4"/><path d="M252 176 Q278 202 306 174" stroke="white" strokeWidth="7" fill="none" strokeLinecap="round"/>
    <circle cx="118" cy="176" r="7" fill="#431407"/><circle cx="150" cy="176" r="7" fill="#431407"/><circle cx="262" cy="178" r="7" fill="#083344"/><circle cx="294" cy="178" r="7" fill="#083344"/>
    <rect x="48" y="254" width="304" height="16" rx="8" fill="#334155"/>
  </>);
  else if (game.category === "Board & Card") body = (<>
    <g transform="rotate(-12 150 160)"><rect x="88" y="70" width="124" height="178" rx="18" fill="#F8FAFC"/><circle cx="150" cy="142" r="38" fill="#EF4444"/><text x="150" y="156" textAnchor="middle" fontSize="42" fontWeight="900" fill="white">7</text></g>
    <g transform="rotate(11 262 160)"><rect x="200" y="70" width="124" height="178" rx="18" fill="#111827" stroke="#FDE68A" strokeWidth="5"/><path d="M262 104 l18 42 44 4-34 28 12 44-40-26-40 26 12-44-34-28 44-4Z" fill="#FDE68A"/></g>
  </>);
  else if (game.category === "Tycoon & Idle") body = (<>
    <circle cx="184" cy="154" r="82" fill="#B45309"/><circle cx="184" cy="154" r="70" fill="#D97706"/>
    {[[150,112],[214,104],[238,166],[176,198],[126,170]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="13" fill="#451A03"/>)}
    {[0,1,2].map(i=><g key={i}><circle cx={292+i*18} cy={226-i*28} r="27" fill="#F59E0B" stroke="#FDE68A" strokeWidth="6"/><text x={292+i*18} y={235-i*28} textAnchor="middle" fontSize="26" fontWeight="900" fill="#78350F">$</text></g>)}
    <path d="M74 252 Q150 214 238 244" stroke="#FDE68A" strokeWidth="8" fill="none" opacity=".7"/>
  </>);
  else if (s === "dress-up-studio") body = (<>
    <path d="M200 54 L226 104 L206 138 L258 252 Q200 276 142 252 L194 138 L174 104Z" fill="#EC4899"/>
    <path d="M174 104 Q200 126 226 104 L214 140 H186Z" fill="#F9A8D4"/><circle cx="200" cy="46" r="17" fill="#FDE68A"/>
    {[[96,86],[308,76],[332,180],[72,196],[262,238]].map(([x,y],i)=><path key={i} d={`M${x} ${y-18} L${x+6} ${y-5} L${x+19} ${y} L${x+6} ${y+6} L${x} ${y+19} L${x-6} ${y+6} L${x-19} ${y} L${x-6} ${y-5}Z`} fill="#FDE68A"/>)}
  </>);
  else if (s === "floppy-bird") body = (<>
    <circle cx="322" cy="58" r="30" fill="#FDE68A"/><circle cx="310" cy="50" r="26" fill="#312E81" opacity=".55"/>
    <rect x="36" y="-10" width="58" height="150" rx="10" fill="#065F46"/><rect x="36" y="210" width="58" height="110" rx="10" fill="#065F46"/>
    <ellipse cx="218" cy="150" rx="54" ry="44" fill="#38BDF8"/><ellipse cx="200" cy="164" rx="30" ry="19" fill="#0369A1"/>
    <circle cx="240" cy="136" r="13" fill="white"/><circle cx="244" cy="136" r="6" fill="#111827"/>
    <path d="M264 148 L304 158 L264 174Z" fill="#F97316"/><path d="M188 104 Q214 76 242 100" stroke="#1D4ED8" strokeWidth="10" fill="none" strokeLinecap="round"/>
  </>);
  else if (s === "clumsy-bird") body = (<>
    <rect x="292" y="-10" width="62" height="150" rx="10" fill="#16A34A"/><rect x="292" y="196" width="62" height="120" rx="10" fill="#15803D"/>
    <rect x="282" y="126" width="82" height="26" rx="8" fill="#22C55E"/><rect x="282" y="186" width="82" height="26" rx="8" fill="#22C55E"/>
    <ellipse cx="160" cy="150" rx="52" ry="42" fill="#FACC15"/><ellipse cx="142" cy="162" rx="28" ry="18" fill="#F59E0B"/>
    <circle cx="182" cy="136" r="13" fill="white"/><circle cx="186" cy="136" r="6" fill="#111827"/>
    <path d="M206 148 L244 158 L206 172Z" fill="#F97316"/><path d="M126 104 Q150 78 178 100" stroke="#EF4444" strokeWidth="10" fill="none" strokeLinecap="round"/>
    <ellipse cx="86" cy="74" rx="44" ry="20" fill="white" opacity=".85"/><ellipse cx="248" cy="58" rx="36" ry="16" fill="white" opacity=".7"/>
  </>);
  else if (s === "tower-building") body = (<>
    {[0,1,2,3,4,5].map(i=><rect key={i} x={150-(i%2)*22} y={238-i*34} width="118" height="30" rx="7" fill={["#6366F1","#06B6D4","#10B981","#F59E0B","#EC4899","#A855F7"][i]} stroke="white" strokeOpacity=".35"/>)}
    <path d="M200 18 V52 M172 52 H228" stroke="#E5E7EB" strokeWidth="7" strokeLinecap="round"/>
    <rect x="142" y="54" width="118" height="30" rx="7" fill="#EF4444"/>
  </>);
  else if (game.category === "Adventure") body = (<>
    <path d="M54 254 V86 H176 V168 H282 V66 H348 V254" fill="none" stroke="#E0E7FF" strokeWidth="20" strokeLinejoin="round" opacity=".9"/>
    <path d="M54 254 V86 H176 V168 H282 V66 H348 V254" fill="none" stroke="#6366F1" strokeWidth="7" strokeLinejoin="round"/>
    <circle cx="54" cy="254" r="24" fill="#FDE68A"/><circle cx="348" cy="66" r="17" fill="#10B981"/>
    <path d="M348 44 l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2Z" fill="#FDE68A"/>
  </>);
  else body = (<>
    <circle cx="200" cy="148" r="76" fill="white" opacity=".2"/><path d="M176 104 L246 148 L176 194Z" fill="white"/>
    <path d="M70 248 Q150 204 220 240 T356 224" stroke="white" strokeWidth="9" fill="none" opacity=".65" strokeLinecap="round"/>
  </>);

  return (<>{common}{body}</>);
}

export function Preview({ game, thumb, square, eager }: { game: Game; thumb?: boolean; square?: boolean; eager?: boolean }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = `g-${game.slug}-${uid}`;
  const [imgOk, setImgOk] = useState(true);
  return (
    <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105" aria-hidden>
      {game.thumb && imgOk && (
        // Official GameMonetize cover art; on error the SVG art below shows.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={game.thumb} alt={`Play ${game.title} online free`} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} onError={() => setImgOk(false)}
          className="absolute inset-0 z-[1] h-full w-full object-cover" />
      )}
      <svg className="h-full w-full" viewBox={square ? "50 0 300 300" : "0 0 400 300"} preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={`hsl(${game.hue} 82% 46%)`} />
            <stop offset=".55" stopColor={`hsl(${(game.hue + 42) % 360} 78% 32%)`} />
            <stop offset="1" stopColor={`hsl(${(game.hue + 86) % 360} 72% 20%)`} />
          </linearGradient>
          <radialGradient id={`${id}-glow`} cx=".72" cy=".16" r=".85">
            <stop offset="0" stopColor="white" stopOpacity=".34" />
            <stop offset=".55" stopColor="white" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#${id})`} />
        <rect width="400" height="300" fill={`url(#${id}-glow)`} />
        <Scene game={game} />
        {!thumb && <rect width="400" height="300" fill="none" stroke="white" strokeOpacity=".14" strokeWidth="2" />}
      </svg>
    </div>
  );
}

export function badgeFor(game: Game) {
  if (game.isNew) return { label: "NEW", icon: <Sparkles size={11} />, cls: "bg-cyan-400 text-[#04202B]" };
  return null;
}

export function FavButton({ game, className = "" }: { game: Game; className?: string }) {
  const [fav, setFav] = useState(false);
  useEffect(() => {
    const read = () => { try { setFav((JSON.parse(localStorage.getItem("favorites") ?? "[]") as string[]).includes(game.slug)); } catch { setFav(false); } };
    read();
    window.addEventListener("favorites-changed", read);
    window.addEventListener("storage", read);
    return () => { window.removeEventListener("favorites-changed", read); window.removeEventListener("storage", read); };
  }, [game.slug]);
  return (
    <button type="button" aria-label={fav ? `Remove ${game.title} from favorites` : `Add ${game.title} to favorites`} aria-pressed={fav}
      onClick={(e) => {
        e.preventDefault(); e.stopPropagation();
        try {
          const favs: string[] = [...new Set(JSON.parse(localStorage.getItem("favorites") ?? "[]") as string[])];
          const next = fav ? favs.filter((x) => x !== game.slug) : [game.slug, ...favs];
          localStorage.setItem("favorites", JSON.stringify(next));
          setFav(!fav);
          window.dispatchEvent(new Event("favorites-changed"));
        } catch { /* local only */ }
      }}
      className={`absolute right-1.5 top-1.5 z-20 flex h-[26px] w-[26px] sm:right-2 sm:top-2 sm:h-8 sm:w-8 items-center justify-center rounded-full shadow backdrop-blur transition active:scale-90 ${fav ? "bg-rose-500 text-white" : "bg-white/85 text-navy hover:text-rose-500"} ${className}`}>
      <Heart size={13} className="sm:h-[15px] sm:w-[15px]" fill={fav ? "currentColor" : "none"} />
    </button>
  );
}

export function GameCard({ game, span, clean, eager }: { game: Game; span?: string; clean?: boolean; eager?: boolean }) {
  const badge = badgeFor(game);
  if (clean) {
    /* Poki-style home tile: pure artwork, no heart/badge covering it.
       Title pill reveals on hover / tap / keyboard focus. Favorite stays
       available on the game page. */
    return (
      <div className={`group relative overflow-hidden rounded-2xl bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition duration-200 hover:z-10 hover:scale-[1.04] hover:shadow-[0_10px_24px_rgba(7,59,90,0.18)] active:scale-[1.02] ${span ?? "aspect-square"}`}>
        <Link href={`/game/${game.slug}`} title={game.title} aria-label={`Play ${game.title}`}
          className="absolute inset-0 block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/60">
          <Preview game={game} square eager={eager} />
          {game.isNew && (
            <span className="absolute left-0 top-2 z-10 rounded-r-full bg-rose-500 py-0.5 pl-1.5 pr-2 text-[9px] font-black uppercase tracking-wide text-white shadow">New</span>
          )}
          <span className="absolute bottom-2 left-2 z-10 max-w-[calc(100%-16px)] translate-y-1 truncate rounded-full bg-[linear-gradient(to_top,rgba(0,0,0,0.88),rgba(0,0,0,0.55))] px-2.5 py-1 text-left text-[11px] font-extrabold text-white opacity-0 shadow transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-active:translate-y-0 group-active:opacity-100 sm:text-xs">{game.title}</span>
        </Link>
      </div>
    );
  }
  return (
    <div className={`group relative overflow-hidden rounded-[18px] bg-white shadow-tile transition duration-200 hover:scale-[1.04] hover:shadow-pill active:scale-[.98] ${span ?? "aspect-square"}`}>
      <Link href={`/game/${game.slug}`} title={game.title} aria-label={`Play ${game.title}`}
        className="absolute inset-0 block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/60">
        <Preview game={game} square eager={eager} />
        {(badge || game.desktopOnly) && (
          <span className="absolute left-1.5 top-1.5 z-10 flex flex-col items-start gap-1 sm:left-2 sm:top-2">
            {badge && (
              <span className="flex items-center gap-0.5 rounded-full bg-white px-1.5 py-0.5 text-[9px] font-black tracking-wide text-navy shadow sm:gap-1 sm:px-2 sm:py-1 sm:text-[10px]">
                <Sparkles size={11} className="text-cyan2" />{badge.label}
              </span>
            )}
            {game.desktopOnly && (
              <span className="flex items-center gap-0.5 rounded-full bg-navy px-1.5 py-0.5 text-[9px] font-black tracking-wide text-white shadow sm:gap-1 sm:px-2 sm:py-1 sm:text-[10px]">
                DESKTOP ONLY
              </span>
            )}
          </span>
        )}
        <span className="absolute left-1/2 top-1/2 z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-cyan2 opacity-0 shadow transition group-hover:opacity-100 group-active:opacity-100"><Play size={17} fill="currentColor" /></span>
        <span className="absolute inset-x-0 bottom-0 z-10 truncate bg-[linear-gradient(to_top,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.35)_50%,transparent_100%)] px-2 pb-1.5 pt-8 text-left text-[11px] font-extrabold text-white sm:text-xs">{game.title}</span>
      </Link>
      <FavButton game={game} />
    </div>
  );
}

export function AdSlot(_: { label: string; className?: string }) {
  // Hidden until real ads are connected — no dummy Advertisement boxes.
  return null;
}
