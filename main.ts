a=require('fs'),i=a.readdirSync(q='/input/')[0],s=a.readFileSync(q+i)+''
a.writeFileSync('/output/'+i.slice(0,-2)+'out',s.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
