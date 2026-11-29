export const landscapes = {
  fjord: {
    sky:'#f4cfb5', horizon:'#e8e4cd', sun:'#fff0cc', distant:'#8da3a2', mountain:'#507679',
    lake:'#7ba0a0', land:'#315557', pines:'#244345', paper:'#f8efe1', accent:'#294c4b', ink:'#253d3c'
  },
  forest: {
    sky:'#f4bf97', horizon:'#f1d8aa', sun:'#ffedb6', distant:'#b2a66e', mountain:'#73845b',
    lake:'#9b9a65', land:'#526c4e', pines:'#2f4e3e', paper:'#f9f0dc', accent:'#364c38', ink:'#252f25'
  },
  aurora: {
    sky:'#101e36', horizon:'#3d6270', sun:'#e6f4ed', distant:'#557784', mountain:'#304b5d',
    lake:'#24485e', land:'#182b43', pines:'#102235', paper:'#eaf1e9', accent:'#264855', ink:'#24343d'
  }
};

function polygon(ctx, color, points) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  points.slice(1).forEach(point => ctx.lineTo(...point));
  ctx.closePath();
  ctx.fill();
}

function pine(ctx, x, y, height, color) {
  for (const [top, base, width] of [[0,.53,.14],[.21,.74,.21],[.42,.95,.27]]) {
    polygon(ctx, color, [[x,y+height*top],[x-height*width,y+height*base],[x+height*width,y+height*base]]);
  }
  ctx.fillStyle = color;
  ctx.fillRect(x-2,y+height*.76,4,height*.24);
}

export function drawLandscape(ctx, style, motif) {
  const palette = landscapes[style];
  const sky = ctx.createLinearGradient(0,0,0,425);
  sky.addColorStop(0,palette.sky);
  sky.addColorStop(1,palette.horizon);
  ctx.fillStyle = sky;
  ctx.fillRect(0,0,1200,780);
  ctx.fillStyle = palette.sun;
  ctx.beginPath();
  ctx.arc(style === 'forest' ? 488 : 805,134,style === 'aurora' ? 26 : 57,0,Math.PI*2);
  ctx.fill();
  if (style === 'aurora') {
    ctx.save();
    ctx.globalAlpha = .49;
    ctx.fillStyle = '#68d7aa';
    ctx.beginPath();
    ctx.moveTo(120,174);
    ctx.bezierCurveTo(409,-13,675,234,1200,54);
    ctx.bezierCurveTo(650,301,384,45,120,174);
    ctx.fill();
    ctx.fillStyle = '#9ccfcf';
    for (const [x,y] of [[114,65],[295,110],[482,38],[559,128],[706,52],[915,95],[1056,44],[1100,160]]) {
      ctx.fillRect(x,y,3,3);
    }
    ctx.restore();
  }
  polygon(ctx,palette.distant,[[0,291],[157,203],[243,224],[392,131],[527,248],[637,213],[728,248],[868,189],[990,235],[1116,137],[1200,189],[1200,420],[0,420]]);
  if (style !== 'forest') {
    polygon(ctx,'#dce3d5',[[331,176],[392,131],[457,188],[416,176],[396,192],[378,172]]);
    polygon(ctx,'#dce3d5',[[1065,177],[1116,137],[1177,174],[1133,164],[1118,178],[1104,163]]);
  }
  polygon(ctx,palette.mountain,[[0,245],[133,269],[269,178],[337,231],[505,292],[620,326],[737,291],[832,246],[924,272],[1048,206],[1200,255],[1200,435],[0,435]]);
  ctx.fillStyle = palette.lake;
  ctx.fillRect(0,344,1200,436);
  ctx.save();
  ctx.globalAlpha = .35;
  ctx.fillStyle = palette.horizon;
  for (const [x,y,width] of [[447,358,250],[550,377,370],[380,398,210],[215,416,135],[695,419,315],[870,449,152]]) {
    ctx.fillRect(x,y,width,3);
  }
  ctx.restore();
  polygon(ctx,palette.land,[[0,377],[160,430],[395,473],[127,565],[199,780],[0,780]]);
  polygon(ctx,palette.land,[[1200,353],[1080,378],[970,410],[1005,457],[1120,562],[1074,780],[1200,780]]);
  for (const [x,y,height] of [[32,235,157],[86,281,143],[139,308,132],[197,354,94],[250,389,58],[960,363,48],[1090,302,112],[1144,246,167],[1192,221,186]]) {
    pine(ctx,x,y,height,palette.pines);
  }
  if (style === 'forest') {
    for (const [x,y,height] of [[178,301,105],[285,332,126],[343,364,61],[925,310,114],[1025,281,162]]) {
      pine(ctx,x,y,height,palette.mountain);
    }
  }
  if (motif === 'cabin') {
    ctx.fillStyle = '#9c4936';
    ctx.fillRect(883,340,78,42);
    polygon(ctx,'#403436',[[871,343],[918,310],[973,343]]);
    ctx.fillStyle = '#fce3a0';
    ctx.fillRect(900,352,14,14);
    ctx.fillStyle = '#552f2a';
    ctx.fillRect(929,352,14,30);
  } else if (motif === 'birds') {
    ctx.strokeStyle = palette.pines;
    ctx.lineWidth = 4;
    for (const [x,y] of [[563,133],[619,112],[666,149]]) {
      ctx.beginPath();
      ctx.moveTo(x-15,y);
      ctx.quadraticCurveTo(x-4,y-5,x,y+4);
      ctx.quadraticCurveTo(x+4,y-5,x+15,y);
      ctx.stroke();
    }
  }
}
