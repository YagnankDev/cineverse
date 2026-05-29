import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const __dirname=path.dirname(fileURLToPath(import.meta.url));
const envPath=path.join(__dirname,'.env');
if(fs.existsSync(envPath)){fs.readFileSync(envPath,'utf8').split(/\r?\n/).forEach(l=>{const m=l.match(/^([^#=]+)=(.*)$/); if(m) process.env[m[1].trim()]=m[2].trim();});}
const IMG='https://image.tmdb.org/t/p/';
const fallback=[
 {id:640146,title:'Ant-Man and the Wasp: Quantumania',release_date:'2023-02-15',vote_average:6.5,genre_ids:[28,12,878],poster_path:'/ngl2FKBlU4fhbdsrtdom9LVLBXw.jpg',backdrop_path:'/8YFL5QQVPy3AgrEQxNYVSgiPEbe.jpg',overview:'Super-Hero partners explore the Quantum Realm and face a powerful new threat.',lang:'Hollywood'},
 {id:502356,title:'The Super Mario Bros. Movie',release_date:'2023-04-05',vote_average:7.5,genre_ids:[16,12,10751,14,35],poster_path:'/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg',backdrop_path:'/iJQIbOPm81fPEGKt5BPuZmfnA54.jpg',overview:'Mario embarks on a colorful adventure through a magical new world.',lang:'Hollywood'},
 {id:713704,title:'Evil Dead Rise',release_date:'2023-04-12',vote_average:6.9,genre_ids:[27,53],poster_path:'/mIBCtPvKZQlxubxKMeViO2UrP3q.jpg',backdrop_path:'/7bWxAsNPv9CXHOhZbJVlj2KxgfP.jpg',overview:'Two sisters face nightmarish demons in a Los Angeles apartment building.',lang:'Hollywood'},
 {id:603692,title:'John Wick: Chapter 4',release_date:'2023-03-22',vote_average:8.0,genre_ids:[28,53,80],poster_path:'/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg',backdrop_path:'/h8gHn0OzBoaefsYseUByqsmEDMY.jpg',overview:'John Wick uncovers a path to defeating the High Table.',lang:'Hollywood'},
 {id:76600,title:'Avatar: The Way of Water',release_date:'2022-12-14',vote_average:7.7,genre_ids:[878,12,28],poster_path:'/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',backdrop_path:'/ovM06PdF3M8wvKb06i4sjW3xoww.jpg',overview:'The Sully family fights to stay safe on Pandora.',lang:'Hollywood'},
 {id:155,title:'The Dark Knight',release_date:'2008-07-14',vote_average:8.5,genre_ids:[18,28,80,53],poster_path:'/qJ2tW6WMUDux911r6m7haRef0WH.jpg',backdrop_path:'/dqK9Hag1054tghRQSqLSfrkvQnA.jpg',overview:'Batman faces the Joker in a battle for Gotham.',lang:'Hollywood'},
 {id:120,title:'The Lord of the Rings',release_date:'2001-12-18',vote_average:8.4,genre_ids:[12,14,28],poster_path:'/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg',backdrop_path:'/dUVbWINfRMGojGZRcO6GF1Z2nV8.jpg',overview:'A fellowship is formed to destroy a powerful ring.',lang:'Hollywood'},
 {id:9806,title:'The Incredibles',release_date:'2004-10-27',vote_average:7.7,genre_ids:[28,12,16,10751],poster_path:'/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg',backdrop_path:'/se5Hxz7PArQZOG3Nx2bpfOhLhtV.jpg',overview:'A superhero family returns to action.',lang:'Hollywood'},
 {id:101,title:'RRR',release_date:'2022-03-24',vote_average:8.0,genre_ids:[28,18],poster_path:'/ljHw5eIMnki3HekwkKwCCHsRSbH.jpg',backdrop_path:'/i0Y0wP8H6SRgjr6QmuwbtQbS24D.jpg',overview:'A fictional story of two legendary revolutionaries.',lang:'Bollywood'},
 {id:102,title:'Hellaro',release_date:'2019-11-08',vote_average:8.3,genre_ids:[18],poster_path:'/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',backdrop_path:'/4ywKTlsIllvQYRiZJPwYACJIHY8.jpg',overview:'A Gujarati drama inspired by courage, music, and tradition.',lang:'Gujarati'}
];
const genres={28:'Action',12:'Adventure',878:'Sci-Fi',16:'Animation',10751:'Family',14:'Fantasy',35:'Comedy',27:'Horror',53:'Thriller',80:'Crime',18:'Drama'};
const cast=['Ethan Cole','Lara Mitchell','Arjun Dev','Nina Park','Julian Reyes','Sophie Lane'];
function full(m){return {...m, poster:`${IMG}w500${m.poster_path}`, backdrop:`${IMG}original${m.backdrop_path}`, year:(m.release_date||'').slice(0,4), genres:(m.genre_ids||[]).map(id=>genres[id]).filter(Boolean), runtime:'2h 18m', cast:cast.map((name,i)=>({name,role:['Dorian','Kira','Malik','Tessa','Orion','Dr. Elara'][i],photo:`https://i.pravatar.cc/180?img=${10+i}`})), screenshots:fallback.slice(0,5).map(x=>`${IMG}w780${x.backdrop_path}`)}}
async function tmdb(path){if(!process.env.TMDB_TOKEN)return null; try{const r=await fetch('https://api.themoviedb.org/3'+path,{headers:{accept:'application/json',Authorization:'Bearer '+process.env.TMDB_TOKEN}}); if(!r.ok) return null; return await r.json();}catch{return null}}
async function getMovies(){const d=await tmdb('/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc'); return (d?.results?.length?d.results:fallback).map(full)}
const server=http.createServer(async(req,res)=>{res.setHeader('Access-Control-Allow-Origin','*'); res.setHeader('Content-Type','application/json'); const url=new URL(req.url,'http://localhost'); try{
 if(url.pathname==='/api/movies'){res.end(JSON.stringify(await getMovies()));return}
 if(url.pathname.startsWith('/api/movie/')){const id=Number(url.pathname.split('/').pop()); const movies=await getMovies(); res.end(JSON.stringify(movies.find(m=>m.id===id)||movies[0]));return}
 if(url.pathname==='/api/favorites'){res.end(JSON.stringify(fallback.slice(0,8).map(full)));return}
 if(url.pathname==='/api/genres'){res.end(JSON.stringify(Object.values(genres)));return}
 res.statusCode=404;res.end(JSON.stringify({error:'Not found'}));
}catch(e){res.statusCode=500;res.end(JSON.stringify({error:e.message}))}});
server.listen(process.env.PORT||3000,()=>console.log('CineVerse API running: http://localhost:'+(process.env.PORT||3000)));
