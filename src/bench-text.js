// The table of ?bench in words: for the page and, as plain text, for the clipboard.
import {t,lang} from './i18n.js';
import {LEGS} from './bench.js';
const num=(v,d=1)=>v===null||v===undefined?'–':lang()==='en'?v.toFixed(d):v.toFixed(d).replace('.',','),mln=v=>num(v/1e6,2);
/** R = __g.bench.result -> {head, rows, verdict, notes, text} */
export function copy(R){
 const worst=t('худший 1 %'),head=[t('Место'),t('Кадр, мс'),worst,t('Процессор, мс'),worst,t('Видеокарта, мс'),worst,t('Рывки'),t('Вызовы'),t('Треугольники, млн')];
 const row=(name,s)=>[name,num(s.frame),num(s.frame1),num(s.cpu),num(s.cpu1),num(s.gpu),num(s.gpu1),String(s.jerks),String(Math.round(s.calls)),mln(s.tris)];
 const a=R.all,rows=[...R.legs.map((s,i)=>row(t(LEGS[i].name),s)),row(t('Весь маршрут'),a)];
 const verdict=a.gpu===null?`${t('Работа процессора на кадр')}: ${num(a.cpu)} ${t('мс')}. ${t('Время видеокарты этот браузер не показывает')}`:`${t('Работа на кадр')}: ${num(a.cpu+a.gpu)} ${t('мс')}. ${t('Цель: не больше 10 мс')}`;
 const gfx={low:'Быстрее',auto:'Сама',high:'Красивее'}[R.gfx];
 const notes=[`${t('Экран')}: ${R.screen??'–'} ${t('Гц')} · ${t('Картинка')}: ${R.width} × ${R.height} · ${t('Графика')}: ${t(gfx)}${R.card?' · '+R.card:''}`,
  `${t('Процессор по частям, мс')}: ${t('игра')} ${num(a.game)} · ${t('город')} ${num(a.city)} · ${t('рисование')} ${num(a.draw)}`,
  t('Кадров не бывает больше, чем герц у экрана, поэтому смотри на миллисекунды процессора и видеокарты')];
 // what is drawn, by kind of thing: calls / thousands of triangles, summed over the picture and the shadows
 const parts=R.legs.map((s,i)=>{const o={};for(const p in s.by||{}){const b=s.by[p];for(const k in b.by||{}){const e=o[k]??=[0,0];e[0]+=b.by[k][0]/(b.every||1);e[1]+=b.by[k][1]/(b.every||1)}}return t(LEGS[i].name)+': '+Object.entries(o).sort((p,q)=>q[1][1]-p[1][1]).map(([k,[c,n]])=>`${k} ${Math.round(c)}/${Math.round(n/1000)}k`).join(', ')+(s.programs>0?`, +${s.programs} shaders`:'')});
 const text=[`Almaty ?bench · ${verdict}`,notes[0],notes[1],'',[head,...rows].map(r=>r.join('\t')).join('\n'),'',...parts].join('\n');
 return{head,rows,verdict,notes,text}}
