'use strict'
// Lists every file the site build downloads, with its hash.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const skip=new Set(['files.json','manifest.cjs']),out={}
const walk=d=>fs.readdirSync(path.join(__dirname,d),{withFileTypes:true}).sort((a,b)=>a.name<b.name?-1:1).forEach(e=>{const p=d?d+'/'+e.name:e.name;if(e.isDirectory())walk(p);else if(!skip.has(p)&&!p.endsWith('.md'))out[p]=crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname,p))).digest('hex')})
walk('')
fs.writeFileSync(path.join(__dirname,'files.json'),JSON.stringify(out,null,1)+'\n')
