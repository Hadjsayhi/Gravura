'use client';
import {useState} from 'react';
export default function EditorialImage({src,fallback,alt,className}:{src:string;fallback:string;alt:string;className:string}) {
 const [url,setUrl]=useState(src);
 return <picture style={{display:"contents"}}>{url===src&&src.endsWith(".png")&&<source type="image/webp" srcSet={src.replace(/\.png$/, ".webp")}/>}<img src={url} alt={alt} className={className} loading="lazy" decoding="async" onError={()=>{if(url===src)setUrl(src+"?original=1");else if(url!==fallback)setUrl(fallback);}}/></picture>;
}
