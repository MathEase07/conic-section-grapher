// Conic Sections Grapher (Auto-update, Fixed parametric curves)
var board = JXG.JSXGraph.initBoard('board', {boundingbox: [-10, 10, 10, -10], axis: true, showNavigation: true, keepaspectratio: false});

var shapeSelect = document.getElementById('shape');
var paramsDiv = document.getElementById('params');
var addBtn = document.getElementById('addBtn');
var clearBtn = document.getElementById('clearBtn');
var sampleBtn = document.getElementById('sampleBtn');

var activeCurve = null;
var colorIdx = 0;
var colors = ['#1f77b4','#ff7f0e','#2ca02c','#d62728','#9467bd','#8c564b'];

function makeParam(name, label, val){
  var d = document.createElement('div'); d.className='param';
  var lab = document.createElement('label'); lab.textContent = label;
  var inp = document.createElement('input'); inp.type='number'; inp.id = name; inp.value = val;
  inp.addEventListener('input', autoPlot);
  d.appendChild(lab); d.appendChild(inp);
  return d;
}

function showParamsFor(shape){
  paramsDiv.innerHTML='';
  if(shape==='circle'){
    paramsDiv.appendChild(makeParam('h','Center x (h)', 0));
    paramsDiv.appendChild(makeParam('k','Center y (k)', 0));
    paramsDiv.appendChild(makeParam('r','Radius (r)', 3));
  } else if(shape==='ellipse'){
    paramsDiv.appendChild(makeParam('h','Center x (h)', 0));
    paramsDiv.appendChild(makeParam('k','Center y (k)', 0));
    paramsDiv.appendChild(makeParam('a','a (semi-major)', 4));
    paramsDiv.appendChild(makeParam('b','b (semi-minor)', 2));
  } else if(shape==='parabola'){
    paramsDiv.appendChild(makeParam('h','Vertex x (h)', 0));
    paramsDiv.appendChild(makeParam('k','Vertex y (k)', 0));
    paramsDiv.appendChild(makeParam('p','Parameter p', 1));
  } else if(shape==='hyperbola'){
    paramsDiv.appendChild(makeParam('h','Center x (h)', 0));
    paramsDiv.appendChild(makeParam('k','Center y (k)', 0));
    paramsDiv.appendChild(makeParam('a','a', 3));
    paramsDiv.appendChild(makeParam('b','b', 2));
  }
  autoPlot();
}

function parseFloatInput(id, fallback){
  var el = document.getElementById(id);
  if(!el) return fallback;
  var v = parseFloat(el.value);
  if(isNaN(v)) return fallback;
  return v;
}

function autoPlot(){
  if(activeCurve){
    if(Array.isArray(activeCurve)){ activeCurve.forEach(c=>board.removeObject(c)); }
    else{ board.removeObject(activeCurve); }
    activeCurve = null;
  }
  var shape = shapeSelect.value;
  var color = colors[colorIdx % colors.length];
  var opts = {strokeColor: color, strokeWidth: 2, dash:0};
  if(shape==='circle'){
    var h = parseFloatInput('h',0), k = parseFloatInput('k',0), r = parseFloatInput('r',3);
    if(r>0) {
      activeCurve = board.create('curve',
        [function(t){ return h + r*Math.cos(t); },
         function(t){ return k + r*Math.sin(t); },
         0, 2*Math.PI],
        opts
      );
    }
  } else if(shape==='ellipse'){
    var h = parseFloatInput('h',0), k = parseFloatInput('k',0), a = parseFloatInput('a',4), b = parseFloatInput('b',2);
    if(a>0 && b>0) {
      activeCurve = board.create('curve',
        [function(t){ return h + a*Math.cos(t); },
         function(t){ return k + b*Math.sin(t); },
         0, 2*Math.PI],
        opts
      );
    }
  } else if(shape==='parabola'){
    var h = parseFloatInput('h',0), k = parseFloatInput('k',0), p = parseFloatInput('p',1);
    if(p!==0) {
      activeCurve = board.create('curve',
        [function(t){ return h + t; },
         function(t){ return k + (t*t)/(4*p); },
         -20, 20],
        opts
      );
    }
  } else if(shape==='hyperbola'){
    var h = parseFloatInput('h',0), k = parseFloatInput('k',0), a = parseFloatInput('a',3), b = parseFloatInput('b',2);
    if(a>0 && b>0){
      var c1 = board.create('curve',
        [function(t){ return h + a*Math.cosh(t); },
         function(t){ return k + b*Math.sinh(t); },
         -2, 2],
        opts
      );
      var c2 = board.create('curve',
        [function(t){ return h - a*Math.cosh(t); },
         function(t){ return k + b*Math.sinh(t); },
         -2, 2],
        opts
      );
      activeCurve = [c1,c2];
    }
  }
  board.update();
}

addBtn.addEventListener('click', function(){
  activeCurve = null;
  colorIdx++;
  autoPlot();
});

clearBtn.addEventListener('click', function(){
  var elements = board.objectsList.slice();
  elements.forEach(function(el){
    if(el.elType && el.elType !== 'axis' && el.id !== 'box'){
      try{ board.removeObject(el); }catch(e){}
    }
  });
  activeCurve=null; colorIdx=0;
  showParamsFor(shapeSelect.value);
});

sampleBtn.addEventListener('click', function(){
  clearBtn.click();
  shapeSelect.value='circle'; showParamsFor('circle');
  document.getElementById('h').value=2; document.getElementById('k').value=-1; document.getElementById('r').value=3; autoPlot();
  addBtn.click();
  shapeSelect.value='ellipse'; showParamsFor('ellipse');
  document.getElementById('h').value=0; document.getElementById('k').value=0; document.getElementById('a').value=4; document.getElementById('b').value=2; autoPlot();
  addBtn.click();
  shapeSelect.value='parabola'; showParamsFor('parabola');
  document.getElementById('h').value=0; document.getElementById('k').value=0; document.getElementById('p').value=1; autoPlot();
  addBtn.click();
  shapeSelect.value='hyperbola'; showParamsFor('hyperbola');
  document.getElementById('h').value=0; document.getElementById('k').value=0; document.getElementById('a').value=2; document.getElementById('b').value=1; autoPlot();
});

shapeSelect.addEventListener('change', function(){ showParamsFor(shapeSelect.value); });

showParamsFor(shapeSelect.value);