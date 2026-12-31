// Original vector miniatures. The two catalog views share one illustration.
function artwork(i, theme) {
  const repeat=(n,draw)=>Array.from({length:n},(_,j)=>draw(j)).join('');
  const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
  const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
  const palettes=[
    ['#ffd097','#ff874b','#8f4d47','#432f41','#2c2632'],
    ['#fff6b6','#75c2ca','#328895','#1d595d','#123942'],
    ['#ffe2a2','#bc94c6','#74649f','#514975','#242843'],
    ['#fff6d9','#b2cfac','#77a476','#315f49','#153932']
  ];
  let [light,sky,mid,dark,ink]=palettes[(i+Math.floor(i/4))%4];
  let scene='';
  if(theme==='tasik'){
    const x=112+i*17%182;
    scene=circle(x,114,53,'#fffbd9')+
      repeat(6,j=>rect((i*53+j*139)%400-24,59+j*15,46+j*6,3,'#ffffff73',2))+
      path(`M0 184L64 138L125 161L${290-i*7} ${72+i%3*23}L340 155L400 134V400H0Z`,mid)+
      path('M0 206L89 153L153 186L261 160L308 181L400 123V400H0Z',dark);
    if(i%4===0||i%4===2){
      scene+=rect(0,202,400,200,'url(#bg)')+repeat(20,j=>rect(x-32+Math.sin(j*3)*29,208+j*5,65-j*2,3,'#fff8cfbe',2))+
        path('M0 192L145 213L0 220ZM400 173L290 209L400 216Z',ink);
    }
    if(i%4===3)scene+=repeat(4,j=>`<g transform="translate(${40+j*82},${203-j%2*25})">${rect(-26,-5,52,50,light)}${path('M-38 0Q-8-17 0-42Q8-17 38 0Z',ink)}${rect(-7,12,14,28,dark)}</g>`);
    scene+=path('M0 236Q105 253 178 304Q301 241 400 233V400H0Z',ink)+
      repeat(11,j=>`<g transform="translate(${j%2?375-j*6:26+j*7},${268+j*3}) scale(${1.18-j*.069})">${path('M0-136L-22-75L-13-78L-35-28L-21-33L-45 4H45L21-33L35-28L13-78L22-75Z',ink)}</g>`)+
      '<path d="M162 97q7-4 12 4q6-9 14-7m-5 17q5-3 9 2q3-5 9-4" fill="none" stroke="#252934" stroke-width="3"/>';
  } else {
    const print=theme==='mandani';
    const colors=print?['#88a6ff','#ffb26a','#b5a2f1','#76cbbf','#ea8ea2','#edce69']:['#e28957','#82ad88','#ecbb64','#d98480','#9ab1bb','#e9bc9e'];
    sky=colors[i];light='#fff7eb';
    const white='#fffdf6',blue='#26367c',brown='#592f23';
    let object='';
    if(print){
      if(i===2||i===5){
        object=rect(107,61,186,206,blue,12)+rect(115,52,178,206,i===2?'#ff8042':'#269378',10)+rect(135,52,5,206,'#0003')+
          rect(166,87,106,50,white,4)+repeat(3,j=>rect(180,98+10*j,75,3,blue));
        if(i===2)object+=repeat(11,j=>rect(97,68+j*17,25,6,'#323247',3));
      }else if(i===4){
        object=repeat(3,j=>`<g transform="translate(${j*45},0)">${rect(140,59,22,177,[blue,'#d64e35','#17978c'][j],10)}${rect(138,43,26,66,'#26314e',8)}${rect(145,64,4,100,'#fff7',2)}${path('M140 231L151 262L162 231Z',blue)}</g>`);
      }else{
        object=repeat(4,j=>rect(100+j*6,76-j*7,173,202,j===3?white:'#a7b4d4',5))+
          rect(141,82,86,9,blue)+rect(141,108,126,63,i===1?'#f8bb33':'#b6baca')+
          path('M141 171L187 120L222 159L244 140L267 171Z',i===1?'#156959':'#484b52')+circle(238,125,11,white)+
          repeat(5,j=>rect(141,184+11*j,j===4?80:126,4,'#69728a'));
        if(i===3)object+=rect(90,93,226,10,'#fff9',5)+rect(90,225,226,10,'#fff9',5);
      }
    }else if(i===0||i===1||i===4){
      object=path('M125 86H275L257 247Q200 265 143 247Z',white)+
        path('M133 104H267L252 239Q200 253 148 239Z',[brown,'#698047','','','#d18a38'][i])+
        repeat(8,j=>rect(142+j*14,111+j%3*13,20,22,'#fff4',6))+
        rect(118,78,164,16,'#fffc',8)+rect(224,26,12,62,'#fcf0bd',4)+
        circle(200,178,37,'#ffebbb')+path('M185 185Q180 159 217 156Q222 196 185 191L209 164Z',brown);
    }else{
      object=circle(200,159,116,white)+circle(200,159,98,'#ece2d0')+circle(200,159,93,white);
      if(i===2)object+=circle(200,159,78,'#ac582c')+circle(200,151,76,'#f4ae8d')+circle(200,151,29,brown)+circle(200,155,25,white)+
        repeat(30,j=>`<g transform="rotate(${j*12} 200 151)">${rect(194,88+j%3*10,13,5,j%2?white:'#6d3023',2)}</g>`);
      if(i===3)object+=repeat(4,j=>`<g transform="rotate(${j*15-20} 200 162)">${rect(137,81+j*8,126,126,'#ae542a',19)}${rect(145,89+j*8,110,110,'#f3b554',15)}${rect(180,112+j*11,40,40,'#fff29c',5)}</g>`);
      if(i===5)object+=circle(200,159,74,'#82402a')+repeat(22,j=>circle(200+Math.sin(j*4)*j*3,159+Math.cos(j*4)*j*3,6,'#411d1e'));
    }
    scene=circle(200,158,133,'#fff3')+'<ellipse cx="205" cy="269" rx="110" ry="15" fill="#0002"/><g transform="rotate(-10 200 165)">'+object+'</g>';
  }
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400"><defs><linearGradient id="bg" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".67" stop-color="${light}"/></linearGradient></defs>${rect(0,0,400,400,'url(#bg)')}${scene}</svg>`);
}
