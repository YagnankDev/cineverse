const {spawn}=require('child_process');
function run(cmd,args,cwd){const p=spawn(cmd,args,{cwd,shell:true,stdio:'inherit'});return p}
run('npm',['run','dev'],__dirname+'/backend');
setTimeout(()=>run('npm',['run','dev','--','--host','0.0.0.0'],__dirname+'/frontend'),700);
