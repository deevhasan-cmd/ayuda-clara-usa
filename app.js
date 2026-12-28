const fmt=n=>'$'+Math.round(n).toLocaleString('en-US');
function calcDesempleo(){const w=+document.getElementById('wage').value,p=+document.getElementById('pct').value,r=document.getElementById('result');
if(!w){r.textContent='Escribe tu salario semanal anterior.';return;}
r.textContent='Estimación: aproximadamente '+fmt(w*p)+' por semana, antes de impuestos y sujeto al mínimo y máximo de tu estado.';}
const SNAP=[1729,2345,2960,3575,4191,4806,5421,6037];
function calcSnap(){const hh=Math.max(1,+document.getElementById('hh').value||1),inc=+document.getElementById('inc').value,r=document.getElementById('result');
const limit=hh<=8?SNAP[hh-1]:SNAP[7]+616*(hh-8);
if(!inc){r.textContent='El límite bruto federal para '+hh+' persona(s) es '+fmt(limit)+' al mes. Escribe tu ingreso para comparar.';return;}
r.textContent=inc<=limit?'Tu ingreso ('+fmt(inc)+') está bajo el límite bruto federal de '+fmt(limit)+' para '+hh+' persona(s). Podrías calificar: solicita en tu estado.':'Tu ingreso ('+fmt(inc)+') pasa el límite bruto federal de '+fmt(limit)+' para '+hh+' persona(s). Aun así pregunta en tu estado: muchos estados permiten ingresos más altos.';}
function calcMedicaid(){const hh=Math.max(1,+document.getElementById('hh').value||1),inc=+document.getElementById('inc').value,r=document.getElementById('result');
const annual=(15960+5680*(hh-1))*1.38,monthly=annual/12;
if(!inc){r.textContent='El límite mensual aproximado para '+hh+' persona(s) es '+fmt(monthly)+'. Escribe tu ingreso para comparar.';return;}
r.textContent=inc<=monthly?'Tu ingreso ('+fmt(inc)+'/mes) está bajo el límite aproximado de '+fmt(monthly)+'/mes para '+hh+' persona(s) en estados con expansión. Solicita gratis en HealthCare.gov.':'Tu ingreso ('+fmt(inc)+'/mes) pasa el límite aproximado de '+fmt(monthly)+'/mes para adultos en estados con expansión. Niños y embarazadas pueden calificar con ingresos más altos: revisa en HealthCare.gov.';}
function calcRenta(){const inc=+document.getElementById('inc').value,rent=+document.getElementById('rent').value,r=document.getElementById('result');
if(!inc||!rent){r.textContent='Escribe tu ingreso anual y tu renta mensual.';return;}
const pct=Math.round(rent*12/inc*100);
r.textContent='Tu renta es aproximadamente el '+pct+'% de tu ingreso anual. '+(pct>30?'Pagas más del 30% recomendado: vale la pena inscribirte en la lista de vales de tu agencia local y, si es urgente, marcar 211.':'Estás en o bajo el 30% recomendado. Aun así puedes revisar los vales de vivienda de tu agencia local.');}
function calcCtc(){const k=+document.getElementById('kids').value||0,inc=+document.getElementById('inc').value,lim=+document.getElementById('filing').value,r=document.getElementById('result');
if(!k){r.textContent='Escribe cuántos hijos que califican tienes.';return;}
let credit=2200*k;
if(inc>lim){credit=Math.max(0,credit-Math.ceil((inc-lim)/1000)*50);}
r.textContent='Crédito máximo estimado: '+fmt(credit)+' por '+k+' hijo(s). De ese monto, hasta '+fmt(1700*k)+' podría ser reembolsable si tu impuesto es bajo y cumples los requisitos. Confirma en el IRS.';}
