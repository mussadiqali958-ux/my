(() => {
  'use strict';
  const walima = document.body.classList.contains('walima');
  const event = walima ? {
    file: 'Walima-Invitation.jpg', eyebrow: 'A joyful celebration', title: 'WALIMA',
    names: ['Mussadiq', '&', 'Unmber'],
    message: 'We invite you to join us for our Walima. It would be a joy to celebrate with you.',
    day: 'SUNDAY', date: '27 DECEMBER 2026', time: '12:30 PM',
    venue: 'GREEN LEAF CASTLE', venue2: '(BASEMENT)', address: 'Lahore–Kasur Road, Lahore',
    contactTitle: 'WITH LOVE FROM OUR FAMILIES',
    contacts: ['Muhammad Younas  ·  0300 4885365', 'Abdullah Younas  ·  0333 4975462'],
    rsvp: 'RSVP  ·  Muhammad Younas  ·  0300 4885365',
    palette: ['#103e32','#1c624c','#d7b66e','#fff6e7','#9b4052','#f1d6a4']
  } : {
    file: 'Rukhsati-Invitation.jpg', eyebrow: 'A beautiful new beginning', title: 'RUKHSATI',
    names: ['Unmber', '&', 'Mussadiq'],
    message: 'With the blessings of our families, please join us as we celebrate this special day.',
    day: 'SATURDAY', date: '26 DECEMBER 2026', time: '12:30 PM – 4:00 PM',
    venue: 'RAYA ORCHARD MARQUEE', venue2: '', address: 'Muhammadpura, Gujranwala',
    contactTitle: 'WITH LOVE FROM OUR FAMILIES',
    contacts: ['Umair Ashraf  ·  0313 5533703', 'Ammad Ashraf  ·  0313 5531628'],
    rsvp: 'RSVP  ·  Ammad Ashraf  ·  0313 5531628',
    palette: ['#401322','#762b43','#d9ad70','#fff3e7','#c66b78','#f1d0ad']
  };
  const [deep, rich, gold, paper, rose, blush] = event.palette;
  const W=1800,H=2400,cx=W/2,canvas=document.createElement('canvas');
  canvas.width=W; canvas.height=H;
  const ctx=canvas.getContext('2d');
  const serif='"Baskervville","Times New Roman",Georgia,serif';
  const sans='"DM Sans",Arial,sans-serif';
  function text(value,y,size,color,family,weight,maxWidth) {
    ctx.save(); ctx.fillStyle=color; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.font=weight+' '+size+'px '+family;
    const words=String(value).split(' '); let lines=[],line='';
    for(const word of words){const next=line?line+' '+word:word;
      if(ctx.measureText(next).width>(maxWidth||1450)&&line){lines.push(line);line=word;}else line=next;}
    if(line)lines.push(line);
    const h=size*1.34;
    lines.forEach((item,i)=>ctx.fillText(item,cx,y+(i-(lines.length-1)/2)*h,maxWidth||1450));
    ctx.restore(); return y+lines.length*h;
  }
  function line(y,width){ctx.save();ctx.strokeStyle=gold;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-(width||420)/2,y);ctx.lineTo(cx+(width||420)/2,y);ctx.stroke();ctx.fillStyle=gold;ctx.beginPath();ctx.arc(cx,y,7,0,Math.PI*2);ctx.fill();ctx.restore();}
  function petal(x,y,rx,ry,rotation,color){ctx.save();ctx.translate(x,y);ctx.rotate(rotation);ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(0,-ry*.55,rx,ry,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle=gold;ctx.globalAlpha=.55;ctx.lineWidth=2;ctx.stroke();ctx.restore();}
  function flower(x,y,r,color){for(let i=0;i<8;i++)petal(x,y,r*.48,r*.95,i*Math.PI/4,color);ctx.save();ctx.fillStyle=gold;ctx.beginPath();ctx.arc(x,y,r*.25,0,Math.PI*2);ctx.fill();ctx.restore();}
  function leaf(x,y,angle,scale,color){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);ctx.fillStyle=color;ctx.strokeStyle=gold;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(34,-40,82,-36,94,0);ctx.bezierCurveTo(62,32,25,27,0,0);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(83,0);ctx.stroke();ctx.restore();}
  function sprig(x,y,flip){ctx.save();ctx.translate(x,y);ctx.scale(flip,1);ctx.strokeStyle=gold;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(50,80,90,170,160,250);ctx.stroke();leaf(25,55,-.75,.85,rich);leaf(54,112,.7,.8,rose);leaf(84,168,-.65,.82,rich);leaf(115,214,.8,.75,rose);flower(35,36,25,blush);flower(145,238,22,blush);ctx.restore();}
  function arch(){ctx.save();ctx.strokeStyle=gold;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(360,1660);ctx.lineTo(360,960);ctx.bezierCurveTo(360,560,650,370,cx,370);ctx.bezierCurveTo(1150,370,1440,560,1440,960);ctx.lineTo(1440,1660);ctx.stroke();ctx.strokeStyle='#b58b4c';ctx.globalAlpha=.55;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(390,1660);ctx.lineTo(390,970);ctx.bezierCurveTo(390,600,680,415,cx,415);ctx.bezierCurveTo(1120,415,1410,600,1410,970);ctx.lineTo(1410,1660);ctx.stroke();ctx.restore();}
  const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,deep);bg.addColorStop(.5,rich);bg.addColorStop(1,deep);ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  ctx.fillStyle=paper;ctx.beginPath();ctx.roundRect(100,100,1600,2200,26);ctx.fill();
  ctx.strokeStyle=gold;ctx.lineWidth=7;ctx.strokeRect(132,132,1536,2136);ctx.strokeStyle='#b58b4c';ctx.lineWidth=2;ctx.strokeRect(154,154,1492,2092);
  sprig(180,190,1);sprig(1620,190,-1);sprig(180,2210,1);sprig(1620,2210,-1);arch();
  flower(cx,300,32,rose);flower(cx-510,590,20,blush);flower(cx+510,590,20,blush);
  text(event.eyebrow,530,44,rich,serif,'500');
  text(event.title,655,48,rose,sans,'700');line(710,500);
  text(event.names[0],835,112,deep,serif,'500');text('&',935,54,gold,serif,'400');text(event.names[2],1035,112,deep,serif,'500');
  text(event.message,1150,36,'#594b3d',serif,'400',1180);line(1250,360);
  text(event.day,1320,34,rose,sans,'700');text(event.date,1390,48,deep,serif,'600');text(event.time,1460,42,deep,serif,'500');line(1525,360);
  text('THE VENUE',1590,28,rose,sans,'700');text(event.venue,1660,44,deep,serif,'600',1300);
  if(event.venue2)text(event.venue2,1715,31,deep,serif,'400');
  text(event.address,event.venue2?1770:1720,30,'#594b3d',sans,'500');
  text(event.contactTitle,1870,26,rose,sans,'700');text(event.contacts[0],1930,27,deep,sans,'500');text(event.contacts[1],1980,27,deep,sans,'500');
  text(event.rsvp,2070,25,'#72542d',sans,'600');flower(cx,2160,23,rose);
  const link=document.querySelector('[data-card-download]');
  if(link)link.addEventListener('click',e=>{e.preventDefault();canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=event.file;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);},'image/jpeg',.96);});
})();